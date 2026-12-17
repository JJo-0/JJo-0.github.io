import assert from 'node:assert/strict';
import { attach, BASE, evaluate, fetchPublic, navigate, viewport, waitExpression } from './browser-smoke-harness.mjs';

const slug = 'self-improving-ai-26-when-the-score-and-the-goal-diverge';
const routes = [[390, '/posts/' + slug + '/'], [1440, '/en/posts/' + slug + '/']];

// KO and EN render the same slide URLs, and the 390px and 1440px layouts can
// select the same 640w derivative. A slide decoded by the previous route can
// stay in Blink's in-process memory cache (not covered by
// Network.setCacheDisabled); a lazy image whose resource is already in that
// cache loads immediately, regardless of distance. Whether it survives the
// navigation depends on GC timing, which made the cold-entry check flaky.
// Every route gets its own browser context, which never shares a renderer
// process or memory cache with an earlier phase or route.
async function withColdTarget(cdp, run) {
  const { browserContextId } = await cdp.send('Target.createBrowserContext', { disposeOnDetach: true });
  let target = null;
  try {
    target = await attach(cdp, { browserContextId });
    return await run(target.sessionId);
  } finally {
    if (target) await cdp.send('Target.closeTarget', { targetId: target.targetId }).catch(() => {});
    await cdp.send('Target.disposeBrowserContext', { browserContextId }).catch(() => {});
  }
}

// A distant lazy slide that downloads on entry is a deterministic regression
// (eager loading, wrong srcset, layout collapse) and reproduces on every load.
// Scheduled live runs have still hit it about once a day on hosted runners
// while 36 local live repetitions (including CPU/network throttling and the CI
// phase order) never did. Re-measure a single hit in a brand-new browser
// context and fail only if it reproduces; the first measurement is always
// printed so the cause stays visible.
export const COLD_ENTRY_ATTEMPTS = 2;

export async function auditLectureImages(cdp) {
  const manifestResponse = await fetchPublic(new URL('/assets/lecture-previews/manifest.json', BASE));
  assert(manifestResponse.ok, 'Lecture preview build manifest must be published');
  const manifest = await manifestResponse.json();
  const sources = new Map(manifest.images.map(row => [row.src, row]));
  const samples = [];
  for (const [width, route] of routes) {
    const misses = [];
    for (let attempt = 1; attempt <= COLD_ENTRY_ATTEMPTS; attempt += 1) {
      const miss = await withColdTarget(cdp, async session => {
        try {
          await cdp.send('Network.setCacheDisabled', { cacheDisabled: true }, session);
          return await auditRoute(cdp, session, { width, route, manifest, sources, samples });
        } finally {
          await cdp.send('Network.setCacheDisabled', { cacheDisabled: false }, session).catch(() => {});
        }
      });
      if (!miss) break;
      misses.push(miss);
      console.warn('lecture-image-browser: distant slide fetched on entry, re-measuring in a fresh context ' + JSON.stringify(miss));
    }
    assert(misses.length < COLD_ENTRY_ATTEMPTS, 'Distant slide must not download on entry (' + route + ') ' + JSON.stringify(misses));
  }
  console.log('lecture-image-browser: PASS ' + JSON.stringify({ summary: manifest.summary, samples }));
}

async function auditRoute(cdp, sessionId, { width, route, manifest, sources, samples }) {
  await viewport(cdp, sessionId, { width, height: 844, mobile: width === 390, touch: width === 390, reduced: false });
  await navigate(cdp, sessionId, route);
  const expected = manifest.pages.find(row => row.route === route);
  assert(expected && expected.images.length > 0, 'Lecture inventory exists for ' + route);
  const inventory = await evaluate(cdp, sessionId, "Array.from(document.querySelectorAll('article img')).filter(i=>i.getAttribute('src')?.includes('/self-improving-ai-26-')).map(i=>({src:i.getAttribute('src'),preview:i.dataset.lecturePreview,loading:i.loading,srcset:i.srcset,rect:i.getBoundingClientRect().top+scrollY,originalLink:!!i.closest('figure')?.querySelector('a[data-lecture-original]')}))");
  assert.deepEqual(inventory.map(row => row.src), expected.images.map(row => row.src), 'All source images remain in the exact rendered order');
  assert(inventory.every(row => row.loading === 'lazy' && row.originalLink), 'Lazy loading and full-size links are retained');
  const candidates = inventory.filter(row => row.preview === 'true');
  assert(candidates.length > 0, 'At least one optimized image is available');
  const first = candidates[0], last = candidates.at(-1);
  const cold = await evaluate(cdp, sessionId, "performance.getEntriesByType('resource').map(r=>({name:r.name,start:Math.round(r.startTime),initiator:r.initiatorType}))");
  if (last !== first && last.rect > 5000) {
    const lastInfo = sources.get(last.src);
    const lastUrls = [last.src, ...lastInfo.candidates.map(c => c.url)].map(url => new URL(url, BASE).href);
    const hits = cold.filter(entry => lastUrls.includes(entry.name));
    if (hits.length) {
      const state = await evaluate(cdp, sessionId, "({scrollY:Math.round(scrollY),height:document.documentElement.scrollHeight,innerHeight,effectiveType:navigator.connection?.effectiveType??null,lectureMode:document.querySelector('[data-reading-content]')?.dataset.lectureMode??null})");
      return { route, width, lastTop: Math.round(last.rect), hits, ...state };
    }
  }
  for (const selected of new Set([first, last])) {
    const selector = 'article img[src=' + JSON.stringify(selected.src) + ']';
    await evaluate(cdp, sessionId, "document.querySelector(" + JSON.stringify(selector) + ").scrollIntoView({block:'center',behavior:'instant'})");
    await waitExpression(cdp, sessionId, "(()=>{const i=document.querySelector(" + JSON.stringify(selector) + ");return i.complete&&i.naturalWidth>0})()", 'Lecture slide decoded');
    const image = await evaluate(cdp, sessionId, "(()=>{const i=document.querySelector(" + JSON.stringify(selector) + ");const r=performance.getEntriesByName(i.currentSrc).at(-1);return {currentSrc:i.currentSrc,naturalWidth:i.naturalWidth,transferBytes:r?.transferSize??null,decodedBytes:r?.decodedBodySize??null,originalLink:i.closest('figure').querySelector('a[data-lecture-original]').getAttribute('href')}})()");
    assert.equal(image.originalLink, selected.src);
    const source = sources.get(selected.src);
    const variants = source.candidates.map(c => new URL(c.url, BASE).href);
    assert([new URL(selected.src, BASE).href, ...variants].includes(image.currentSrc), 'Browser uses a verified source or derivative');
    if (width === 390 && source.candidates.some(c => c.width >= 390)) {
      assert(variants.includes(image.currentSrc), 'Mobile must select a smaller responsive preview');
      const loaded = await evaluate(cdp, sessionId, "performance.getEntriesByType('resource').map(r=>r.name)");
      assert(!loaded.includes(new URL(selected.src, BASE).href), 'No redundant original download for the selected slide');
    }
    samples.push({ width, route, source: selected.src, originalBytes: source.originalBytes, ...image });
  }
  return null;
}
