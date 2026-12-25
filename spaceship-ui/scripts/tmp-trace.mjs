// Temporary: find out which thread blocks the first frames on the CI runner.
import os from 'node:os';
import { execSync } from 'node:child_process';
import { Cdp, attach, evaluate, setReducedMotionOverride, sleep, startChrome, startPreview, viewport, BASE } from './browser-smoke-harness.mjs';
const sh = (c) => { try { return execSync(c, { encoding: 'utf8' }).trim(); } catch (e) { return `failed ${e.status}`; } };
console.log('cpus', os.cpus().length, os.cpus()[0]?.model, sh('google-chrome --version'), 'fonts', sh('fc-list | wc -l'));
const preview = await startPreview();
const chrome = await startChrome();
const cdp = await Cdp.connect(chrome.url);
const events = [];
let done;
cdp.socket.addEventListener('message', (m) => {
  const d = JSON.parse(m.data);
  if (d.method === 'Tracing.dataCollected') events.push(...d.params.value);
  if (d.method === 'Tracing.tracingComplete') done?.();
});
const frames = `new Promise(r=>{const t=performance.now();requestAnimationFrame(()=>requestAnimationFrame(()=>r(Math.round(performance.now()-t))))})`;
for (const [reduced, path] of [[false, '/'], [true, '/'], [false, '/about'], [false, '/research'], [true, '/research'], [false, '/posts/bengio-berlin-safe-by-design-ai/']]) {
  const page = await attach(cdp);
  const sid = page.sessionId;
  await viewport(cdp, sid, { width: 1440, height: 900 });
  await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reduced ? 'reduce' : 'no-preference' }] }, sid);
  events.length = 0;
  await cdp.send('Tracing.start', { transferMode: 'ReportEvents', traceConfig: { includedCategories: ['toplevel', 'devtools.timeline', 'v8', 'gpu', 'viz', 'cc', 'blink', 'loading', 'ipc', 'disabled-by-default-devtools.timeline', 'disabled-by-default-v8.cpu_profiler', '__metadata'] } });
  const t = Date.now();
  await cdp.send('Page.navigate', { url: BASE + path }, sid);
  await sleep(300);
  const marks = [];
  for (let i = 0; i < 5; i++) { marks.push(await evaluate(cdp, sid, frames).catch((e) => e.message)); }
  const total = Date.now() - t;
  const info = await evaluate(cdp, sid, `({mode:document.querySelector('[data-experience-page]')?.dataset.motionMode,canvas:[...document.querySelectorAll('canvas')].map(c=>[c.className,c.width,c.height])})`).catch((e) => e.message);
  await new Promise((r) => { done = r; cdp.send('Tracing.end').catch(r); });
  const names = new Map();
  for (const e of events) if (e.ph === 'M' && (e.name === 'thread_name' || e.name === 'process_name')) names.set(e.name === 'thread_name' ? `${e.pid}/${e.tid}` : `${e.pid}`, e.args.name);
  const sum = new Map();
  for (const e of events) if (e.ph === 'X' && e.dur > 20000) {
    const where = `${names.get(`${e.pid}`)}|${names.get(`${e.pid}/${e.tid}`)}`;
    const src = e.args?.src_file ? `${e.args.src_file}:${e.args.src_func}` : (e.args?.data?.url || e.args?.data?.functionName || '');
    const key = `${where}|${e.name}|${String(src).slice(-90)}`;
    const v = sum.get(key) || [0, 0, 0]; v[0] += e.dur / 1000; v[1]++; v[2] = Math.max(v[2], e.dur / 1000); sum.set(key, v);
  }
  console.log(`\n### ${path} reduced=${reduced} total=${total} frames=${JSON.stringify(marks)} ${JSON.stringify(info)} events=${events.length}`);
  for (const [k, v] of [...sum].sort((a, b) => b[1][0] - a[1][0]).slice(0, 28)) console.log(`${v[0].toFixed(0).padStart(7)} ms  n=${v[1]} max=${v[2].toFixed(0)}  ${k}`);
  // CPU samples of the page's scripts
  const nodes = new Map(); const self = new Map();
  for (const e of events) if (e.name === 'ProfileChunk') {
    const pid = `${e.pid}:${e.id}`; const cp = e.args.data.cpuProfile || {};
    for (const n of cp.nodes || []) nodes.set(`${pid}:${n.id}`, n.callFrame);
    (cp.samples || []).forEach((s, i) => { const f = nodes.get(`${pid}:${s}`); if (!f) return; const k = `${f.functionName}@${(f.url || '').split('/').pop()}:${f.lineNumber}:${f.columnNumber}`; self.set(k, (self.get(k) || 0) + (e.args.data.timeDeltas?.[i] || 0) / 1000); });
  }
  console.log('self', [...self].sort((a, b) => b[1] - a[1]).slice(0, 12).map(([k, v]) => `${k}=${v.toFixed(0)}`).join('  '));
  await cdp.send('Target.closeTarget', { targetId: page.targetId }).catch(() => {});
}
chrome.child.kill('SIGKILL'); preview?.kill?.('SIGTERM'); process.exit(0);
