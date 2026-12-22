import assert from 'node:assert/strict';
import { evaluate, navigate, viewport, waitExpression } from './browser-smoke-harness.mjs';

export async function auditArticleZoom(cdp, sessionId) {
  const read = expression => evaluate(cdp, sessionId, expression);
  const key = async (key, code) => {
    for (const type of ['keyDown', 'keyUp']) {
      await cdp.send('Input.dispatchKeyEvent', { type, key, code, windowsVirtualKeyCode: key === 'Escape' ? 27 : 13 }, sessionId);
    }
  };
  for (const [width, slug, selector] of [
    [390, 'ai-benchmark-04-evaluation-harness', '[data-reference-figure] img'],
    [390, 'ai-benchmark-10-arc-agi-rule-induction', '[data-benchmark-deck=z13][data-pdf-page="52"] img'],
    [1440, 'en/ai-benchmark-05-contamination-and-reward-hacking', '[data-benchmark-lecture-page] img'],
    [390, 'ontology-001-what-is-ontology', '[data-revised-ontology-slide] img'],
    [390, 'communication-012-sockets', '#source-slide-2-1 img'],
    [1440, 'en/information-theory-018-tunstall', 'article[data-reading-content] figure img'],
    [1440, 'communication-009-network-security', '[data-communication-slide] img'],
  ]) {
    const mobile = width < 500;
    const path = slug.startsWith('en/') ? '/en/posts/' + slug.slice(3) : '/posts/' + slug;
    await viewport(cdp, sessionId, { width, height: 900, mobile, touch: mobile, reduced: true });
    await navigate(cdp, sessionId, path + '/');
    // Reproduce a portrait wider in normal reading than in the fit-height dialog.
    if (slug === 'en/information-theory-018-tunstall') {
      await waitExpression(cdp, sessionId, "document.querySelector('[data-reading-content]')?.dataset.lectureMode === 'sticky'", path);
      await read("document.querySelector('[data-lecture-reader-toggle]').click()");
    }
    const photo = 'document.querySelector(' + JSON.stringify(selector) + ')';
    await waitExpression(cdp, sessionId, photo + '?.closest("[data-image-zoom]") != null', path);
    await read(photo + '.scrollIntoView({block:"center",behavior:"instant"})');
    await waitExpression(cdp, sessionId, photo + '.naturalWidth > 0', path);
    // Resolve lazy layout above the figure before measuring physical touch coordinates.
    const before = await read(`(async () => {
      const img = ${photo};
      const paint = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      await Promise.all([img.decode(), document.fonts.ready]);
      await paint();
      img.scrollIntoView({block:'center',behavior:'instant'});
      await paint();
      const trigger = img.closest('[data-image-zoom]');
      trigger.focus({preventScroll:true});
      const rect = img.getBoundingClientRect();
      if (document.elementFromPoint(rect.left + rect.width/2, rect.top + rect.height/2) !== img) {
        throw new Error('Image not at the touch point: ' + img.src);
      }
      const caption = img.closest('figure')?.querySelector('figcaption') || img.parentElement.querySelector('.slide-credit');
      return { width: rect.width, caption: caption && parseFloat(getComputedStyle(caption).fontSize),
        x: rect.left + rect.width/2, y: rect.top + rect.height/2, top: scrollY, src: img.closest('a')?.href || img.src };
    })()`);
    if (before.caption) assert(before.caption <= 12, JSON.stringify(before));
    if (mobile) {
      const {x, y} = before;
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{x, y}] }, sessionId);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }, sessionId);
    } else {
      await key('Enter', 'Enter');
    }
    const enlarged = 'document.querySelector("dialog.image-viewer[open] img")';
    await waitExpression(cdp, sessionId, enlarged + '?.complete && ' + enlarged + '.naturalWidth > 0 && ' + enlarged + '.style.width !== ""', path + ' opens a full-resolution image');
    assert.equal(await read(enlarged + '.src'), before.src);
    const initial = await read(enlarged + '.getBoundingClientRect().width');
    if (mobile) assert(initial > before.width * 1.5, 'mobile opens at a readable magnification on ' + path + ': ' + JSON.stringify({ initial, before }));
    await read('document.querySelector(".image-viewer [data-fit]").click()');
    const fit = await read(enlarged + '.getBoundingClientRect().width');
    if (slug === 'en/information-theory-018-tunstall') {
      assert(initial > before.width, 'portrait must open larger than inline');
      assert(fit < initial && await read(enlarged + '.getBoundingClientRect().height') <= 900, 'fit shows the whole portrait');
    } else {
      assert(fit > before.width, 'larger image on ' + path + ': ' + JSON.stringify({fit,before}));
    }
    await read('document.querySelector(".image-viewer [data-plus]").click()');
    assert(await read(enlarged + '.getBoundingClientRect().width') > 1.9 * fit);
    await read('document.querySelector(".image-viewer [data-fit]").click()');
    assert.equal(await read(enlarged + '.getBoundingClientRect().width'), fit);
    if (mobile) await read('document.querySelector(".image-viewer [data-close]").click()');
    else await key('Escape', 'Escape');
    await waitExpression(cdp, sessionId, '!document.querySelector("dialog.image-viewer[open]") && document.activeElement === ' + photo + '.closest("[data-image-zoom]")', path + ' restores focus');
    assert(Math.abs(await read('scrollY') - before.top) < 5, path + ' reading position');
    console.log('PASS image zoom', width, path, before.width, fit, before.caption);
  }
}
