import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { attach, Cdp, describeCommand, evaluate, fetchPublic, poll, removeProfile, SLOW_STEP_MS,
  startChrome, stopChild, TIMEOUT } from './browser-smoke-harness.mjs';
import { fetchSlide, readPinnedSlides, waitForImage } from './robot-lecture-slides.mjs';
import { DESTINATION_TIMEOUT, expectUrl } from './browser-interaction-audits-v4.mjs';

const harnessUrl = new URL('./browser-smoke-harness.mjs', import.meta.url).href;

function runFixture(t, chromeSource, exercise, { debugPort } = {}) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'jjo-chrome-fixture-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const executable = path.join(directory, 'chrome-fixture');
  if (chromeSource) {
    fs.writeFileSync(executable, `#!/usr/bin/env node\n${chromeSource}`, { mode: 0o700 });
  }
  const env = { ...process.env, TMPDIR: directory, CHROME_PATH: executable };
  if (debugPort === undefined) delete env.JJO_SMOKE_DEBUG_PORT;
  else env.JJO_SMOKE_DEBUG_PORT = debugPort;
  const result = spawnSync(process.execPath, ['--input-type=module', '-e', `
    import assert from 'node:assert/strict';
    import fs from 'node:fs';
    import { startChrome, stopChild, removeProfile } from ${JSON.stringify(harnessUrl)};
    ${exercise}
  `], {
    env,
    encoding: 'utf8',
    timeout: 10_000,
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(fs.readdirSync(directory).filter((name) => name.startsWith('jjo-smoke-')), []);
}

test('Chrome launcher waits for its own DevTools address, uses port zero and keeps compositing off the software GPU', (t) => {
  runFixture(t, `
    if (!process.argv.includes('--remote-debugging-port=0')) process.exit(7);
    if (!process.argv.includes('--remote-debugging-address=127.0.0.1')) process.exit(8);
    if (!process.argv.includes('--use-angle=swiftshader')) process.exit(9);
    if (!process.argv.includes('--disable-gpu-compositing')) process.exit(10);
    process.stderr.write('DevTools listening on ws://127.0.0.1:');
    setTimeout(() => process.stderr.write('49321/devtools/browser/fixture-'), 50);
    setTimeout(() => process.stderr.write('owned\\n'), 300);
    setInterval(() => {}, 1_000);
  `, `
    const chrome = await startChrome();
    try {
      assert.equal(chrome.url, 'ws://127.0.0.1:49321/devtools/browser/fixture-owned');
      assert.ok(fs.existsSync(chrome.profile));
    } finally {
      await stopChild(chrome.child);
      removeProfile(chrome.profile);
    }
  `);
});

test('a startup timeout retries once with a fresh process and profile', (t) => {
  runFixture(t, `
    const fs = require('node:fs');
    const marker = process.env.TMPDIR + '/attempts';
    const retry = fs.existsSync(marker);
    fs.appendFileSync(marker, '1');
    if (retry) process.stderr.write('DevTools listening on ws://127.0.0.1:49322/devtools/browser/retry-owned\\n');
    setInterval(() => {}, 1_000);
  `, `
    const chrome = await startChrome({ startupTimeout: 1500 });
    try {
      assert.equal(chrome.url, 'ws://127.0.0.1:49322/devtools/browser/retry-owned');
      assert.equal(fs.readFileSync(process.env.TMPDIR + '/attempts', 'utf8'), '11');
      assert.equal(fs.readdirSync(process.env.TMPDIR).filter(name => name.startsWith('jjo-smoke-')).length, 1);
    } finally {
      await stopChild(chrome.child);
      removeProfile(chrome.profile);
    }
  `);
});

// The fixture above proves that the switch is passed. Chrome ignores a switch it
// no longer knows, so ask the real browser what it does with the page and WebGL.
test('real Chrome composites the page on the CPU and still offers WebGL', async () => {
  const chrome = await startChrome();
  let cdp;
  try {
    cdp = await Cdp.connect(chrome.url);
    const { gpu } = await cdp.send('SystemInfo.getInfo');
    assert.equal(gpu.featureStatus.gpu_compositing, 'disabled_software',
      'each frame of `/` through SwiftShader takes seconds and ends in CDP timeouts');
    const { sessionId } = await attach(cdp);
    assert.equal(await evaluate(cdp, sessionId, `Boolean(document.createElement('canvas').getContext('webgl2'))`), true);
  } finally {
    cdp?.close();
    await stopChild(chrome.child, 'SIGKILL');
    removeProfile(chrome.profile);
  }
});

test('two startup timeouts fail closed and remove both profiles', (t) => {
  runFixture(t, `
    require('node:fs').appendFileSync(process.env.TMPDIR + '/attempts', '1');
    process.stderr.write('fixture waiting for DevTools\\n');
    setInterval(() => {}, 1_000);
  `, `
    await assert.rejects(startChrome({ startupTimeout: 1500 }), (error) => {
      assert.match(error.message, /Timed out: Chrome DevTools endpoint/);
      assert.match(error.message, /fixture waiting for DevTools/);
      return true;
    });
    assert.equal(fs.readFileSync(process.env.TMPDIR + '/attempts', 'utf8'), '11');
  `);
});

test('early Chrome exit reports the exit code and stderr and removes its profile', (t) => {
  runFixture(t, `
    require('node:fs').appendFileSync(process.env.TMPDIR + '/attempts', '1');
    process.stderr.write('fixture: ' + process.argv.find((arg) => arg.startsWith('--remote-debugging-port=')));
    process.exitCode = 17;
  `, `
    await assert.rejects(startChrome(), (error) => {
      assert.match(error.message, /exited before startup \\(17\\)/);
      assert.match(error.message, /fixture: --remote-debugging-port=9444/);
      return true;
    });
    assert.equal(fs.readFileSync(process.env.TMPDIR + '/attempts', 'utf8'), '1');
  `, { debugPort: '9444' });
});

test('missing Chrome executable reports a spawn error and removes its profile', (t) => {
  runFixture(t, null, `await assert.rejects(startChrome(), /ENOENT/);`);
});

test('a blocked hit test retries until the point is clickable', async () => {
  const point = { x: 24, y: 48 };
  const samples = [{ blocked: true }, point];
  assert.equal(await poll(() => samples.shift(), 'result hit-test', 2_000, (p) => p && !p.blocked), point);
});

test('a persistent obstruction fails with the last hit-test diagnostic', async () => {
  const blocked = { blocked: true, tag: 'DIV' };
  await assert.rejects(
    poll(() => blocked, 'result hit-test', 100, (p) => p && !p.blocked),
    /Timed out: result hit-test; last=\{"blocked":true,"tag":"DIV"\}/,
  );
});

test('expectUrl uses the harness TIMEOUT budget and recovers across transient navigation errors', async () => {
  assert.equal(DESTINATION_TIMEOUT, TIMEOUT);
  assert.equal(TIMEOUT, 20_000);
  let step = 0;
  const cdp = {
    async send(method) {
      assert.equal(method, 'Runtime.evaluate');
      step += 1;
      if (step === 1) return { result: { value: false } };
      if (step === 2) throw new Error('Execution context was destroyed');
      return { result: { value: true } };
    },
  };
  await expectUrl(cdp, 'session-1', new URL('http://127.0.0.1:4321/news'), '/ nav:Primary navigation:News destination');
  assert.equal(step, 3);
});

test('expectUrl timeout error includes route, focus, and loading diagnostics', async () => {
  const diagnostic = {
    actual: '/research',
    href: 'http://127.0.0.1:4321/research',
    activeText: 'Home',
    activeHref: '/',
    readyState: 'complete',
    routeLoading: true,
  };
  const cdp = {
    async send(method, params) {
      assert.equal(method, 'Runtime.evaluate');
      if (params.expression.includes('readyState')) return { result: { value: diagnostic } };
      return { result: { value: false } };
    },
  };
  await assert.rejects(
    expectUrl(cdp, 'session-1', new URL('http://127.0.0.1:4321/'), '/research breadcrumb:Home destination', 150),
    (error) => {
      assert.match(error.message, /Timed out:/);
      assert.match(error.message, /"actual":"\/research"/);
      assert.match(error.message, /"readyState":"complete"/);
      assert.match(error.message, /"routeLoading":true/);
      return true;
    },
  );
});

test('ArticleImageViewer defers initial width styling until image dimensions are ready', () => {
  const source = fs.readFileSync(new URL('../src/components/post/ArticleImageViewer.astro', import.meta.url), 'utf8');
  const openBlock = source.match(/const open =[\s\S]*?\n {6}\};/)?.[0];
  assert.ok(openBlock);
  assert.equal(openBlock.includes('resize(1);'), false);
  assert.match(openBlock, /current\.complete && current\.naturalWidth > 0/);
  assert.match(source, /if \(!ratio\) return;\s*pendingInitial = false;/);
  assert.match(openBlock, /!pendingInitial/);
});

test('fetchPublic retries transient 5xx and network errors, never 4xx', async () => {
  const replies = (sequence) => {
    const calls = [];
    const fetchImpl = async (url) => {
      calls.push(url);
      const next = sequence.shift();
      if (next instanceof Error) throw next;
      return { status: next, ok: next >= 200 && next < 300 };
    };
    return { calls, fetchImpl };
  };
  const options = (fetchImpl) => ({ fetchImpl, backoff: 0 });

  const recovered = replies([503, new TypeError('fetch failed'), 200]);
  assert.equal((await fetchPublic('https://example.test/a.png', {}, options(recovered.fetchImpl))).status, 200);
  assert.equal(recovered.calls.length, 3);

  const missing = replies([404, 200]);
  assert.equal((await fetchPublic('https://example.test/b.png', {}, options(missing.fetchImpl))).status, 404);
  assert.equal(missing.calls.length, 1, '4xx is returned to the assertion without retry');

  const down = replies([503, 502, 500, 200]);
  assert.equal((await fetchPublic('https://example.test/c.png', {}, options(down.fetchImpl))).status, 500);
  assert.equal(down.calls.length, 3, 'a persistent outage still fails after the bounded attempts');
});

test('lecture cold-entry audit isolates every route and re-measures once', () => {
  const source = fs.readFileSync(new URL('./browser-lecture-image-audit.mjs', import.meta.url), 'utf8');
  assert.match(source, /export const COLD_ENTRY_ATTEMPTS = 2;/);
  assert.doesNotMatch(source, /index === 0/, 'the first route must not reuse the shared phase target');
  assert.match(source, /Target\.createBrowserContext/);
  assert.match(source, /misses\.length < COLD_ENTRY_ATTEMPTS/);
});

test('a slow step is reported with its command and still passes', async (t) => {
  assert.equal(describeCommand('Runtime.evaluate', { expression: '1 +\n   1' }), 'Runtime.evaluate 1 + 1');
  assert.equal(describeCommand('Page.enable'), 'Page.enable');
  assert.ok(describeCommand('Runtime.evaluate', { expression: 'x'.repeat(900) }).length < 150);

  const lines = [];
  t.mock.method(console, 'warn', (line) => lines.push(line));
  let clock = 0;
  t.mock.method(Date, 'now', () => clock);
  assert.equal(await poll(async () => { clock += SLOW_STEP_MS - 1; return 'fast'; }, 'fast step'), 'fast');
  assert.deepEqual(lines, []);
  assert.equal(await poll(async () => { clock += SLOW_STEP_MS; return 'slow'; }, 'slow step'), 'slow');
  assert.deepEqual(lines, [`browser-smoke: SLOW ${SLOW_STEP_MS} ms slow step`]);
});

test('every robot-learning chapter pins its slides by hash', () => {
  for (const chapter of [2, 3, 4, 5, 6, 7]) {
    for (const [url, sha256] of readPinnedSlides([chapter])) {
      assert.ok(url.includes(`/week-0${chapter}/slide-`), url);
      assert.match(sha256, /^[0-9a-f]{64}$/);
    }
  }
});

test('a lecture slide survives a busy CDN node, but not a missing or changed file', async (t) => {
  t.mock.method(console, 'warn', () => {});
  const url = 'https://raw.githubusercontent.com/fixture/slide-1.jpg';
  const sha256 = createHash('sha256').update('slide').digest('hex');
  const attempt = async (...statuses) => {
    let calls = 0;
    const fetchImpl = async () => new Response('slide', { status: statuses[Math.min(calls++, statuses.length - 1)] });
    const result = await fetchSlide(url, sha256, { attempts: 4, backoff: 0, fetchImpl }).then(String, (error) => error.message);
    return [calls, result];
  };
  assert.deepEqual(await attempt(503, 503, 200), [3, 'slide']);
  assert.deepEqual(await attempt(503), [4, `Lecture slide ${url}: HTTP 503`]);
  assert.deepEqual(await attempt(404), [1, `Lecture slide ${url}: HTTP 404`]);
  await assert.rejects(fetchSlide(url, 'reviewed', { attempts: 4, backoff: 0, fetchImpl: async () => new Response('other') }),
    /slide-1\.jpg: sha256 [0-9a-f]{64}, reviewed reviewed/);
});

test('an image that never appears is named in the error', async () => {
  const state = { src: 'https://example.test/slide-6.jpg', complete: true, naturalWidth: 0 };
  const cdp = { send: async (_method, { expression }) => ({ result: { value: expression.includes('currentSrc') ? state : false } }) };
  await assert.rejects(waitForImage(cdp, 'session-1', 'img', 4, 'Chapter 02 image decoded', 150),
    /Timed out: Chapter 02 image decoded; last=false; image 4 \{"src":"https:\/\/example\.test\/slide-6\.jpg","complete":true,"naturalWidth":0\}/);
});
