// Temporary: compare compositing modes and page effects on the CI runner.
import { Cdp, attach, evaluate, sleep, startChrome, startPreview, viewport, BASE } from './browser-smoke-harness.mjs';
const preview = await startPreview();
const frames = `new Promise(r=>{const t=performance.now();requestAnimationFrame(()=>requestAnimationFrame(()=>r(Math.round(performance.now()-t))))})`;
const CSS = {
  none: '', backdrop: '*,*::before,*::after{backdrop-filter:none!important}',
  filter: '*,*::before,*::after{filter:none!important}',
  blend: '*,*::before,*::after{mix-blend-mode:normal!important}',
  mask: '*,*::before,*::after{mask:none!important;-webkit-mask:none!important}',
  shadow: '*,*::before,*::after{box-shadow:none!important;text-shadow:none!important}',
  canvas: 'canvas{display:none!important}',
};
async function run(label, cases) {
  const chrome = await startChrome(); const cdp = await Cdp.connect(chrome.url);
  for (const [path, css] of cases) {
    const page = await attach(cdp); const sid = page.sessionId;
    await viewport(cdp, sid, { width: 1440, height: 900 });
    await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] }, sid);
    if (CSS[css]) await cdp.send('Page.addScriptToEvaluateOnNewDocument', { source: `new MutationObserver((_,o)=>{if(document.head){const s=document.createElement('style');s.textContent=${JSON.stringify(CSS[css])};document.head.append(s);o.disconnect()}}).observe(document,{childList:true,subtree:true})` }, sid);
    const t = Date.now(); const marks = [];
    try { await cdp.send('Page.navigate', { url: BASE + path }, sid); await sleep(300); for (let i = 0; i < 6; i++) marks.push(await evaluate(cdp, sid, frames)); } catch (e) { marks.push(e.message.slice(0, 60)); }
    const gl = await evaluate(cdp, sid, `(()=>{const g=document.createElement('canvas').getContext('webgl2');const x=g&&g.getExtension('WEBGL_debug_renderer_info');return g?g.getParameter(x?x.UNMASKED_RENDERER_WEBGL:g.RENDERER):null})()`).catch((e) => e.message.slice(0, 40));
    console.log(`RESULT ${label} ${path} css=${css} total=${Date.now() - t} frames=${JSON.stringify(marks)} gl=${gl}`);
    await cdp.send('Target.closeTarget', { targetId: page.targetId }).catch(() => {});
  }
  chrome.child.kill('SIGKILL'); await sleep(500);
}
const both = [['/', 'none'], ['/research', 'none'], ['/about', 'none'], ['/', 'none']];
process.env.TMP_EXTRA = '--disable-gpu-compositing'; await run('cpu-compositing', both);
process.env.TMP_EXTRA = ''; await run('gpu-compositing', [...both, ...Object.keys(CSS).slice(1).map((k) => ['/', k])]);
preview?.kill?.('SIGTERM'); process.exit(0);
