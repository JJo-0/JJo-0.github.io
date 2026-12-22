import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { BASE, evaluate, navigate, viewport, waitExpression } from './browser-smoke-harness.mjs';

const episodes = [
  {
    slug: 'communication-001-internet-and-protocols', order: 1,
    slideNumbers: [1, 2, 3, 4, 5, 6, 7, 8], screenshots: [1, 3, 6, 8], equations: 5,
  },
  {
    slug: 'communication-002-network-edge-and-access', order: 2,
    slideNumbers: [9, 10, 11, 12, 13], screenshots: [9, 10, 12, 13], equations: 6,
  },
  {
    slug: 'communication-003-cable-fdm-and-dsl', order: 3,
    slideNumbers: [14, 15, 16], screenshots: [14, 15, 16], equations: 9,
  },
  {
    slug: 'communication-004-access-networks', order: 4,
    slideNumbers: [17, 18, 19, 20], screenshots: [17, 18, 19, 20], equations: 7,
  },
  {
    slug: 'communication-005-packet-transmission-delay', order: 5,
    slideNumbers: [21], screenshots: [21], equations: 12,
  },
  {
    slug: 'communication-006-physical-media-and-packet-switching', order: 6,
    slideNumbers: [22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32], screenshots: [22, 24, 27, 30, 32], equations: 21,
  },
  {
    slug: 'communication-007-circuit-switching-and-internet-structure', order: 7,
    slideNumbers: [33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45], screenshots: [33, 34, 35, 39, 42, 45], equations: 28,
  },
  {
    slug: 'communication-008-network-performance', order: 8,
    slideNumbers: [46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58], screenshots: [46, 48, 49, 52, 54, 55, 58], equations: 36,
  },
  {
    slug: 'communication-009-network-security', order: 9,
    slideNumbers: [59, 60, 61, 62, 63, 64, 65], screenshots: [59, 60, 62, 63, 64, 65], equations: 20,
  },
  {
    slug: 'communication-010-protocol-layering-and-encapsulation', order: 10,
    slideNumbers: [66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77], screenshots: [66, 69, 71, 74, 76, 77], equations: 5,
  },
  {
    slug: 'communication-011-internet-history-and-observation', order: 11,
    slideNumbers: [78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89], screenshots: [78, 80, 84, 86, 88, 89], equations: 1,
  },
];
const stageNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const original = 'https://gaia.cs.umass.edu/kurose_ross/ppt-9e/Chapter_1_v9.0.pptx';

function articlePath(href) {
  const url = new URL(href, BASE);
  assert.equal(url.origin, new URL(BASE).origin, href);
  assert.equal(url.search + url.hash, '', href);
  return url.pathname.replace(/\/$/, '');
}

export async function auditCommunication(cdp, sessionId) {
  for (const episode of episodes) await auditEpisode(cdp, sessionId, episode);
}

async function auditEpisode(cdp, sessionId, { slug, order, slideNumbers, screenshots, equations }) {
  const artifact = 'communication' + String(order).padStart(3, '0');
  const output = process.env.JJO_READER_ARTIFACTS || path.join(os.tmpdir(), 'jjo-reader-layout');
  const report = path.join(output, `${artifact}-result.json`);
  const results = [];
  fs.mkdirSync(output, { recursive: true });
  const read = expression => evaluate(cdp, sessionId, expression);
  async function screenshot(name) {
    const { data } = await cdp.send('Page.captureScreenshot', {
      format: 'png', captureBeyondViewport: false,
    }, sessionId);
    fs.writeFileSync(path.join(output, `${artifact}-${name}.png`), Buffer.from(data, 'base64'));
  }

  try {
    for (const width of [390, 1440]) {
      const mobile = width === 390;
      await viewport(cdp, sessionId, { width, height: 1000, mobile, touch: mobile, reduced: true });
      for (const language of ['ko', 'en']) {
        const prefix = language === 'en' ? '/en' : '';
        const route = `${prefix}/posts/${slug}/`;
        const pairedRoute = `${language === 'ko' ? '/en' : ''}/posts/${slug}/`;
        await navigate(cdp, sessionId, route);
        await waitExpression(cdp, sessionId, `document.querySelectorAll('[data-communication-slide] img').length === ${slideNumbers.length}`, route);
        const page = await read(`(() => {
          const stages = [...document.querySelectorAll('[data-communication-map] [data-communication-stage]')];
          return {
            lang: document.documentElement.lang,
            stages: stages.map(el => Number(el.dataset.communicationStage)),
            currentStage: stages.find(el => el.open)?.dataset.communicationStage,
            informationLinks: stages[1].querySelectorAll('[data-information-path] a[href*="/posts/information-theory-"]').length,
            mapLinks: stages.flatMap(el => [...el.querySelectorAll('a[href]:not([data-information-path] a)')].map(a => a.href)),
            previous: document.querySelector('[data-series-reading-navigation="communication"] [rel="prev"]')?.href ?? null,
            next: document.querySelector('[data-series-reading-navigation="communication"] [rel="next"]')?.href ?? null,
            pairedRoute: document.querySelector('a.language-header-switch')?.pathname,
            math: document.querySelectorAll('article .katex-display').length,
            mathErrors: document.querySelectorAll('.katex-error').length,
            overflow: document.documentElement.scrollWidth - innerWidth,
            slides: [...document.querySelectorAll('[data-communication-slide]')].map(figure => {
              const img = figure.querySelector('img');
              return {
                number: Number(figure.dataset.communicationSlide), src: img.getAttribute('src'),
                alt: img.alt, loading: img.loading,
                links: [...figure.querySelectorAll('figcaption a')].map(a => a.getAttribute('href')),
              };
            }),
          };
        })()`);
        if (order === 3) {
          const termLinks = await read(`[...document.querySelectorAll('article a[href]')].map(a => decodeURIComponent(a.href))`);
          for (const term of ['Bandwidth_(computing)', 'Bandwidth_(signal_processing)', 'Spectral_efficiency']) {
            assert(termLinks.includes('https://en.wikipedia.org/wiki/' + term), `${route} linked concept ${term}`);
          }
          assert(termLinks.some(href => href.includes('rfc5136.html')), `${route} capacity reference`);
        }
        const sample = { route, language, width, page, decoded: [] };
        results.push(sample);
        assert.equal(page.lang, language, route);
        assert.deepEqual(page.stages, stageNumbers, route);
        assert.equal(page.currentStage, '1', route);
        assert.equal(page.pairedRoute, pairedRoute, route);
        assert.equal(page.math, equations, route);
        assert.equal(page.mathErrors, 0, route);
        assert(page.overflow <= 2, `${route} ${width}px: page overflow ${page.overflow}`);
        assert.deepEqual(page.slides.map(slide => slide.number), slideNumbers, route);
        await screenshot(`${language}-${width}-top`);

        for (const slide of page.slides) {
          const src = `/assets/posts/${slug}/slide-${String(slide.number).padStart(2, '0')}.webp`;
          assert.equal(slide.src, src, route);
          assert(slide.links.includes(src), `${route} slide ${slide.number} has a full-size link`);
          assert(slide.links.includes(original), `${route} slide ${slide.number} links the original PowerPoint`);
          if (order >= 4) {
            assert(slide.links.includes(`https://www.sfu.ca/~ljilja/ENSC427/News/Kurose_Ross/Chapter_1_v9.0.pdf#page=${slide.number}`), `${route} slide ${slide.number} links the exact PDF page`);
          }
          assert(slide.alt.trim(), `${route} slide ${slide.number} has alt text`);
          assert.equal(slide.loading, slide.number === slideNumbers[0] ? 'eager' : 'lazy', src);
          const selector = `[data-communication-slide="${slide.number}"] img`;
          const img = `document.querySelector(${JSON.stringify(selector)})`;
          await read(`${img}.scrollIntoView({block:'center', behavior:'instant'})`);
          await waitExpression(cdp, sessionId, `${img}.complete && ${img}.naturalWidth > 0`, src);
          const geometry = await read(`(() => {
            const i = ${img};
            const r = i.getBoundingClientRect();
            return { width: i.naturalWidth, height: i.naturalHeight,
              left: r.left, right: r.right, aspect: r.width / r.height,
              overflow: document.documentElement.scrollWidth - innerWidth };
          })()`);
          assert.equal(geometry.width, 1920, src);
          assert.equal(geometry.height, 1080, src);
          assert(Math.abs(geometry.aspect - 16 / 9) < 0.01, src);
          assert(geometry.left >= -2 && geometry.right <= width + 2 && geometry.overflow <= 2, src);
          sample.decoded.push({ number: slide.number, ...geometry });
          if (screenshots.includes(slide.number)) await screenshot(`${language}-${width}-slide-${slide.number}`);
        }

        for (const [name, selector] of [['math', 'article .katex-display'], ['table', 'article table']]) {
          await read(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'center', behavior:'instant'})`);
          await screenshot(`${language}-${width}-${name}`);
        }

        await navigate(cdp, sessionId, `${prefix}/posts/`);
        const memberLinks = await read(`[...document.querySelectorAll('[data-series-group="communication"] ul[role="list"] > li > a[data-post-transition-slug]')].map(a => a.href)`);
        const members = memberLinks.map(articlePath);
        sample.writingMembers = members;
        const current = articlePath(route);
        const expectedStart = episodes.map(episode => articlePath(`${prefix}/posts/${episode.slug}/`));
        assert.deepEqual(members.slice(0, expectedStart.length), expectedStart, `${language} published episodes in Writing`);
        assert.equal(members.filter(member => member === current).length, 1, `${language} episode ${order} in Writing`);
        const index = members.indexOf(current);
        const previous = members[index - 1] ?? null;
        const next = members[index + 1] ?? null;
        assert.equal(page.previous === null ? null : articlePath(page.previous), previous, `${language} previous episode in series order`);
        assert.equal(page.next === null ? null : articlePath(page.next), next, `${language} next episode in series order`);
        // The map groups by subject stage; its links can appear in a different order from Writing.
        assert.equal(page.informationLinks, 5, 'Shared M03/M04 reading path');
        assert.deepEqual(page.mapLinks.map(articlePath).sort(), members.filter(member => member !== current).sort(), `${language} published map destinations`);
        console.log(`PASS Communication ${order} ${language} ${width}px, ${slideNumbers.length} original slides, equations, stages, language and Writing links`);
      }
    }
    fs.writeFileSync(report, JSON.stringify({ status: 'PASS', results }, null, 2));
  } catch (error) {
    fs.writeFileSync(report, JSON.stringify({ status: 'FAIL', error: String(error), results }, null, 2));
    throw error;
  }
}
