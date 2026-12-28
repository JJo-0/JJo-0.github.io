// Temporary: record what the slide host answers when an image never appears.
import { attach, Cdp, evaluate, navigate, removeProfile, startChrome, stopChild, viewport, waitExpression } from './browser-smoke-harness.mjs';
const end = Date.now() + Number(process.env.PROBE_MS || 240_000);
const chapters = ['ch02-control-mdp', 'ch03-imitation-learning', 'ch06-generative-models'];
const sizes = [[320, true], [390, true], [1440, false]];
const totals = { trials: 0, failures: 0, requests: 0, status: {} };
console.warn = () => {};
while (Date.now() < end) {
  const chapter = chapters[totals.trials % chapters.length];
  const chrome = await startChrome();
  const cdp = await Cdp.connect(chrome.url);
  const seen = new Map();
  cdp.socket.addEventListener('message', ({ data }) => {
    const { method, params } = JSON.parse(String(data));
    if (method === 'Network.requestWillBeSent' && params.request.url.includes('raw.githubusercontent')) {
      seen.set(params.requestId, { url: params.request.url.slice(-22), sent: params.timestamp }); totals.requests += 1;
    }
    const entry = seen.get(params?.requestId);
    if (!entry) return;
    if (method === 'Network.responseReceived') {
      const { status, protocol, headers, connectionId, connectionReused } = params.response;
      totals.status[status] = (totals.status[status] || 0) + 1;
      Object.assign(entry, { status, protocol, connectionId, connectionReused, wait: params.timestamp - entry.sent,
        headers: Object.fromEntries(Object.entries(headers).filter(([k]) => /retry|cache|served|rate|content-(type|length)|fastly/i.test(k))) });
    }
    if (method === 'Network.loadingFailed') Object.assign(entry, { failed: params.errorText, canceled: params.canceled, after: params.timestamp - entry.sent });
    if (method === 'Network.loadingFinished') entry.done = params.timestamp - entry.sent;
  });
  try {
    const { sessionId } = await attach(cdp);
    for (const [width, mobile] of sizes) {
      await viewport(cdp, sessionId, { width, height: 900, mobile, touch: mobile, reduced: true });
      await navigate(cdp, sessionId, '/posts/rl-robot-learning-ch01-introduction/');
    }
    await viewport(cdp, sessionId, { width: 320, height: 900, mobile: true, touch: true, reduced: true });
    await navigate(cdp, sessionId, `/posts/rl-robot-learning-${chapter}/`);
    const all = `document.querySelectorAll('.lecture-slide img,[data-learning-figure] img')`;
    const count = await evaluate(cdp, sessionId, `${all}.length`);
    totals.trials += 1;
    for (let i = 0; i < count; i += 1) {
      await evaluate(cdp, sessionId, `${all}[${i}].scrollIntoView({block:'center',behavior:'instant'})`);
      try { await waitExpression(cdp, sessionId, `(()=>{const e=${all}[${i}];return e.complete&&e.naturalWidth>0})()`, 'image', 20_000); } catch {
        totals.failures += 1;
        const state = await evaluate(cdp, sessionId, `(()=>{const e=${all}[${i}];return {src:e.src.slice(-22),complete:e.complete,width:e.naturalWidth,top:e.getBoundingClientRect().top}})()`);
        console.log('FAILED', new Date().toISOString(), chapter, i, JSON.stringify(state), JSON.stringify([...seen.values()].filter((e) => e.url === state.src)),
          'others:', JSON.stringify([...seen.values()].filter((e) => e.url !== state.src && (e.failed || e.status !== 200)).slice(0, 6)));
        break;
      }
    }
  } catch (error) { console.log('ERROR', error.message.slice(0, 200)); }
  cdp.close(); await stopChild(chrome.child, 'SIGKILL'); removeProfile(chrome.profile);
}
console.log('TOTAL', JSON.stringify(totals));
process.exit(0);
