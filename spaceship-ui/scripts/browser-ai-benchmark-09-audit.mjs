import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { evaluate, navigate, viewport, waitExpression } from './browser-smoke-harness.mjs';

const slug = 'ai-benchmark-09-hle-and-hle-diamond';
const previousSlug = 'ai-benchmark-08-math-answer-grading';
const nextSlug = 'ai-benchmark-10-arc-agi-rule-induction';
const figureIds = ['z13-p017', 'hle-v12-fig3', 'hle-v12-fig4', 'z13-p060', 'z13-p061', 'cme7-p125'];
const screenshotIds = new Set(['z13-p017', 'hle-v12-fig4', 'cme7-p125']);

export async function auditAiBenchmark09(cdp, sessionId) {
  const manifest = JSON.parse(fs.readFileSync('src/data/ai-benchmark-09-sources.json', 'utf8'));
  const root = process.env.JJO_READER_ARTIFACTS || path.join(os.tmpdir(), 'jjo-reader-layout');
  const output = path.join(root, 'ai-benchmark-09');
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
          'document.querySelectorAll("[data-benchmark-hle-figure]").length === 6', route);
        const documentState = await read(`(() => {
          const map = document.querySelector('[data-ai-benchmark-map]');
          const nextChapter = map?.querySelector('[data-ai-benchmark-order="10"] a');
          return {
            language: document.documentElement.lang,
            figures: [...document.querySelectorAll('[data-benchmark-hle-figure]')].map(el => el.dataset.benchmarkHleFigure),
            anchors: document.querySelectorAll('#stanford-slide').length,
            mapLink: !!map?.querySelector('a[href="#stanford-slide"]'),
            currentChapter: map?.querySelectorAll('[data-ai-benchmark-order="9"] [aria-current="page"]').length,
            nextChapter: nextChapter?.getAttribute('href'),
            mathErrors: document.querySelectorAll('article .katex-error').length,
            math: document.querySelectorAll('article .katex').length,
            previous: document.querySelector('[data-series-reading-navigation="ai-benchmark"] [rel="prev"]')?.getAttribute('href'),
            next: document.querySelector('[data-series-reading-navigation="ai-benchmark"] [rel="next"]')?.getAttribute('href'),
            overflow: document.documentElement.scrollWidth - innerWidth,
          };
        })()`);
        assert.equal(documentState.language, language, route);
        assert.deepEqual(documentState.figures, figureIds, route);
        assert.equal(documentState.anchors, 1, route);
        assert(documentState.mapLink, route);
        assert.equal(documentState.currentChapter, 1, route);
        assert.equal(documentState.nextChapter, `${prefix}/posts/${nextSlug}/`, route);
        assert.equal(documentState.mathErrors, 0, route);
        assert(documentState.math >= 8, `Worked equations missing: ${route}`);
        assert.equal(documentState.previous, `${prefix}/posts/${previousSlug}/`, route);
        assert.equal(documentState.next, `${prefix}/posts/${nextSlug}/`, route);
        assert(documentState.overflow <= 2, JSON.stringify(documentState));

        const sample = { route, language, width, math: documentState.math, loaded: [] };
        results.push(sample);
        for (const figureId of figureIds) {
          const expected = manifest.figures.find(figure => figure.id === figureId);
          assert(expected, `Missing source manifest figure: ${figureId}`);
          const selector = `[data-benchmark-hle-figure="${figureId}"]`;
          await read(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'start',behavior:'instant'})`);
          await waitExpression(cdp, sessionId,
            `(() => {const img = document.querySelector(${JSON.stringify(selector + ' img')}); return img.complete && img.naturalWidth > 0;})()`,
            `${route} source figure ${figureId}`);
          const image = await read(`(() => {
            const figure = document.querySelector(${JSON.stringify(selector)});
            const img = figure.querySelector('img');
            const captionId = figure.getAttribute('aria-labelledby');
            return {
              figure: ${JSON.stringify(figureId)}, page: Number(figure.dataset.pdfPage),
              naturalWidth: img.naturalWidth, src: img.currentSrc,
              overflow: document.documentElement.scrollWidth - innerWidth,
              alt: img.alt, links: [...figure.querySelectorAll('a')].map(a => a.getAttribute('href')),
              fullImage: img.closest('a')?.getAttribute('href'),
              uniqueCaption: !!captionId && document.querySelectorAll('#' + CSS.escape(captionId)).length === 1,
            };
          })()`);
          sample.loaded.push(image);
          assert(image.overflow <= 2, JSON.stringify(image));
          assert(image.alt.length > 20, JSON.stringify(image));
          assert(image.uniqueCaption, JSON.stringify(image));
          assert.equal(image.page, expected.page, JSON.stringify(image));
          assert(image.links.includes(expected.sourceUrl), JSON.stringify(image));
          assert(image.links.includes(`${manifest.sources[expected.sourceId].pdfUrl}#page=${expected.page}`), JSON.stringify(image));
          assert.equal(image.fullImage, expected.images.find(item => item.width === 2160)?.src, JSON.stringify(image));
          assert(expected.images.some(item => image.src.endsWith(item.src)), JSON.stringify(image));
          if (expected.videoUrl) assert(image.links.includes(expected.videoUrl), JSON.stringify(image));
          if (screenshotIds.has(figureId)) {
            await read('new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))');
            const { data } = await cdp.send('Page.captureScreenshot', {
              format: 'png', captureBeyondViewport: false,
            }, sessionId);
            fs.writeFileSync(path.join(output, `${language}-${width}-${figureId}.png`), Buffer.from(data, 'base64'));
          }
        }

        await navigate(cdp, sessionId, `${prefix}/posts/${previousSlug}/`);
        await waitExpression(cdp, sessionId,
          '!!document.querySelector("[data-series-reading-navigation=ai-benchmark] [rel=next]")', 'Chapter 08 next reading link');
        sample.previousArticleNext = await read('document.querySelector("[data-series-reading-navigation=ai-benchmark] [rel=next]").getAttribute("href")');
        assert.equal(sample.previousArticleNext, route, `${language} Chapter 08 must link to published Chapter 09`);
        const nextRoute = `${prefix}/posts/${nextSlug}/`;
        await navigate(cdp, sessionId, nextRoute);
        await waitExpression(cdp, sessionId,
          'document.querySelectorAll("article [data-benchmark-deck=z13]").length >= 8', nextRoute);
        const nextArticle = await read(`(() => ({
          pages: [...document.querySelectorAll('article [data-benchmark-deck=z13]')].map(slide => ({
            number: Number(slide.dataset.pdfPage),
            source: slide.querySelector('figcaption a')?.hash,
            image: slide.querySelector('img')?.getAttribute('src'),
          })),
          previous: document.querySelector('[data-series-reading-navigation="ai-benchmark"] [rel="prev"]')?.getAttribute('href'),
          mathErrors: document.querySelectorAll('article .katex-error').length,
          overflow: document.documentElement.scrollWidth - innerWidth,
        }))()`);
        for (const number of [52, 55, 56, 57, 58, 59, 60, 62]) {
          assert(nextArticle.pages.some(page => page.number === number &&
            page.source === '#page=' + number && page.image === '/assets/posts/ai-benchmark/excerpts/z13-' + number + '.webp'), nextRoute + ' p.' + number);
        }
        assert.equal(nextArticle.previous, route, nextRoute);
        assert.equal(nextArticle.mathErrors, 0, nextRoute);
        assert(nextArticle.overflow <= 2, JSON.stringify(nextArticle));
        console.log('PASS AI Benchmark 09–10', language, width, 'source figures, math and 08→09→10 navigation');
      }
    }
  } finally {
    fs.writeFileSync(path.join(output, 'result.json'), JSON.stringify(results, null, 2) + '\n');
  }
}
