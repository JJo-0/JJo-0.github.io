import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { evaluate, navigate, viewport, waitExpression } from './browser-smoke-harness.mjs';

const slug = 'ai-benchmark-05-contamination-and-reward-hacking';
const pages = [15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 35, 36, 37, 38, 39, 40, 41];

export async function auditAiBenchmark05(cdp, sessionId) {
  const root = process.env.JJO_READER_ARTIFACTS || path.join(os.tmpdir(), 'jjo-reader-layout');
  const output = path.join(root, 'ai-benchmark-05');
  const results = [];
  fs.mkdirSync(output, { recursive: true });
  const read = expression => evaluate(cdp, sessionId, expression);

  try {
    for (const width of [390, 1440]) {
      const mobile = width < 500;
      await viewport(cdp, sessionId, { width, height: 1000, mobile, touch: mobile, reduced: true });
      for (const language of ['ko', 'en']) {
        const prefix = language === 'en' ? '/en' : '';
        const route = `${prefix}/posts/${slug}/`;
        await navigate(cdp, sessionId, route);
        await waitExpression(cdp, sessionId,
          'document.querySelectorAll("[data-benchmark-lecture-page]").length === 17', route);
        const documentState = await read(`(() => ({
          language: document.documentElement.lang,
          pages: [...document.querySelectorAll('[data-benchmark-lecture-page]')].map(el => Number(el.dataset.benchmarkLecturePage)),
          anchors: document.querySelectorAll('#stanford-slide').length,
          mapLink: !!document.querySelector('[data-ai-benchmark-map] a[href="#stanford-slide"]'),
          mathErrors: document.querySelectorAll('article .katex-error').length,
          math: document.querySelectorAll('article .katex').length,
          links: [...document.querySelectorAll('article a')].map(el => el.getAttribute('href')),
          previous: document.querySelector('[data-series-reading-navigation="ai-benchmark"] [rel="prev"]')?.getAttribute('href'),
          next: document.querySelector('[data-series-reading-navigation="ai-benchmark"] [rel="next"]')?.getAttribute('href'),
        }))()`);
        assert.equal(documentState.language, language, route);
        assert.deepEqual(documentState.pages, pages, route);
        assert.equal(documentState.anchors, 1, route);
        assert(documentState.mapLink, route);
        assert.equal(documentState.mathErrors, 0, route);
        assert(documentState.math >= 10, `Worked equations missing: ${route}`);
        assert(documentState.links.includes(`${prefix}/posts/ai-benchmark-04-evaluation-harness/`), route);
        assert(documentState.links.includes(`${prefix}/posts/ai-benchmark-06-composite-indices/`), route);
        assert.equal(documentState.previous, `${prefix}/posts/ai-benchmark-04-evaluation-harness/`, route);
        assert.equal(documentState.next, `${prefix}/posts/ai-benchmark-06-composite-indices/`, route);

        const sample = { route, language, width, math: documentState.math, loaded: [] };
        results.push(sample);
        for (const page of pages) {
          const selector = `[data-benchmark-lecture-page="${page}"]`;
          await read(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'start',behavior:'instant'})`);
          await waitExpression(cdp, sessionId,
            `(() => {const img = document.querySelector(${JSON.stringify(selector + ' img')}); return img.complete && img.naturalWidth > 0;})()`,
            `${route} source page ${page}`);
          const image = await read(`(() => {
            const figure = document.querySelector(${JSON.stringify(selector)});
            const img = figure.querySelector('img');
            return {
              page: ${page}, naturalWidth: img.naturalWidth, src: img.currentSrc,
              overflow: document.documentElement.scrollWidth - innerWidth,
              alt: img.alt, source: [...figure.querySelectorAll('a')].find(a => a.href.includes('lecture12.pdf'))?.href,
              fullImage: img.closest('a')?.getAttribute('href'),
            };
          })()`);
          sample.loaded.push(image);
          assert(image.overflow <= 2, JSON.stringify(image));
          assert(image.alt.length > 20, JSON.stringify(image));
          assert(image.source?.endsWith(`#page=${page}`), JSON.stringify(image));
          const stem = `/p${String(page).padStart(3, '0')}-`;
          assert(image.src.includes(stem), JSON.stringify(image));
          assert(image.fullImage?.endsWith(`${stem}2160.webp`), JSON.stringify(image));
          if ([15, 24, 41].includes(page)) {
            await read('new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))');
            const { data } = await cdp.send('Page.captureScreenshot', {
              format: 'png', captureBeyondViewport: false,
            }, sessionId);
            fs.writeFileSync(path.join(output, `${language}-${width}-p${page}.png`), Buffer.from(data, 'base64'));
          }
        }
        console.log('PASS AI Benchmark 05', language, width, '17 source pages; loaded images, math, links and no horizontal overflow');
      }
    }
  } finally {
    fs.writeFileSync(path.join(output, 'result.json'), JSON.stringify(results, null, 2) + '\n');
  }
}
