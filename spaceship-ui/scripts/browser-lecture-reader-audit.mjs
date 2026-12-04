import assert from 'node:assert/strict';
import { evaluate, navigate, viewport, waitExpression } from './browser-smoke-harness.mjs';

const cases = [
  ['/posts/communication-002-network-edge-and-access/', 320, 844, 5],
  ['/en/posts/communication-002-network-edge-and-access/', 1440, 900, 5],
  ['/posts/self-improving-ai-01-overview/', 390, 844, 5],
  ['/en/posts/graph-neural-networks-01-why-graphs/', 1440, 900, 12],
  ['/posts/rl-robot-learning-ch01-introduction/', 390, 844, 25],
  ['/posts/segmentation-from-pixels-to-robot-observations/', 390, 844, 33],
  ['/posts/ai-benchmark-05-contamination-and-reward-hacking/', 1440, 900, 10],
];

function snapshot() {
  const article = document.querySelector('[data-reading-content]');
  const list = [...article.querySelectorAll('[data-lecture-section] > [data-lecture-panel]')];
  return {
    text: article.textContent,
    headings: [...article.querySelectorAll('h2,h3,h4')].map(h => [h.id,h.textContent]),
    images: [...article.querySelectorAll('img')].map(i => [i.getAttribute('src'),i.getAttribute('alt'),i.getAttribute('srcset')]),
    links: [...article.querySelectorAll('a')].map(a => [a.getAttribute('href'),a.textContent]),
    count: list.length,
    supplementaryPinned: list.some(panel => panel.querySelector('[data-supplementary-figure]')),
    math: article.querySelectorAll('math').length,
    overflow: document.documentElement.scrollWidth > innerWidth + 2,
    sticky: list.filter(panel => getComputedStyle(panel).position === 'sticky').length,
    geometry: { viewport: innerHeight, header: document.querySelector('[data-site-header]')?.getBoundingClientRect().height,
      panels: list.slice(0,5).map(panel => ({height:panel.getBoundingClientRect().height, image:panel.querySelector('img')?.getBoundingClientRect().height,
        display:getComputedStyle(panel).display, position:getComputedStyle(panel).position, cap:panel.style.getPropertyValue('--lecture-image-cap'),
        eligible:panel.parentElement.hasAttribute('data-lecture-sticky'),
        figureVisibility:getComputedStyle(panel.querySelector('figure')).contentVisibility,
        imageVisibility:getComputedStyle(panel.querySelector('img')).contentVisibility})) },
  };
}

async function toggle(cdp, sessionId, mode) {
  await evaluate(cdp, sessionId, "Array.from(document.querySelectorAll('[data-reading-settings-open]')).find(e=>e.getBoundingClientRect().width>0).click()");
  await waitExpression(cdp, sessionId, "document.querySelector('[data-reading-preferences]').matches(':popover-open')", 'settings visible');
  await evaluate(cdp, sessionId, "document.querySelector('[data-lecture-reader-toggle]').click()");
  await waitExpression(cdp, sessionId, "document.querySelector('[data-reading-content]').dataset.lectureMode===" + JSON.stringify(mode), 'lecture mode ' + mode);
  await evaluate(cdp, sessionId, "document.querySelector('[data-reading-settings-close]').click()");
  await waitExpression(cdp, sessionId, "!document.querySelector('[data-reading-preferences]').matches(':popover-open')", 'settings closed');
}

async function exerciseSticky() {
  const sections = [...document.querySelectorAll('[data-lecture-section]')];
  const section = sections.find(e => {
    const panel = e.querySelector('[data-lecture-panel]');
    return panel && e.offsetHeight-panel.offsetHeight>230 && getComputedStyle(panel).position==='sticky';
  });
  if (!section) return null;
  const panel = section.querySelector('[data-lecture-panel]');
  const top = parseFloat(getComputedStyle(panel).top);
  const origin = scrollY + section.getBoundingClientRect().top - top;
  const paint = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  scrollTo({top:origin+25,behavior:'instant'}); await paint();
  const a = panel.getBoundingClientRect();
  scrollTo({top:origin+120,behavior:'instant'}); await paint();
  const b = panel.getBoundingClientRect();
  const image = panel.querySelector('img');
  await image.decode();
  const heading = panel.querySelector('h2[id],h3[id],h4[id]');
  const anchor = heading?.querySelector('a[href^="#"]');
  let hashReturn = false;
  if (anchor) {
    anchor.click();
    await paint();
    hashReturn = Math.abs(section.getBoundingClientRect().top-top)<=3 && decodeURIComponent(location.hash.slice(1))===heading.id;
  }
  const next = sections[sections.indexOf(section)+1];
  let released = false;
  if (next) {
    scrollTo({top:scrollY+next.getBoundingClientRect().top-top+20,behavior:'instant'});
    await paint();
    released = panel.getBoundingClientRect().bottom<=next.querySelector('[data-lecture-panel]').getBoundingClientRect().top+3;
  }
  return {first:a.top,second:b.top,top,available:innerHeight-b.bottom,decoded:image.naturalWidth>0,caption:!!panel.querySelector('figcaption'),hashReturn,hasAnchor:!!anchor,released,hasNext:!!next,documentScroll:scrollY};
}
async function sampleScroll() {
  const article = document.querySelector('[data-reading-content]');
  const start = Math.max(0, scrollY + article.getBoundingClientRect().top);
  const max = Math.min(1500, article.offsetHeight / 2);
  const paint = () => new Promise(resolve => requestAnimationFrame(resolve));
  for (let i=0; i<=12; i++) {
    scrollTo({top:start+max*i/12,behavior:'instant'});
    await paint();
  }
}

export async function auditLectureReader(cdp, sessionId) {
  const summaries = [];
  await cdp.send('Performance.enable', {}, sessionId);
  const metric = (value,name)=>value.metrics.find(item=>item.name===name)?.value??0;
  const measure = async () => {
    const before=await cdp.send('Performance.getMetrics',{},sessionId);
    await evaluate(cdp,sessionId,'('+sampleScroll.toString()+')()');
    const after=await cdp.send('Performance.getMetrics',{},sessionId);
    return {scriptMs:1000*(metric(after,'ScriptDuration')-metric(before,'ScriptDuration')),layoutMs:1000*(metric(after,'LayoutDuration')-metric(before,'LayoutDuration'))};
  };
  for (const [route,width,height,min] of cases) {
    await viewport(cdp, sessionId, {width,height,mobile:width<600,touch:width<600});
    await navigate(cdp, sessionId, route);
    await waitExpression(cdp, sessionId, "document.querySelector('[data-reading-content]')?.dataset.lectureMode==='sticky'", 'lecture defaults to sticky');
    await evaluate(cdp, sessionId, '(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r))));})()');
    const initial = await evaluate(cdp, sessionId, '('+snapshot.toString()+')()');
    assert(initial.count >= min, route + ': primary sections retained');
    assert(initial.sticky > 0, route + ': useful sticky panels ' + JSON.stringify(initial.geometry));
    assert(!initial.overflow && !initial.supplementaryPinned, route + ': source-only and reflow');
    assert(initial.geometry.panels.every(panel=>panel.figureVisibility==='visible' && panel.imageVisibility==='visible'), route+': primary slide measurements use real layout, not offscreen placeholders');
    let scroll, stickyTiming, normalTiming;
    if (route.includes('communication-002')) {
      scroll = await evaluate(cdp, sessionId, '('+exerciseSticky.toString()+')()');
      assert(scroll, route + ': sample section is long enough to pin');
      assert(Math.abs(scroll.first-scroll.top)<=2 && Math.abs(scroll.second-scroll.top)<=2, 'panel pins while document explanation scrolls');
      assert(scroll.available>=158 && scroll.decoded && scroll.caption && scroll.documentScroll>0, 'visible image, attribution and explanation space');
      if (scroll.hasAnchor) assert(scroll.hashReturn,'pinned section hash returns to its document start');
      if (scroll.hasNext) assert(scroll.released,'previous panel releases at section boundary');
      stickyTiming = await measure();
    }
    await toggle(cdp, sessionId, 'normal');
    const normal = await evaluate(cdp, sessionId, '('+snapshot.toString()+')()');
    for (const key of ['text','headings','images','links','count','math']) assert.deepEqual(normal[key],initial[key], route + ': normal/lecture content invariant ' + key);
    assert.equal(normal.sticky,0);
    assert(!normal.overflow);
    if (route.includes('communication-002')) normalTiming=await measure();
    await toggle(cdp, sessionId, 'sticky');
    if(route.includes('communication-002')){
      await viewport(cdp,sessionId,{width,height:450,mobile:width<600,touch:width<600});
      await waitExpression(cdp,sessionId,"[...document.querySelectorAll('[data-lecture-panel]')].every(e=>getComputedStyle(e).position!=='sticky')",'short viewport fallback');
      await viewport(cdp,sessionId,{width,height,mobile:width<600,touch:width<600});
      await waitExpression(cdp,sessionId,"[...document.querySelectorAll('[data-lecture-panel]')].some(e=>getComputedStyle(e).position==='sticky')",'return to adequate viewport');
    }
    summaries.push({route,width,sections:initial.count,sticky:initial.sticky,geometry:initial.geometry,scroll,stickyTiming,normalTiming});
  }
  await navigate(cdp,sessionId,'/posts/2026-09-13-rentosertib-phase3-news/');
  assert.equal(await evaluate(cdp,sessionId,"document.querySelectorAll('[data-lecture-panel],[data-lecture-reader-controls]').length"),0,'NEWS remains a normal article');
  await navigate(cdp,sessionId,'/');
  assert.equal(await evaluate(cdp,sessionId,"document.querySelectorAll('[data-lecture-panel],[data-lecture-reader-controls]').length"),0,'home has no lecture surface');
  console.log('browser-smoke: PASS lecture reader '+JSON.stringify(summaries));
}
