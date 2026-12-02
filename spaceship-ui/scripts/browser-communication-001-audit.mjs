import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { BASE, evaluate, navigate, viewport, waitExpression } from './browser-smoke-harness.mjs';

const slug = 'communication-001-internet-and-protocols';
const slideNumbers = [1, 2, 3, 4, 5, 6, 7, 8];
const stageNumbers = [...slideNumbers, 9];

function articlePath(href) {
  const url = new URL(href, BASE);
  assert.equal(url.origin, new URL(BASE).origin, href);
  assert.equal(url.search + url.hash, '', href);
  return url.pathname.replace(/\/$/, '');
}

export async function auditCommunication001(cdp, sessionId) {
  const output = process.env.JJO_READER_ARTIFACTS || path.join(os.tmpdir(), 'jjo-reader-layout');
  const report = path.join(output, 'communication001-result.json');
  const results = [];
  fs.mkdirSync(output, { recursive: true });
  const read = expression => evaluate(cdp, sessionId, expression);
  async function screenshot(name) {
    const { data } = await cdp.send('Page.captureScreenshot', {
      format: 'png', captureBeyondViewport: false,
    }, sessionId);
    fs.writeFileSync(path.join(output, `communication001-${name}.png`), Buffer.from(data, 'base64'));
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
        await waitExpression(cdp, sessionId, "document.querySelectorAll('[data-communication-slide] img').length === 8", route);
        const page = await read(`(() => {
          const stages = [...document.querySelectorAll('[data-communication-map] [data-communication-stage]')];
          return {
            lang: document.documentElement.lang,
            stages: stages.map(el => Number(el.dataset.communicationStage)),
            currentStage: stages.find(el => el.open)?.dataset.communicationStage,
            mapLinks: stages.flatMap(el => [...el.querySelectorAll('a[href]')].map(a => a.href)),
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
        const sample = { route, language, width, page, decoded: [] };
        results.push(sample);
        assert.equal(page.lang, language, route);
        assert.deepEqual(page.stages, stageNumbers, route);
        assert.equal(page.currentStage, '1', route);
        assert.equal(page.pairedRoute, pairedRoute, route);
        assert.equal(page.math, 5, route);
        assert.equal(page.mathErrors, 0, route);
        assert(page.overflow <= 2, `${route} ${width}px: page overflow ${page.overflow}`);
        assert.deepEqual(page.slides.map(slide => slide.number), slideNumbers, route);
        await screenshot(`${language}-${width}-top`);

        for (const slide of page.slides) {
          const src = `/assets/posts/${slug}/slide-${String(slide.number).padStart(2, '0')}.webp`;
          assert.equal(slide.src, src, route);
          assert(slide.links.includes(src), `${route} slide ${slide.number} has a full-size link`);
          assert(slide.alt.trim(), `${route} slide ${slide.number} has alt text`);
          assert.equal(slide.loading, slide.number === 1 ? 'eager' : 'lazy', src);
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
          if ([1, 3, 6, 8].includes(slide.number)) await screenshot(`${language}-${width}-slide-${slide.number}`);
        }

        for (const [name, selector] of [['math', 'article .katex-display'], ['table', 'article table']]) {
          await read(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'center', behavior:'instant'})`);
          await screenshot(`${language}-${width}-${name}`);
        }

        await navigate(cdp, sessionId, `${prefix}/posts/`);
        const memberLinks = await read(`[...document.querySelectorAll('[data-series-group="communication"] article a[data-post-transition-slug]')].map(a => a.href)`);
        const members = memberLinks.map(articlePath);
        sample.writingMembers = members;
        const current = articlePath(route);
        assert.equal(members.filter(member => member === current).length, 1, `${language} episode 001 in Writing`);
        const next = members[members.indexOf(current) + 1] ?? null;
        assert.equal(page.next === null ? null : articlePath(page.next), next, `${language} next episode in series order`);
        // The map groups by subject stage; its links can appear in a different order from Writing.
        assert.deepEqual(page.mapLinks.map(articlePath).sort(), members.filter(member => member !== current).sort(), `${language} published map destinations`);
        console.log(`PASS Communication 001 ${language} ${width}px, eight original slides, equations, stages, language and Writing links`);
      }
    }
    fs.writeFileSync(report, JSON.stringify({ status: 'PASS', results }, null, 2));
  } catch (error) {
    fs.writeFileSync(report, JSON.stringify({ status: 'FAIL', error: String(error), results }, null, 2));
    throw error;
  }
}
