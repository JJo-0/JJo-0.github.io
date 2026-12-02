// Loaded by Blog CI before the browser smoke entrypoint. The harness intentionally owns
// browser/server child processes, so the final semantic marker is authoritative.
// This guard also gives rebased PR runs a deterministic upper bound.
import fs from 'node:fs';
import path from 'node:path';
import { readShardConfig, shardOutputDirectory, smokeShardPlan,
  smokeSuccessMarker, sourceSha } from './ci-shard-contract.mjs';

const shard = readShardConfig();
const expectedPhases = smokeShardPlan(shard.total)[shard.index];
const SUCCESS_MARKER = smokeSuccessMarker(shard);
const FAILURE_MARKER = 'browser-smoke: FAIL';
// The full matrix now covers 60+ news routes, nine Acts dashboards, and
// trusted-link navigation against both preview and live Pages. Keep the guard
// finite. The hosted full matrix reached the Home trusted-link pass at 456 s
// before exhausting the former 480 s budget. Leave room for the remaining
// Research, About, archive, search and theme audits; individual CDP/poll
// timeouts and all assertions are unchanged.
const MAX_RUNTIME_MS = Number(process.env.JJO_SMOKE_MAX_RUNTIME_MS || 1_200_000);
if (!Number.isSafeInteger(MAX_RUNTIME_MS) || MAX_RUNTIME_MS <= 0) {
  throw new Error('JJO_SMOKE_MAX_RUNTIME_MS must be a positive integer');
}
const LIVE_BASE_URL = process.env.JJO_SMOKE_BASE_URL?.trim().replace(/\/+$/, '') || '';
const LIVE_HEAD_RETRY_ATTEMPTS = 4;
const LIVE_HEAD_RETRY_BASE_DELAY_MS = 300;

const originalLog = console.log.bind(console);
const originalError = console.error.bind(console);
const nativeFetch = globalThis.fetch.bind(globalThis);
let finishing = false;

function requestMethod(input, init) {
  if (init?.method) return String(init.method).toUpperCase();
  if (typeof Request !== 'undefined' && input instanceof Request) return input.method.toUpperCase();
  return 'GET';
}

function requestUrl(input) {
  if (typeof input === 'string') return input;
  if (input instanceof URL) return input.href;
  if (typeof Request !== 'undefined' && input instanceof Request) return input.url;
  return String(input);
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// GitHub Pages can sporadically return a single 503 when the live smoke bursts
// through the Writing archive's many same-origin HEAD probes. Retry only that
// remote HEAD/5xx transport surface. A real 4xx is never retried, and a 5xx or
// network error that persists through the bounded attempts still fails closed.
if (LIVE_BASE_URL.startsWith('https://')) {
  const liveOrigin = new URL(LIVE_BASE_URL).origin;

  globalThis.fetch = async (input, init = undefined) => {
    const method = requestMethod(input, init);
    const url = requestUrl(input);
    let origin;
    try {
      origin = new URL(url, LIVE_BASE_URL).origin;
    } catch {
      return nativeFetch(input, init);
    }

    if (method !== 'HEAD' || origin !== liveOrigin) return nativeFetch(input, init);

    let lastError;
    for (let attempt = 1; attempt <= LIVE_HEAD_RETRY_ATTEMPTS; attempt += 1) {
      try {
        const response = await nativeFetch(input, init);
        const retryable = response.status >= 500 && response.status <= 599;
        if (!retryable || attempt === LIVE_HEAD_RETRY_ATTEMPTS) return response;
        originalLog(
          `browser-smoke: RETRY live HEAD ${url} after status=${response.status} ` +
            `(${attempt}/${LIVE_HEAD_RETRY_ATTEMPTS})`,
        );
      } catch (error) {
        lastError = error;
        if (attempt === LIVE_HEAD_RETRY_ATTEMPTS) throw error;
        originalLog(
          `browser-smoke: RETRY live HEAD ${url} after network error ` +
            `(${attempt}/${LIVE_HEAD_RETRY_ATTEMPTS})`,
        );
      }

      await wait(LIVE_HEAD_RETRY_BASE_DELAY_MS * attempt);
    }

    throw lastError ?? new Error(`live HEAD retry exhausted: ${url}`);
  };
}

function finish(code) {
  if (finishing) return;
  finishing = true;
  clearTimeout(deadline);
  setTimeout(() => process.exit(code), code === 0 ? 0 : 75);
}

console.log = (...args) => {
  originalLog(...args);
  const message = args.map(String).join(' ');
  const matches = shard.enabled ? message === SUCCESS_MARKER : message.startsWith(SUCCESS_MARKER);
  if (matches) {
    if (shard.enabled) {
      const filename = process.env.JJO_CI_SHARD_RECEIPT ||
        path.join(shardOutputDirectory('smoke-review', shard), 'shard-receipt.json');
      try {
        const receipt = JSON.parse(fs.readFileSync(filename, 'utf8'));
        const ids = receipt.completedCaseIds;
        if (receipt.schemaVersion !== 1 || receipt.suite !== 'smoke' || receipt.status !== 'passed' ||
            receipt.sourceSha !== sourceSha() || receipt.shard?.index !== shard.index ||
            receipt.shard?.total !== shard.total || receipt.expectedCount !== expectedPhases.length ||
            !Array.isArray(ids) || ids.length !== expectedPhases.length || new Set(ids).size !== ids.length ||
            !ids.every(id => expectedPhases.includes(id))) {
          throw new Error('Shard success marker has incomplete or mismatched receipt');
        }
      } catch (error) {
        originalError(`browser-smoke: FAIL — ${error.message}`);
        finish(1);
        return;
      }
    }
    finish(0);
  }
};

console.error = (...args) => {
  originalError(...args);
  if (args.map(String).join(' ').includes(FAILURE_MARKER)) finish(1);
};

const deadline = setTimeout(() => {
  originalError(`browser-smoke: FAIL — exceeded ${MAX_RUNTIME_MS} ms hard timeout`);
  finish(1);
}, MAX_RUNTIME_MS);
