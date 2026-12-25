import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { TRUSTED_INTERACTION_PHASE_IDS, validateTrustedInteractionEvidence } from './browser-smoke-trusted-contract.mjs';

const INTEGER = /^(0|[1-9]\d*)$/;
export const ENGLISH_WIDTHS = Object.freeze([390, 1440]);
export const ENGLISH_INDEX_ROUTES = Object.freeze([
  '/en/', '/en/research/', '/en/about/', '/en/news/', '/en/posts/', '/en/translations/',
]);
export const SMOKE_PHASE_GROUPS = Object.freeze([
  ['reading-study', 'reading-preferences', 'mobile-motion', 'home-media', 'renderer'],
  ['news-media'],
  ['acts-studies', 'trusted-links-research-posts'],
  ['robot-learning', 'lecture-images'],
  ['analytics', 'trusted-links-home-about'],
]);
export const SMOKE_PHASE_IDS = Object.freeze([
  'reading-study', 'reading-preferences',
  'mobile-motion', 'home-media', 'news-media', 'acts-studies', 'robot-learning',
  'lecture-images', 'analytics', 'renderer', ...TRUSTED_INTERACTION_PHASE_IDS,
]);

export function readShardConfig(env = process.env) {
  const indexValue = env.JJO_CI_SHARD_INDEX;
  const totalValue = env.JJO_CI_SHARD_TOTAL;
  if (indexValue === undefined && totalValue === undefined) {
    return { index: 0, total: 1, enabled: false };
  }
  assert(indexValue !== undefined && totalValue !== undefined,
    'JJO_CI_SHARD_INDEX and JJO_CI_SHARD_TOTAL must be set together');
  assert(INTEGER.test(indexValue) && INTEGER.test(totalValue),
    'Shard index and total must be canonical non-negative decimal integers');
  const index = Number(indexValue), total = Number(totalValue);
  assert(Number.isSafeInteger(index) && Number.isSafeInteger(total) && total >= 1 && total <= 64,
    'Shard total must be between 1 and 64');
  assert(index < total, 'Shard index must be smaller than shard total');
  return { index, total, enabled: true };
}

function assertUnique(ids, label) {
  assert(Array.isArray(ids) && ids.every(id => typeof id === 'string' && id.length > 0),
    `${label}: expected non-empty string IDs`);
  assert.equal(new Set(ids).size, ids.length, `${label}: duplicate case IDs`);
}

export function englishPairId(pair) {
  assert(typeof pair.koSlug === 'string' && pair.koSlug.length > 0 &&
    typeof pair.enSlug === 'string' && pair.enSlug.length > 0, 'Invalid translation pair');
  return `${encodeURIComponent(pair.koSlug)}:${encodeURIComponent(pair.enSlug)}`;
}

export const englishArticleCaseId = (pair, width, dark) =>
  `article:${englishPairId(pair)}:${width}:${dark ? 'dark' : 'light'}`;
export const englishRoundTripCaseId = (pair, width) => `roundtrip:${englishPairId(pair)}:${width}`;

export function englishCoreCaseIds() {
  return [
    ...ENGLISH_WIDTHS.flatMap(width => [
      `core:home-parity:${width}`, `core:writing-categories:${width}`,
      ...ENGLISH_INDEX_ROUTES.map(route => `core:index:${width}:${route}`),
    ]),
    'core:archive-category-roundtrip', 'core:untranslated-fallback',
    'core:search', 'core:locale-preference', 'core:requested-translation', 'core:english-404',
  ];
}

// Shard 0 also checks the homes, the archives, search and the 404 page. In CI that takes
// about as long as this many translation pairs (163 s against 3.35 s per pair, 2026-12-25).
export const ENGLISH_CORE_PAIR_WEIGHT = 50;

/** One shard index per pair: each pair goes to the shard with the least work so far. */
export function englishPairShards(pairs, total) {
  const work = Array.from({ length: total }, (_, index) => (index === 0 ? ENGLISH_CORE_PAIR_WEIGHT : 0));
  return pairs.map(() => {
    const shard = work.indexOf(Math.min(...work));
    work[shard] += 1;
    return shard;
  });
}

export function englishShardPlan(manifest, total) {
  assert(Array.isArray(manifest.pairs) && manifest.pairs.length > 0, 'Translation manifest is empty');
  assert(Number.isSafeInteger(total) && total >= 1 && total <= Math.min(64, manifest.pairs.length),
    'English shard count must not exceed translation pair count');
  assertUnique(manifest.pairs.map(englishPairId), 'Translation manifest');
  const plan = Array.from({ length: total }, () => []);
  const shards = englishPairShards(manifest.pairs, total);
  manifest.pairs.forEach((pair, index) => {
    for (const width of ENGLISH_WIDTHS) {
      plan[shards[index]].push(englishArticleCaseId(pair, width, false),
        englishArticleCaseId(pair, width, true), englishRoundTripCaseId(pair, width));
    }
  });
  plan[0].push(...englishCoreCaseIds());
  assertUnique(plan.flat(), 'English plan');
  return plan;
}

export function smokeShardPlan(total) {
  assert(Number.isSafeInteger(total) && total >= 1 && total <= SMOKE_PHASE_GROUPS.length,
    `Smoke shard count must be between 1 and ${SMOKE_PHASE_GROUPS.length}`);
  const assigned = Array.from({ length: total }, () => new Set());
  SMOKE_PHASE_GROUPS.forEach((group, index) => {
    for (const id of group) assigned[index % total].add(id);
  });
  const plan = assigned.map(ids => SMOKE_PHASE_IDS.filter(id => ids.has(id)));
  assertUnique(plan.flat(), 'Smoke plan');
  assert.deepEqual([...plan.flat()].sort(), [...SMOKE_PHASE_IDS].sort(), 'Smoke phases must be exhaustive');
  return plan;
}

export function sourceSha() {
  return execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
}

export function shardOutputDirectory(base, config) {
  return config.enabled ? path.join(base, `shard-${config.index}-of-${config.total}`) : base;
}

export function smokeSuccessMarker(config) {
  return config.enabled
    ? `browser-smoke: PASS shard ${config.index}/${config.total}`
    : 'browser-smoke: PASS complete matrix';
}

export function createShardRecorder({ suite, config, expectedIds, outputDirectory,
  receiptPath = process.env.JJO_CI_SHARD_RECEIPT, head = sourceSha() }) {
  assertUnique(expectedIds, `${suite} expected coverage`);
  fs.mkdirSync(outputDirectory, { recursive: true });
  const filename = receiptPath || path.join(outputDirectory, 'shard-receipt.json');
  fs.mkdirSync(path.dirname(filename), { recursive: true });
  const receipt = {
    schemaVersion: 1, suite, sourceSha: head,
    runId: process.env.GITHUB_RUN_ID || null,
    runAttempt: process.env.GITHUB_RUN_ATTEMPT || null,
    shard: { index: config.index, total: config.total },
    expectedCount: expectedIds.length, completedCaseIds: [], timings: [], status: 'running',
    ...(suite === 'smoke' ? { trustedInteractions: [] } : {}),
  };
  const expected = new Set(expectedIds);
  const completed = new Set();
  const save = () => fs.writeFileSync(filename, JSON.stringify(receipt, null, 2) + '\n');
  save();
  return {
    filename,
    complete(id, elapsedMs, evidence) {
      assert.equal(receipt.status, 'running', 'Cannot append cases after a terminal receipt');
      assert(expected.has(id), `Unplanned ${suite} case: ${id}`);
      assert(!completed.has(id), `Duplicate ${suite} case: ${id}`);
      if (suite === 'smoke' && TRUSTED_INTERACTION_PHASE_IDS.includes(id)) {
        validateTrustedInteractionEvidence([evidence], [id]);
        receipt.trustedInteractions.push(structuredClone(evidence));
      } else {
        assert.equal(evidence, undefined, `Unexpected evidence for ${suite} case: ${id}`);
      }
      completed.add(id);
      receipt.completedCaseIds.push(id);
      if (elapsedMs !== undefined) receipt.timings.push({ id, elapsedMs });
      save();
    },
    pass() {
      assert.equal(receipt.status, 'running', 'Cannot pass a terminal receipt');
      assert.equal(completed.size, expected.size,
        `${suite}: missing cases: ${expectedIds.filter(id => !completed.has(id)).join(', ')}`);
      if (suite === 'smoke') {
        // With both groups present (including the default unsharded run), this
        // enforces the original global >=30 route-click threshold before PASS.
        validateTrustedInteractionEvidence(receipt.trustedInteractions,
          expectedIds.filter(id => TRUSTED_INTERACTION_PHASE_IDS.includes(id)));
      }
      receipt.status = 'passed';
      save();
    },
    fail(error) {
      receipt.status = 'failed';
      receipt.error = String(error);
      save();
    },
  };
}

export function validateShardReceipts({ suite, plan, receipts, head, runId = null }) {
  assertUnique(plan.flat(), `${suite} planned coverage`);
  assert.equal(receipts.length, plan.length, `${suite}: missing or extra shard receipts`);
  const seenShards = new Set();
  const completed = [];
  const trustedInteractions = [];
  for (const receipt of receipts) {
    assert.equal(receipt.schemaVersion, 1, 'Unknown receipt schema');
    assert.equal(receipt.suite, suite, 'Receipt suite mismatch');
    assert.equal(receipt.sourceSha, head, 'Receipt source SHA mismatch');
    if (runId !== null) assert.equal(receipt.runId, runId, 'Receipt workflow run mismatch');
    assert.equal(receipt.shard?.total, plan.length, 'Receipt shard total mismatch');
    const index = receipt.shard?.index;
    assert(Number.isSafeInteger(index) && index >= 0 && index < plan.length, 'Invalid receipt shard index');
    assert(!seenShards.has(index), 'Duplicate shard receipt');
    seenShards.add(index);
    assert.equal(receipt.status, 'passed', `Shard ${index} did not pass`);
    assert.equal(receipt.expectedCount, plan[index].length, 'Receipt expected count mismatch');
    assertUnique(receipt.completedCaseIds, `Shard ${index}`);
    assert.deepEqual([...receipt.completedCaseIds].sort(), [...plan[index]].sort(),
      `Shard ${index}: missing, extra, or wrongly assigned cases`);
    if (suite === 'smoke') {
      validateTrustedInteractionEvidence(receipt.trustedInteractions,
        plan[index].filter(id => TRUSTED_INTERACTION_PHASE_IDS.includes(id)));
      trustedInteractions.push(...receipt.trustedInteractions);
    }
    completed.push(...receipt.completedCaseIds);
  }
  assertUnique(completed, `${suite} aggregate coverage`);
  assert.deepEqual([...completed].sort(), [...plan.flat()].sort(), 'Incomplete aggregate coverage');
  return { suite, shards: plan.length, completedCount: completed.length, sourceSha: head,
    ...(suite === 'smoke' ? { trustedInteractions: validateTrustedInteractionEvidence(trustedInteractions) } : {}) };
}
