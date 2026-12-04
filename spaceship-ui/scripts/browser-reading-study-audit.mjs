import assert from 'node:assert/strict';
import { evaluate, navigate, viewport, waitExpression, sleep } from './browser-smoke-harness.mjs';

const elapsed = "document.querySelector('[data-study-elapsed]')?.textContent";
const pause = "document.querySelector('[data-study-toggle]')";
const ready = "document.querySelector('[data-study-clock]')?.hidden === false";
const article = '/posts/2026-09-13-rentosertib-phase3-news/';

export async function auditReadingStudy(cdp, sessionId) {
  await viewport(cdp, sessionId, { width: 320, height: 844, mobile: true, touch: true });
  await navigate(cdp, sessionId, article);
  await waitExpression(cdp, sessionId, ready, 'reading study clock mounted');
  const initial = await evaluate(cdp, sessionId, `({
    estimate:Number(document.querySelector('[data-estimated-reading-minutes]')?.dataset.estimatedReadingMinutes),
    clocks:document.querySelectorAll('[data-study-clock]').length,
    compact:document.querySelector('[data-study-clock-compact]')?.hidden === false,
    overflow:document.querySelector('[data-site-header]').scrollWidth > document.querySelector('[data-site-header]').clientWidth+2
  })`);
  assert(Number.isInteger(initial.estimate) && initial.estimate > 0);
  assert.equal(initial.clocks, 1);
  assert(initial.compact && !initial.overflow, 'mobile header and compact reading time');
  assert(await evaluate(cdp, sessionId, "document.querySelector('[data-study-clock]').closest('.reading-session-meta') !== null"), 'mobile clock remains accessible in metadata');
  assert(await evaluate(cdp, sessionId, "document.querySelector('[data-site-header] [data-reading-progress]') !== null"), 'one progress line belongs to the sticky header');
  assert.equal(await evaluate(cdp, sessionId, "document.querySelectorAll('[data-reading-progress]').length"), 1);
  const before = await evaluate(cdp, sessionId, elapsed);
  await waitExpression(cdp, sessionId, elapsed+' !== '+JSON.stringify(before), 'foreground dwell clock ticks');
  await evaluate(cdp, sessionId, pause+'.click()');
  const frozen = await evaluate(cdp, sessionId, elapsed);
  await sleep(1150);
  assert.equal(await evaluate(cdp, sessionId, elapsed), frozen, 'manual pause is stable');
  await evaluate(cdp, sessionId, pause+'.click()');
  await waitExpression(cdp, sessionId, elapsed+' !== '+JSON.stringify(frozen), 'manual resume counts again');

  // Simulate the visibility event in this isolated test target, not in product
  // code, so the pause/resume path does not depend on headless tab activation.
  await evaluate(cdp, sessionId, "Object.defineProperty(document,'hidden',{configurable:true,get:()=>true}); document.dispatchEvent(new Event('visibilitychange'));");
  try {
    const hidden = await evaluate(cdp, sessionId, elapsed);
    await sleep(1150);
    assert.equal(await evaluate(cdp, sessionId, elapsed), hidden, 'hidden document has no elapsed updates');
  } finally {
    await evaluate(cdp, sessionId, "delete document.hidden; document.dispatchEvent(new Event('visibilitychange'));");
  }
  const resumed = await evaluate(cdp, sessionId, elapsed);
  await waitExpression(cdp, sessionId, elapsed+' !== '+JSON.stringify(resumed), 'visible document resumes');
  const englishPath = await evaluate(cdp, sessionId, "document.querySelector('a[data-locale-choice=en]')?.getAttribute('href')");
  assert(englishPath?.startsWith('/en/'), 'native English article route');
  await viewport(cdp, sessionId, { width: 1440, height: 900 });
  await navigate(cdp, sessionId, englishPath);
  await waitExpression(cdp, sessionId, ready, 'English study clock mounted');
  assert.match(await evaluate(cdp, sessionId, "document.querySelector('[data-estimated-reading-minutes]').textContent"), /Estimated reading/);
  assert.equal(await evaluate(cdp, sessionId, "document.querySelector('[data-study-toggle]').textContent.trim()"), 'Pause');
  assert(await evaluate(cdp, sessionId, "document.querySelector('[data-study-sidebar] [data-study-clock]') !== null"), 'desktop clock sits under the TOC heading');
  const pinned = await evaluate(cdp, sessionId, `(async()=>{const clock=document.querySelector('[data-study-clock]');const sidebar=clock.closest('[data-reader-sidebar]');const paint=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const top=scrollY+sidebar.getBoundingClientRect().top;scrollTo({top:top+300,behavior:'instant'});await paint();const a=clock.getBoundingClientRect();scrollBy({top:200,behavior:'instant'});await paint();const b=clock.getBoundingClientRect();return {a:a.top,b:b.top,visible:b.top>=document.querySelector('[data-site-header]').getBoundingClientRect().bottom-1&&b.bottom<=innerHeight};})()`);
  assert(pinned.visible && Math.abs(pinned.a-pinned.b)<=2, 'desktop study time stays visible while reading');
  await viewport(cdp, sessionId, { width: 320, height: 844, mobile: true, touch: true });
  await waitExpression(cdp, sessionId, "document.querySelector('.reading-session-meta [data-study-clock]') !== null", 'resize returns the same study clock to mobile metadata');
  assert.equal(await evaluate(cdp, sessionId, "document.querySelectorAll('[data-study-clock]').length"), 1);
  await navigate(cdp, sessionId, '/');
  assert.equal(await evaluate(cdp, sessionId, "document.querySelectorAll('[data-study-clock],[data-study-clock-compact]').length"), 0);
  console.log('browser-smoke: PASS personal reading session (KO/EN, 320px, pause/resume, simulated hidden, cleanup)');
}
