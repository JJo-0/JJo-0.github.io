import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { once } from 'node:events';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const HOST = '127.0.0.1';
export const PORT = Number(process.env.JJO_SMOKE_PORT || 4321);
export const BASE = process.env.JJO_SMOKE_BASE_URL || `http://${HOST}:${PORT}`;
export const DEBUG_PORT = Number(process.env.JJO_SMOKE_DEBUG_PORT || 0);
export const REQUIRE_GPU = process.env.JJO_SMOKE_REQUIRE_GPU === '1';
export const TIMEOUT = 20_000;
export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Hosted runners can take longer than a normal DOM/CDP assertion to launch
// Chrome. Keep that startup budget separate from every actual test timeout.
const CHROME_STARTUP_TIMEOUT = 60_000;
const CHROME_STARTUP_ATTEMPTS = 2;
const CHROME_DIAGNOSTIC_LIMIT = 8_192;
class ChromeStartupTimeout extends Error {}
// Wait for the complete line: stderr may split the browser UUID across chunks.
const DEVTOOLS_ENDPOINT = /^DevTools listening on (ws:\/\/127\.0\.0\.1:\d+\/devtools\/browser\/[\w-]+)\r?\n/m;

const TRANSIENT_NAVIGATION_ERROR_PATTERNS = Object.freeze([
  /Inspected target navigated or closed/i,
  /Execution context was destroyed/i,
  /Cannot find context with specified id/i,
]);

export function isTransientNavigationError(error) {
  const message = error instanceof Error ? error.message : String(error ?? '');
  return TRANSIENT_NAVIGATION_ERROR_PATTERNS.some((pattern) => pattern.test(message));
}

// GitHub Pages occasionally answers a single static-asset request with a
// transient 5xx (observed: 503 on a slide PNG that served 200 moments later).
// Retry only server/network failures; any 4xx or a hash mismatch still fails.
export const PUBLIC_FETCH_ATTEMPTS = 3;
export async function fetchPublic(url, init = {}, { attempts = PUBLIC_FETCH_ATTEMPTS, fetchImpl = fetch, backoff = 1_000 } = {}) {
  let lastError = null;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const response = await fetchImpl(url, { ...init, signal: AbortSignal.timeout(30_000) });
      if (response.status < 500 || attempt === attempts) return response;
      lastError = new Error(`HTTP ${response.status}`);
    } catch (error) {
      if (attempt === attempts) throw error;
      lastError = error;
    }
    console.warn(`public-fetch: retry ${attempt}/${attempts - 1} ${url} (${lastError.message})`);
    await sleep(backoff * attempt);
  }
  throw lastError;
}

export function canonicalPathname(value) {
  const pathname = value || '/';
  if (pathname === '/') return '/';
  const normalized = pathname.replace(/\/+$/, '');
  return normalized || '/';
}

export function pathnameEqualsExpression(expectedPathname) {
  const expected = canonicalPathname(expectedPathname);
  return `(() => {
    const value = location.pathname || '/';
    const normalized = value === '/' ? '/' : (value.replace(/\\/+$/, '') || '/');
    return normalized === ${JSON.stringify(expected)};
  })()`;
}

let reducedMotionOverride = null;

export function setReducedMotionOverride(value) {
  reducedMotionOverride = value;
}

// A slow step that still passes leaves no trace, and the timeout it turns into
// on a busier day then has no history. Report the slow steps; never fail them.
export const SLOW_STEP_MS = 2_000;
function reportSlow(label, started) {
  const elapsed = Date.now() - started;
  if (elapsed >= SLOW_STEP_MS) console.warn(`browser-smoke: SLOW ${elapsed} ms ${label}`);
}

// Method plus a short, single-line view of what was evaluated or opened.
export function describeCommand(method, params = {}) {
  const subject = String(params.expression ?? params.url ?? '').replace(/\s+/g, ' ').trim();
  return subject ? `${method} ${subject.slice(0, 120)}` : method;
}

// Only the deployed site is reached over a network that can stall. A local
// preview has no such excuse, so nothing is ever retried there.
const LIVE_RETRY = Boolean(process.env.JJO_SMOKE_BASE_URL);
// No byte received for this long means stalled. A slow transfer that is still
// moving is not a stall: it keeps failing on the ordinary timeout.
export const STALL_MS = 5_000;
// Connection failures without an HTTP answer. Any status the server did send
// (404, 5xx) and any completed but broken file is a result, not a stall.
const TRANSPORT_ERROR =
  /ERR_(?:TIMED_OUT|EMPTY_RESPONSE|NETWORK_CHANGED|CONNECTION_\w+|HTTP2_\w+|QUIC_\w+)\b/;
const NETWORK_REPORT_LIMIT = 8;

export class WaitTimeout extends Error {}

// Requests of one page that are still open or did not succeed. Successful ones
// are dropped as they finish, and a new main document starts a new page.
export class NetworkLog {
  constructor() {
    this.pages = new Map();
  }

  track(sessionId, frameId) {
    this.pages.set(sessionId, { frameId, requests: new Map() });
  }

  handle({ method, params, sessionId }) {
    const page = this.pages.get(sessionId);
    if (!page) return;
    const { requests } = page;
    if (method === 'Network.requestWillBeSent') {
      const { requestId, request, type, frameId } = params;
      if (type === 'Document' && frameId === page.frameId) requests.clear();
      const now = Date.now();
      requests.set(requestId, {
        url: request.url, type, started: now, lastActivity: now, status: null, state: 'pending', error: null,
      });
      return;
    }
    const entry = requests.get(params?.requestId);
    if (!entry) return;
    entry.lastActivity = Date.now();
    if (method === 'Network.responseReceived') {
      entry.status = params.response.status;
    } else if (method === 'Network.loadingFinished') {
      if (entry.status >= 400) entry.state = 'finished';
      else requests.delete(params.requestId);
    } else if (method === 'Network.loadingFailed') {
      // Blocked by the harness itself, or dropped by the page: not a failure.
      if (params.blockedReason || params.canceled) requests.delete(params.requestId);
      else Object.assign(entry, { state: 'failed', error: params.errorText });
    }
  }

  requests(sessionId) {
    return [...(this.pages.get(sessionId)?.requests.values() ?? [])];
  }

  // Same-origin requests a retry may help: no byte for STALL_MS, or a
  // connection that broke before the response was complete.
  stalled(sessionId, now = Date.now()) {
    const origin = new URL(BASE).origin;
    return this.requests(sessionId).filter((entry) => {
      if (!URL.canParse(entry.url) || new URL(entry.url).origin !== origin || entry.status >= 400) return false;
      if (entry.state === 'pending') return now - entry.lastActivity >= STALL_MS;
      return entry.state === 'failed' && TRANSPORT_ERROR.test(entry.error);
    });
  }

  describe(sessionId, now = Date.now()) {
    if (!this.pages.has(sessionId)) return '';
    const entries = this.requests(sessionId);
    const rows = entries.slice(0, NETWORK_REPORT_LIMIT).map((entry) => {
      const status = entry.status === null ? 'no response' : `status=${entry.status}`;
      const detail = entry.state === 'pending'
        ? `open ${now - entry.started} ms, idle ${now - entry.lastActivity} ms`
        : entry.error ?? '';
      return `${entry.state} ${status} ${entry.type} ${entry.url.slice(0, 200)}${detail ? ` (${detail})` : ''}`;
    });
    if (entries.length > rows.length) rows.push(`and ${entries.length - rows.length} more`);
    return `; network: ${rows.join(' | ') || 'no pending or failed request'}`;
  }
}

// The page the running wait looks at. poll() only receives a callback, and
// this lets every wait, including those in the audits, name its open requests.
let evaluatedPage = null;
let evaluations = 0;

export async function poll(fn, label, timeout = TIMEOUT, isReady = Boolean) {
  const started = Date.now();
  const evaluationsBefore = evaluations;
  let value;
  let lastTransientError = null;
  while (Date.now() - started < timeout) {
    try {
      value = await fn();
      lastTransientError = null;
      if (isReady(value)) {
        reportSlow(label, started);
        return value;
      }
    } catch (error) {
      if (!isTransientNavigationError(error)) throw error;
      lastTransientError = error instanceof Error ? error.message : String(error);
      value = undefined;
    }
    await sleep(100);
  }
  const transient = lastTransientError ? `; transient=${JSON.stringify(lastTransientError)}` : '';
  const network = evaluations > evaluationsBefore
    ? evaluatedPage.cdp.network?.describe(evaluatedPage.sessionId) ?? ''
    : '';
  throw new WaitTimeout(`Timed out: ${label}; last=${JSON.stringify(value)}${transient}${network}`);
}

function executable(candidates) {
  for (const item of candidates) {
    if (item.includes(path.sep) && fs.existsSync(item)) return item;
    const found = spawnSync('sh', ['-lc', `command -v ${item}`], { encoding: 'utf8' });
    if (found.status === 0 && found.stdout.trim()) return found.stdout.trim();
  }
  return null;
}

export class Cdp {
  constructor(socket) {
    this.socket = socket;
    this.id = 0;
    this.pending = new Map();
    this.network = new NetworkLog();
    socket.addEventListener('message', ({ data }) => {
      const message = JSON.parse(String(data));
      if (message.method?.startsWith('Network.')) this.network.handle(message);
      const pending = message.id ? this.pending.get(message.id) : null;
      if (!pending) return;
      this.pending.delete(message.id);
      if (message.error) pending.reject(new Error(`${message.error.message} (${message.error.code})`));
      else pending.resolve(message.result || {});
    });
  }

  static async connect(url) {
    const socket = new WebSocket(url);
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('CDP open timeout')), TIMEOUT);
      socket.addEventListener('open', () => {
        clearTimeout(timer);
        resolve();
      });
      socket.addEventListener('error', () => {
        clearTimeout(timer);
        reject(new Error('CDP open error'));
      });
    });
    return new Cdp(socket);
  }

  send(method, params = {}, sessionId) {
    const id = ++this.id;
    const started = Date.now();
    const payload = { id, method, params };
    if (sessionId) payload.sessionId = sessionId;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new WaitTimeout(`CDP timeout: ${describeCommand(method, params)}${this.network.describe(sessionId)}`));
      }, TIMEOUT);
      this.pending.set(id, {
        resolve: (value) => {
          clearTimeout(timer);
          reportSlow(describeCommand(method, params), started);
          resolve(value);
        },
        reject: (error) => {
          clearTimeout(timer);
          reject(error);
        },
      });
      this.socket.send(JSON.stringify(payload));
    });
  }

  close() {
    this.socket.close();
  }
}

export async function startPreview() {
  if (process.env.JJO_SMOKE_BASE_URL) return null;
  const astro = new URL('../node_modules/astro/bin/astro.mjs', import.meta.url);
  const child = spawn(process.execPath, [fileURLToPath(astro), 'preview', '--host', HOST, '--port', String(PORT)], {
    cwd: process.cwd(),
    env: process.env,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let output = '';
  child.stdout.on('data', (chunk) => {
    output += chunk;
  });
  child.stderr.on('data', (chunk) => {
    output += chunk;
  });
  child.on('exit', (code) => {
    if (code && code !== 143) process.stderr.write(`preview exited ${code}\n${output}\n`);
  });
  try {
    await poll(async () => {
      try {
        return (await fetch(`${BASE}/`)).status < 500;
      } catch {
        return false;
      }
    }, `preview ${BASE}`);
  } catch (error) {
    await stopChild(child);
    throw error;
  }
  return child;
}

export async function startChrome({ startupTimeout = CHROME_STARTUP_TIMEOUT } = {}) {
  if (!Number.isSafeInteger(startupTimeout) || startupTimeout <= 0) {
    throw new Error('Chrome startup timeout must be a positive integer');
  }
  const chrome =
    process.env.CHROME_PATH ||
    executable([
      'google-chrome-stable',
      'google-chrome',
      'chromium',
      'chromium-browser',
      '/usr/bin/google-chrome',
      '/usr/bin/chromium',
    ]);
  if (!chrome) throw new Error('Chrome/Chromium not found');
  if (!Number.isInteger(DEBUG_PORT) || DEBUG_PORT < 0 || DEBUG_PORT > 65_535) {
    throw new Error('JJO_SMOKE_DEBUG_PORT must be an integer from 0 to 65535');
  }
  for (let attempt = 1; attempt <= CHROME_STARTUP_ATTEMPTS; attempt++) {
    try {
      return await startChromeAttempt(chrome, startupTimeout);
    } catch (error) {
      // Retry only a timed-out launch, never a missing executable, a process
      // exit, a failed CDP command, or a failed page/feature assertion.
      if (!(error instanceof ChromeStartupTimeout) || attempt === CHROME_STARTUP_ATTEMPTS) throw error;
      console.warn(`browser-smoke: RETRY Chrome startup (${attempt}/${CHROME_STARTUP_ATTEMPTS})\n${error.message}`);
    }
  }
  throw new Error('Chrome startup attempts exhausted');
}

async function startChromeAttempt(chrome, startupTimeout) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'jjo-smoke-'));
  const child = spawn(
    chrome,
    [
      '--headless=new',
      // Headless CI has no physical mouse. Model the desktop input device in
      // Blink itself, not by replacing matchMedia in the tested application.
      // Per-target CDP touch emulation still switches mobile to coarse/no-hover.
      '--blink-settings=primaryHoverType=2,availableHoverTypes=2,primaryPointerType=4,availablePointerTypes=4',
      '--no-sandbox',
      '--disable-dev-shm-usage',
      '--disable-background-networking',
      '--disable-extensions',
      '--disable-sync',
      '--mute-audio',
      '--no-first-run',
      '--enable-webgl',
      '--ignore-gpu-blocklist',
      '--use-angle=swiftshader',
      '--enable-unsafe-swiftshader',
      // SwiftShader stands in for a GPU so that WebGL runs. Compositing the
      // whole page through it as well takes about five seconds per frame of
      // `/` and `/research` on a hosted runner, so let the CPU compositor do it.
      '--disable-gpu-compositing',
      `--remote-debugging-address=${HOST}`,
      `--remote-debugging-port=${DEBUG_PORT}`,
      `--user-data-dir=${profile}`,
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'pipe'] },
  );
  let stderr = '';
  let endpoint;
  let spawnError;
  child.once('error', (error) => { spawnError = error; });
  child.stderr.on('data', (chunk) => {
    const combined = stderr + chunk;
    // Scan before trimming so a burst of later diagnostics cannot discard the
    // owned endpoint. Never probe another browser listening on a shared port.
    endpoint ??= combined.match(DEVTOOLS_ENDPOINT)?.[1];
    stderr = combined.slice(-CHROME_DIAGNOSTIC_LIMIT);
  });
  try {
    const url = await poll(() => {
      if (spawnError) throw spawnError;
      if (child.exitCode !== null || child.signalCode !== null) {
        throw new Error(`Chrome exited before startup (${child.signalCode || child.exitCode})`);
      }
      return endpoint;
    }, 'Chrome DevTools endpoint', startupTimeout);
    return { child, profile, url };
  } catch (error) {
    try {
      await stopChild(child);
    } finally {
      removeProfile(profile);
    }
    const message = `${error.message}\nChrome stderr (tail):\n${stderr.trim() || '(empty)'}`;
    if (error.message.startsWith('Timed out: Chrome DevTools endpoint;')) {
      throw new ChromeStartupTimeout(message, { cause: error });
    }
    throw new Error(message, { cause: error });
  }
}

export async function stopChild(child, signal = 'SIGTERM') {
  if (!child?.pid || child.exitCode !== null || child.signalCode !== null) return;
  const exited = once(child, 'exit');
  child.kill(signal);
  await Promise.race([exited, sleep(1_500)]);
  if (child.exitCode === null && child.signalCode === null) {
    child.kill('SIGKILL');
    await Promise.race([exited, sleep(1_500)]);
  }
}

export async function attach(cdp, { normalizeHistoryPath = true, browserContextId } = {}) {
  // An explicit browser context never shares renderer processes (and thus
  // Blink's in-memory resource cache) with targets in other contexts.
  const { targetId } = await cdp.send('Target.createTarget', {
    url: 'about:blank',
    ...(browserContextId ? { browserContextId } : {}),
  });
  const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
  await cdp.send('Target.activateTarget', { targetId });
  await cdp.send('Page.bringToFront', {}, sessionId);
  await cdp.send('Page.enable', {}, sessionId);
  await cdp.send('Runtime.enable', {}, sessionId);

  // Every synthetic target must be isolated before its first site navigation.
  // These are first-party functional tests, not measurements of real ad UX.
  // Prevent billable test traffic and third-party layout/annotation races;
  // leave all site-owned markup, scripts, navigation and assertions untouched.
  cdp.network?.track(sessionId, targetId);
  await cdp.send('Network.enable', {}, sessionId);
  await cdp.send('Network.setBlockedURLs', {
    urls: [
      '*googlesyndication.com/*',
      '*doubleclick.net/*',
      '*googletagmanager.com/*',
      '*google-analytics.com/*',
      '*fundingchoicesmessages.google.com/*',
    ],
  }, sessionId);

  await cdp.send(
    'Page.addScriptToEvaluateOnNewDocument',
    {
      source: `
        // GitHub Pages serves Astro directory routes with a terminal slash.
        // Keep the network response untouched, then normalize only the smoke
        // browser's history URL so route assertions stay identical to preview.
        const normalizeSmokePath = () => {
          // Native-fragment audits must keep the browser URL aligned with <base>.
          if (!${JSON.stringify(normalizeHistoryPath)}) return;
          // English links are canonical directory URLs in preview and Pages.
          // Never rewrite those URLs during strict native-destination checks.
          if (location.pathname.startsWith('/en/')) return;
          try {
            if (location.pathname !== '/' && /\\/+$/u.test(location.pathname)) {
              const normalizedPath = location.pathname.replace(/\\/+$/u, '') || '/';
              history.replaceState(
                history.state,
                '',
                normalizedPath + location.search + location.hash,
              );
            }
          } catch {}
        };
        normalizeSmokePath();
        document.addEventListener('astro:page-load', normalizeSmokePath);
        document.addEventListener('astro:after-swap', normalizeSmokePath);
        window.addEventListener('popstate', normalizeSmokePath);
        try { localStorage.setItem('theme', 'light'); } catch {}
        if (typeof SVGAElement !== 'undefined' && typeof SVGAElement.prototype.click !== 'function') {
          Object.defineProperty(SVGAElement.prototype, 'click', {
            configurable: true,
            value() {
              this.dispatchEvent(new MouseEvent('click', {
                bubbles: true,
                cancelable: true,
                composed: true,
                view: window,
              }));
            },
          });
        }
      `,
    },
    sessionId,
  );
  return { targetId, sessionId };
}

export async function evaluate(cdp, sessionId, expression) {
  evaluatedPage = { cdp, sessionId };
  evaluations += 1;
  const result = await cdp.send(
    'Runtime.evaluate',
    {
      expression,
      awaitPromise: true,
      returnByValue: true,
      userGesture: true,
    },
    sessionId,
  );
  if (result.exceptionDetails) {
    throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  }
  return result.result?.value;
}

export async function viewport(cdp, sessionId, options) {
  const { width, height, mobile = false, touch = false, reduced = false } = options;
  const effectiveReduced = reducedMotionOverride ?? reduced;
  await cdp.send(
    'Emulation.setDeviceMetricsOverride',
    { width, height, deviceScaleFactor: 1, mobile },
    sessionId,
  );
  await cdp.send(
    'Emulation.setTouchEmulationEnabled',
    { enabled: touch, maxTouchPoints: touch ? 5 : 1 },
    sessionId,
  );
  await cdp.send(
    'Emulation.setEmulatedMedia',
    {
      media: '',
      features: [
        {
          name: 'prefers-reduced-motion',
          value: effectiveReduced ? 'reduce' : 'no-preference',
        },
        { name: 'prefers-color-scheme', value: 'light' },
      ],
    },
    sessionId,
  );
}

// Which phase of the page load, or which request, took the time.
const SLOW_NAVIGATION = `(() => {
  const nav = performance.getEntriesByType('navigation')[0];
  const ms = (value) => Math.round(value || 0);
  return {
    firstByte: ms(nav?.responseStart), interactive: ms(nav?.domInteractive),
    contentLoaded: ms(nav?.domContentLoadedEventEnd), load: ms(nav?.loadEventEnd),
    slowest: performance.getEntriesByType('resource')
      .sort((a, b) => b.duration - a.duration).slice(0, 4)
      .map((entry) => [entry.name.slice(0, 90), ms(entry.startTime), ms(entry.duration)]),
  };
})()`;

export async function navigate(cdp, sessionId, pathname, { timeout = TIMEOUT } = {}) {
  const url = new URL(pathname, BASE);
  const started = Date.now();
  // GitHub Pages canonicalizes directory routes (`/research` -> `/research/`),
  // while Astro preview keeps the slashless pathname. Treat only that terminal
  // slash difference as equivalent; origin/query/hash must still match exactly.
  const arrived = `location.origin === ${JSON.stringify(url.origin)} &&
         ${pathnameEqualsExpression(url.pathname)} &&
         location.search === ${JSON.stringify(url.search)} &&
         location.hash === ${JSON.stringify(url.hash)}`;
  const settle = (condition = arrived) => poll(
    () => evaluate(cdp, sessionId, `${condition} && document.readyState === 'complete'`),
    `navigation ${pathname}`,
    timeout,
  );
  const open = async () => {
    const result = await cdp.send('Page.navigate', { url: url.href }, sessionId);
    if (result.errorText) {
      throw new Error(`Navigation ${url.href}: ${result.errorText}${cdp.network?.describe(sessionId) ?? ''}`);
    }
  };

  try {
    await open();
    await settle();
  } catch (error) {
    const stalled = LIVE_RETRY ? cdp.network?.stalled(sessionId) ?? [] : [];
    if (!stalled.length) throw error;
    console.warn(`browser-smoke: RETRY navigation ${pathname} (1/1) after ${error.message}`);
    await cdp.send('Page.stopLoading', {}, sessionId);
    // Once the document is there, opening the same URL again could count as a
    // same-document jump to its hash and leave the stalled resource in place.
    // The stopped document also reports `complete`, so wait for its successor.
    const stopped = await evaluate(cdp, sessionId, `${arrived} && performance.timeOrigin`);
    if (stopped) {
      await cdp.send('Page.reload', {}, sessionId);
      await settle(`performance.timeOrigin !== ${stopped} && ${arrived}`);
    } else {
      await open();
      await settle();
    }
  }
  if (Date.now() - started >= SLOW_STEP_MS) {
    console.warn(`browser-smoke: SLOW navigation detail ${JSON.stringify(await evaluate(cdp, sessionId, SLOW_NAVIGATION))}`);
  }
  await sleep(250);
}

// Request the given images again in place. Their sources are taken off first
// and restored a moment later: assigning an unchanged src would only join the
// request that is already stuck. Returns how many images were restarted.
const restartImages = (urls) => `(async () => {
  const urls = new Set(${JSON.stringify(urls)});
  const images = [...document.images].filter((image) =>
    urls.has(image.currentSrc || image.src) && !(image.complete && image.naturalWidth > 0));
  const saved = images.map((image) => ['srcset', 'src'].map((name) => [name, image.getAttribute(name)]));
  for (const image of images) for (const name of ['srcset', 'src']) image.removeAttribute(name);
  await new Promise((resolve) => setTimeout(resolve, 50));
  images.forEach((image, index) => {
    for (const [name, value] of saved[index]) if (value !== null) image.setAttribute(name, value);
  });
  return images.length;
})()`;

export async function waitExpression(cdp, sessionId, expression, label, timeout = TIMEOUT) {
  const wait = () => poll(() => evaluate(cdp, sessionId, expression), label, timeout);
  try {
    return await wait();
  } catch (error) {
    if (!LIVE_RETRY || !(error instanceof WaitTimeout)) throw error;
    const urls = (cdp.network?.stalled(sessionId) ?? [])
      .filter((entry) => entry.type === 'Image').map((entry) => entry.url);
    if (!urls.length || !(await evaluate(cdp, sessionId, restartImages(urls)).catch(() => 0))) throw error;
    console.warn(`browser-smoke: RETRY stalled image (1/1) after ${error.message}`);
    return await wait();
  }
}

export async function optionalExpression(cdp, sessionId, expression, timeout = 6_000) {
  const started = Date.now();
  while (Date.now() - started < timeout) {
    if (await evaluate(cdp, sessionId, expression)) return true;
    await sleep(100);
  }
  return false;
}

export function removeProfile(profile) {
  if (!profile) return;
  try {
    fs.rmSync(profile, { recursive: true, force: true, maxRetries: 3 });
  } catch {}
}
