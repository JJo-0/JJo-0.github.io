import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { evaluate, navigate, viewport, waitExpression } from './browser-smoke-harness.mjs';

const cases = [
  ['/posts/communication-002-network-edge-and-access/', 320, 844, 5],
  ['/en/posts/communication-002-network-edge-and-access/', 1440, 900, 5],
  ['/posts/self-improving-ai-01-overview/', 390, 844, 5],
  ['/en/posts/graph-neural-networks-01-why-graphs/', 1440, 900, 12],
  ['/posts/rl-robot-learning-ch01-introduction/', 390, 844, 25],
  ['/posts/segmentation-from-pixels-to-robot-observations/', 390, 844, 33],
  ['/posts/ai-benchmark-05-contamination-and-reward-hacking/', 1440, 900, 10],
  ['/posts/ai-benchmark-01-overview/', 1440, 1000, 1],
  ['/en/posts/ai-benchmark-09-hle-and-hle-diamond/', 1440, 1000, 4],
  ['/posts/information-theory-001-why-information-is-logarithmic/', 390, 844, 5],
  ['/posts/information-theory-004-chain-rule-and-mutual-information/', 390, 844, 7],
  ['/en/posts/information-theory-004-chain-rule-and-mutual-information/', 1440, 900, 7],
  ['/posts/information-theory-005-conditional-mutual-information-and-kl/', 1440, 900, 5],
  ['/en/posts/information-theory-005-conditional-mutual-information-and-kl/', 390, 844, 5],
  ['/posts/information-theory-009-aep-typical-sets-source-coding/', 1440, 900, 12],
  ['/en/posts/information-theory-009-aep-typical-sets-source-coding/', 390, 844, 12],
  ['/posts/information-theory-010-markov-sources-entropy-rate/', 1440, 900, 15],
  ['/en/posts/information-theory-010-markov-sources-entropy-rate/', 390, 844, 15],
  ['/posts/information-theory-011-hidden-markov-stationary-ergodic-aep/', 1440, 900, 13],
  ['/en/posts/information-theory-011-hidden-markov-stationary-ergodic-aep/', 390, 844, 13],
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
    pdfPages: [...article.querySelectorAll('[data-lecture-panel] [data-original-lecture-pdf][data-original-document="slides"]')].map(n => Number(n.getAttribute('data-original-page'))),
    pdfLectures: [...article.querySelectorAll('[data-lecture-panel] [data-original-lecture-pdf][data-original-document="slides"]')].map(n => Number(n.getAttribute('data-original-lecture'))),
    geometry: { viewport: innerHeight, header: document.querySelector('[data-site-header]')?.getBoundingClientRect().height,
      panels: list.slice(0,5).map(panel => ({height:panel.getBoundingClientRect().height, image:panel.querySelector('img, original-pdf-canvas')?.getBoundingClientRect().height,
        display:getComputedStyle(panel).display, position:getComputedStyle(panel).position, cap:panel.style.getPropertyValue('--lecture-image-cap'),
        eligible:panel.parentElement.hasAttribute('data-lecture-sticky'),
        figureVisibility:getComputedStyle(panel.querySelector('figure')).contentVisibility,
        imageVisibility:getComputedStyle(panel.querySelector('img, original-pdf-canvas')).contentVisibility})) },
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

// Test the first-party integration with a deterministic stand-in for the
// remote iframe API; this is not evidence of YouTube network/audio delivery.
async function auditVideoLecture(cdp, sessionId) {
  const {identifier} = await cdp.send('Page.addScriptToEvaluateOnNewDocument', {source:`
    if (window === window.top) {
      window.__lectureTest = {calls:[],players:[]};
      window.YT = {Player: class {
        constructor(frame, options) {
          this.frame=frame; this.events=options.events; this.time=0;
          this.start=Number(new URL(frame.src).searchParams.get('start'));
          window.__lectureTest.players.push(this);
          queueMicrotask(()=>this.events.onReady({target:this}));
        }
        emit(data) {this.events.onStateChange({target:this,data});}
        mute() {} unMute() {}
        seekTo(t) {this.time=t;}
        playVideo() {this.emit(1);}
        pauseVideo() {window.__lectureTest.calls.push(['pause',this.start]); this.emit(2);}
        getCurrentTime() {return this.time;}
        getDuration() {return new URL(this.frame.src).pathname.endsWith('LYZCbAyssgw') ? 7932 : 4815;}
        loadVideoById(v) {this.time=v.startSeconds;window.__lectureTest.calls.push(['load',this.start,v.startSeconds,v.endSeconds]); this.emit(1);}
        destroy() {}
      }};
    }
  `}, sessionId);
  try {
    for (const [width,height] of [[1440,900],[390,844]]) {
      await viewport(cdp,sessionId,{width,height,mobile:width<600,touch:width<600});
      await navigate(cdp,sessionId,'/');
      await navigate(cdp,sessionId,'/posts/bengio-berlin-safe-by-design-ai/');
      await waitExpression(cdp,sessionId,"document.querySelector('[data-reading-content]')?.dataset.lectureMode==='sticky' && Boolean(document.querySelector('lecture-source-frame [data-segment-controls]:not([hidden])'))",'video lecture reader mounted');
      await waitExpression(cdp,sessionId,"[...document.querySelectorAll('[data-lecture-panel]')].some(p=>getComputedStyle(p).position==='sticky')",'video panel eligible for sticky layout');
      const layout=await evaluate(cdp,sessionId,`({count:document.querySelectorAll('[data-lecture-panel] lecture-source-frame').length,sticky:[...document.querySelectorAll('[data-lecture-panel]')].some(p=>getComputedStyle(p).position==='sticky'),overflow:document.documentElement.scrollWidth>innerWidth+2})`);
      assert.equal(layout.count,23,'all original Bengio scenes belong to lecture sections');
      assert(!layout.overflow,'video reader does not overflow');
      assert(layout.sticky,'desktop/mobile video panels can pin');
      // Short, explicitly documented slide: 1:00:11–1:00:15.
      await evaluate(cdp,sessionId,`(()=>{const f=document.querySelector('lecture-source-frame[data-time="3612"]');f.scrollIntoView({block:'center'});f.querySelector('[data-segment-loop]').click();})()`);
      await waitExpression(cdp,sessionId,"window.__lectureTest.calls.some(c=>c[0]==='load'&&c[1]===3612&&c[2]===3611&&c[3]===3615)",'explicit video loop boundaries');
      await evaluate(cdp,sessionId,"window.__lectureTest.players.findLast(p=>p.start===3612).emit(0)");
      await waitExpression(cdp,sessionId,"window.__lectureTest.calls.filter(c=>c[0]==='load'&&c[1]===3612).length>=2",'repeat restarts the same interval');
      await toggle(cdp,sessionId,'normal');
      assert.equal(await evaluate(cdp,sessionId,"document.querySelector('lecture-source-frame[data-time=\"3612\"] [data-segment-loop]').getAttribute('aria-pressed')"),'true','mode switch retains repeat');
      await evaluate(cdp,sessionId,`(()=>{const f=document.querySelector('lecture-source-frame[data-time="3612"]');f.querySelector('[data-segment-stop]').click();const p=window.__lectureTest.players.findLast(p=>p.start===3612);p.emit(0);})()`);
      assert.equal(await evaluate(cdp,sessionId,"window.__lectureTest.calls.filter(c=>c[0]==='load'&&c[1]===3612).length"),2,'stop prevents further loops');
      await evaluate(cdp,sessionId,`(()=>{const f=document.querySelector('lecture-source-frame[data-time="3612"]');f.querySelector('[data-segment-play]').click();})()`);
      await waitExpression(cdp,sessionId,"window.__lectureTest.calls.filter(c=>c[0]==='load'&&c[1]===3612).length===3",'one-shot segment starts in normal mode');
      await evaluate(cdp,sessionId,"window.__lectureTest.players.findLast(p=>p.start===3612).emit(0)");
      assert.equal(await evaluate(cdp,sessionId,"window.__lectureTest.calls.filter(c=>c[0]==='load'&&c[1]===3612).length"),3,'one-shot does not loop');
      // Switching to another explicitly chosen scene stops the first, even
      // when the first is outside the preview-unload margin.
      await evaluate(cdp,sessionId,`(()=>{const f=document.querySelector('lecture-source-frame[data-time="3612"]');f.querySelector('[data-segment-loop]').click();})()`);
      await waitExpression(cdp,sessionId,"window.__lectureTest.calls.filter(c=>c[0]==='load'&&c[1]===3612).length===4",'start repeat before switching scene');
      await evaluate(cdp,sessionId,`(()=>{const f=document.querySelector('lecture-source-frame[data-time="1240"]');f.scrollIntoView({block:'center'});f.querySelector('[data-segment-play]').click();})()`);
      await waitExpression(cdp,sessionId,"window.__lectureTest.calls.some(c=>c[0]==='load'&&c[1]===1240&&c[2]===1240&&c[3]===1380)",'another scene starts its own interval');
      assert.equal(await evaluate(cdp,sessionId,`document.querySelector('lecture-source-frame[data-time="3612"] [data-segment-loop]').getAttribute('aria-pressed')`),'false','another scene cancels previous repeat');
      await toggle(cdp,sessionId,'sticky');
    }
    // Exercise each formerly omitted composite family with the same API stub.
    for (const [route,width,expected,selector] of [
      ['/posts/lecun-ntu-world-models/',1440,66,'lecun-source-frame'],
      ['/posts/lecun-ntu-world-models/',390,66,'lecun-source-frame'],
      ['/posts/hinton-lectures-2026-paul-christiano/',1440,105,'lecture-source-frame'],
      ['/en/posts/hinton-lectures-2026-paul-christiano/',390,105,'lecture-source-frame'],
    ]) {
      await viewport(cdp,sessionId,{width,height:900,mobile:width<600,touch:width<600});
      await navigate(cdp,sessionId,'/');
      await navigate(cdp,sessionId,route);
      await waitExpression(cdp,sessionId,"document.querySelector('[data-reading-content]')?.dataset.lectureMode==='sticky'",'composite lecture registered');
      const inventory=()=>({total:document.querySelectorAll('[data-reading-content] '+selector).length,panels:document.querySelectorAll('[data-lecture-panel] '+selector).length,ids:[...document.querySelectorAll('[data-reading-content] figure[id]')].map(f=>f.id),overflow:document.documentElement.scrollWidth>innerWidth+2});
      const expression='('+inventory.toString().replaceAll('selector',JSON.stringify(selector))+')()';
      const before=await evaluate(cdp,sessionId,expression);
      assert.equal(before.total,expected,route+': all authored recordings rendered');
      assert.equal(before.panels,expected,route+': all recording scenes registered separately');
      assert(!before.overflow,route+': no overflow');
      if(route.includes('lecun-ntu')) {
        await evaluate(cdp,sessionId,`(()=>{const f=document.querySelector('#lecun-slide-2 lecun-source-frame');f.scrollIntoView({block:'center',behavior:'instant'});f.querySelector('[data-segment-play]').click();})()`);
        await waitExpression(cdp,sessionId,"window.__lectureTest.calls.some(c=>c[0]==='load'&&c[1]===920&&c[2]===796&&c[3]===928)",'LeCun scene 2 uses explanation start, not representative time');
        await evaluate(cdp,sessionId,"document.querySelector('#lecun-slide-2 [data-segment-stop]').click()");
      }
      assert(await evaluate(cdp,sessionId,"document.querySelectorAll('lecture-source-frame iframe,lecun-source-frame iframe').length <= 3"),'bounded simultaneous iframe count');
      await toggle(cdp,sessionId,'normal');
      assert.deepEqual(await evaluate(cdp,sessionId,expression),before,'normal mode preserves all original video scenes and anchors');
      await toggle(cdp,sessionId,'sticky');
    }
  } finally {
    await cdp.send('Page.removeScriptToEvaluateOnNewDocument',{identifier},sessionId);
  }
}

// Verify the address and geometry of cross-origin viewers. A loaded iframe alone
// cannot establish that the external PDF or video rendered.
async function auditOntologyLecture(cdp, sessionId) {
  const source = 'https://web.stanford.edu/class/cs520/What_Is_A_Knowledge_Graph.pdf';
  const posts = new URL('../site/content/posts/', import.meta.url);
  const publishedOrders = readdirSync(posts).flatMap(name => {
    const match = /^ontology-(\d{3})-.+\.mdx$/.exec(name);
    if (!match) return [];
    const frontmatter = readFileSync(new URL(name, posts), 'utf8').split('---', 3)[1];
    return /^draft: false$/m.test(frontmatter) ? [Number(match[1])] : [];
  }).sort((a, b) => a - b);
  for (const [route,width,height,expectedPages,episode] of [
    ['/posts/ontology-001-what-is-ontology/',1440,900,[9,10,12,15,26,33,34,35,41,42,43,49,52,58,63],1],
    ['/en/posts/ontology-001-what-is-ontology/',390,844,[9,10,12,15,26,33,34,35,41,42,43,49,52,58,63],1],
    ['/posts/ontology-002-classes-and-individuals/',1440,900,[11,12,13,14],2],
    ['/en/posts/ontology-002-classes-and-individuals/',390,844,[11,12,13,14],2],
    ['/posts/ontology-003-properties-and-relations/',1440,900,[9,10,13,15,33],3],
    ['/en/posts/ontology-003-properties-and-relations/',390,844,[9,10,13,15,33],3],
  ]) {
    await viewport(cdp,sessionId,{width,height,mobile:width<600,touch:width<600});
    await navigate(cdp,sessionId,route);
    await waitExpression(cdp,sessionId,"document.querySelector('[data-reading-content]')?.dataset.lectureMode==='sticky'",'ontology lecture mode');
    await waitExpression(cdp,sessionId,"[...document.querySelectorAll('[data-lecture-panel]')].some(p=>getComputedStyle(p).position==='sticky')",'ontology sticky panel');
    const snapshot = () => ({
      panels:document.querySelectorAll('[data-reading-content] [data-lecture-panel]').length,
      pages:[...document.querySelectorAll('[data-lecture-panel] [data-original-document="stanford-kg-2021"]')].map(n=>Number(n.dataset.originalPage)),
      sources:[...document.querySelectorAll('[data-lecture-panel] [data-original-document="stanford-kg-2021"] a[data-original-page-link]')].map(n=>n.getAttribute('href')),
      pdfFrames:[...document.querySelectorAll('[data-lecture-panel] [data-original-document="stanford-kg-2021"] [data-ontology-slide-frame]')].map(viewer=>{
        const frame = viewer.querySelector('iframe') ?? viewer.querySelector('template')?.content.querySelector('iframe');
        return {
          src:frame?.getAttribute('src'), lazy:frame?.loading === 'lazy',
          visible:viewer.getBoundingClientRect().width>0 && viewer.getBoundingClientRect().height>0,
        };
      }),
      video:document.querySelector('[data-lecture-panel] lecture-source-frame')?.dataset.video,
      videoFrame:document.querySelector('[data-lecture-panel] lecture-source-frame details[data-original-media="youtube"]')?.dataset.originalMediaSrc,
      videoLink:document.querySelector('[data-lecture-panel] lecture-source-frame [data-youtube-direct]')?.getAttribute('href'),
      map:[...document.querySelectorAll('[data-ontology-map] [data-ontology-episode]')].map(n=>Number(n.dataset.ontologyEpisode)),
      active:Number(document.querySelector('[data-ontology-map] [data-ontology-episode][aria-current="page"]')?.dataset.ontologyEpisode),
      overflow:document.documentElement.scrollWidth>innerWidth+2,
      sticky:[...document.querySelectorAll('[data-lecture-panel]')].filter(n=>getComputedStyle(n).position==='sticky').length,
    });
    const read=async()=>evaluate(cdp,sessionId,'('+snapshot.toString()+')()');
    const initial=await read();
    assert.equal(initial.panels,expectedPages.length+1,route+': original PDF pages and one source video');
    assert.deepEqual(initial.pages,expectedPages,route+': exact PDF order');
    assert.deepEqual(initial.sources,expectedPages.map(page=>source+'#page='+page),route+': page-specific fallback links');
    const archived = expectedPages.filter(page => [15, 26, 34, 35, 41, 43, 49, 52, 58, 63].includes(page));
    assert.deepEqual(initial.pdfFrames, archived.map(page => ({
      src:source+'#page='+page+'&toolbar=0&navpanes=0&view=Fit', lazy:true, visible:true,
    })), route+': source-only slides should have an inline, lazy viewer');
    assert.equal(initial.video,'FRcF6sh8sI0');
    assert.equal(initial.videoFrame,'https://www.youtube-nocookie.com/embed/FRcF6sh8sI0?start=0&playsinline=1');
    assert.ok(initial.videoLink.startsWith('https://www.youtube.com/watch?v=FRcF6sh8sI0'));
    assert.deepEqual(initial.map,publishedOrders,route+': roadmap includes every published ontology chapter in order');
    assert.equal(initial.active,episode);
    assert(!initial.overflow && initial.sticky>0,route+': usable lecture layout');
    if (episode === 1) {
      const slide = '[data-original-document="stanford-kg-2021"][data-original-page="10"]';
      assert.equal(await evaluate(cdp,sessionId,`document.querySelector('${slide} [data-revised-ontology-slide]')?.dataset.revisedOntologySlide`),'foundations:4');
      for (const page of archived) {
        const archive = `[data-original-document="stanford-kg-2021"][data-original-page="${page}"] [data-ontology-slide-frame]`;
        await evaluate(cdp, sessionId, `document.querySelector('${archive}').scrollIntoView({block:'center',behavior:'instant'})`);
        await waitExpression(cdp, sessionId, `Boolean(document.querySelector('${archive} iframe'))`, 'original slide appears on scroll');
      }
    }
    await toggle(cdp,sessionId,'normal');
    const normal=await read();
    assert.deepEqual(normal,{...initial,sticky:0},route+': reader modes preserve sources and content');
    await toggle(cdp,sessionId,'sticky');
  }
  for (const [prefix, width] of [['/posts/', 390], ['/en/posts/', 1440]]) {
    await viewport(cdp, sessionId, { width, height: 900, mobile: width < 600, touch: width < 600 });
    await navigate(cdp, sessionId, prefix + 'ontology-021-scope-and-competency-questions/');
    const selector = '[data-lecture-panel] > [data-revised-ontology-slide]';
    const expectedSlides = ['design:4', 'design:25', 'design:33', 'design:35'];
    await waitExpression(cdp, sessionId,
      `(() => {
        const slides = [...document.querySelectorAll('${selector}')];
        return slides.length === ${expectedSlides.length} && slides.every(n => getComputedStyle(n.parentElement).position === 'sticky');
      })()`,
      'revised ontology slides participate in the lecture reader');
    const slides = await evaluate(cdp, sessionId, `[...document.querySelectorAll('${selector}')].map(n => n.dataset.revisedOntologySlide)`);
    assert.deepEqual(slides, expectedSlides);
    await toggle(cdp, sessionId, 'normal');
    assert.equal(await evaluate(cdp, sessionId,
      `[...document.querySelectorAll('${selector}')].some(n => getComputedStyle(n.parentElement).position === 'sticky')`), false);
    await toggle(cdp, sessionId, 'sticky');
  }
  console.log('ontology-lecture-browser: PASS (KO/EN revised previews, on-demand media, responsive layout and reading modes)');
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
    if (route.includes('information-theory-004-') || route.includes('information-theory-005-') || route.includes('information-theory-009-') || route.includes('information-theory-010-') || route.includes('information-theory-011-')) {
      const expected = route.includes('-004-') ? [1,2,3,4,5,6,7]
        : route.includes('-009-') ? [1,2,3,4,5,6,1,2,3,4,5,6]
        : route.includes('-010-') ? [1,2,3,4,5,6,7,1,2,3,4,5,6,7,8]
        : route.includes('-011-') ? [1,2,3,4,5,6,1,2,3,4,5,6,7]
        : [1,2,3,4,5];
      if (route.includes('-011-')) {
        assert.deepEqual(initial.pdfLectures,
          [16,16,16,16,16,16,17,17,17,17,17,17,17],
          route+': all 13 official source slide pages retain UF lecture identity');
      }
      if (route.includes('-010-')) {
        assert.deepEqual(initial.pdfLectures, [14,14,14,14,14,14,14,15,15,15,15,15,15,15,15],
          route+': all 15 official UF source slide pages must retain exact lecture identity');
      }
      if (route.includes('-009-')) {
        assert.deepEqual(initial.pdfLectures, [12,12,12,12,12,12,13,13,13,13,13,13],
          route+': all source slides must retain their exact lecture identity');
      }
      assert.deepEqual(initial.pdfPages,expected,route+': every source PDF page forms a primary lecture panel');
      assert(initial.geometry.panels.every(panel=>panel.image>0),route+': PDF canvases have real measurable geometry');
      assert.equal(await evaluate(cdp,sessionId,"document.querySelector('[data-lecture-reader-controls]').hidden"),false,route+': lecture-mode controls shown');
    }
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
  await auditOntologyLecture(cdp,sessionId);
  await auditVideoLecture(cdp,sessionId);
  await navigate(cdp,sessionId,'/posts/2026-09-13-rentosertib-phase3-news/');
  assert.equal(await evaluate(cdp,sessionId,"document.querySelectorAll('[data-lecture-panel],[data-lecture-reader-controls]').length"),0,'NEWS remains a normal article');
  await navigate(cdp,sessionId,'/');
  assert.equal(await evaluate(cdp,sessionId,"document.querySelectorAll('[data-lecture-panel],[data-lecture-reader-controls]').length"),0,'home has no lecture surface');
  console.log('browser-smoke: PASS lecture reader '+JSON.stringify(summaries));
}
