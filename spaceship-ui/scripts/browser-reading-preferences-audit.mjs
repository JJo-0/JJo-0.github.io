import assert from 'node:assert/strict';
import { evaluate, navigate, poll, viewport, waitExpression } from './browser-smoke-harness.mjs';

const preferenceKey = 'jjo-reading-preferences-v1';
const article = '/posts/2026-09-13-rentosertib-phase3-news/';
const longArticle = '/posts/ai-consciousness-deep-research-5/';
const panelSelector = '[data-reading-preferences]';
const panelOpen = 'document.querySelector("' + panelSelector + '")?.matches(":popover-open")';
const ready = 'document.querySelector("[data-reading-settings-open]:not([hidden])") && document.querySelector("[data-reading-content]")';

function visibleTrigger() {
  return [...document.querySelectorAll('[data-reading-settings-open]')].find((button) => {
    const rect = button.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  });
}

async function openPanel(cdp, sessionId) {
  if (await evaluate(cdp, sessionId, panelOpen)) return;
  await evaluate(cdp, sessionId, '(' + visibleTrigger.toString() + ')().click()');
  await waitExpression(cdp, sessionId, panelOpen, 'reading preferences popover opens');
}

async function choose(cdp, sessionId, name, value) {
  await openPanel(cdp, sessionId);
  const selector = '[data-reading-preference="' + name + '"][value="' + value + '"]';
  await evaluate(cdp, sessionId, 'document.querySelector(' + JSON.stringify(selector) + ').click()');
}

async function closePanel(cdp, sessionId) {
  await evaluate(cdp, sessionId, 'document.querySelector("[data-reading-settings-close]").click()');
  await waitExpression(cdp, sessionId, '!' + panelOpen, 'reading preferences popover closes');
}

async function keyboard(cdp, sessionId, key, code, windowsVirtualKeyCode) {
  const text = key === 'Enter' ? '\r' : undefined;
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode, text, unmodifiedText: text }, sessionId);
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode }, sessionId);
}

async function typography() {
  const article = document.querySelector('[data-reading-content]');
  const paragraph = article.querySelector('p');
  paragraph.getBoundingClientRect();
  await document.fonts.ready;
  const style = getComputedStyle(paragraph);
  const spacingTarget = article.querySelector('p:not(:is(table, figure, blockquote, li, pre, aside, details) p)');
  const spacingStyle = spacingTarget ? getComputedStyle(spacingTarget) : null;
  const header = document.querySelector('[data-site-header]');
  const panel = document.querySelector('[data-reading-preferences]');
  const rect = panel.getBoundingClientRect();
  const fontSize = parseFloat(style.fontSize);
  return {
    lang: article.lang,
    family: style.fontFamily,
    size: fontSize,
    leading: parseFloat(style.lineHeight) / fontSize,
    paragraphSpacing: spacingStyle ? parseFloat(spacingStyle.marginBlockEnd) : null,
    paragraphLeading: spacingStyle ? parseFloat(spacingStyle.lineHeight) : null,
    width: article.getBoundingClientRect().width,
    filter: getComputedStyle(article).filter,
    textFamilies: [...article.querySelectorAll('p,h2,blockquote')].slice(0,12).map((element) => getComputedStyle(element).fontFamily),
    tableSize: article.querySelector('td') ? parseFloat(getComputedStyle(article.querySelector('td')).fontSize) : null,
    panelCount: document.querySelectorAll('[data-reading-preferences]').length,
    overflow: document.documentElement.scrollWidth > innerWidth + 2,
    headerOverflow: header.scrollWidth > header.clientWidth + 2,
    panelFits: !panel.matches(':popover-open') || (rect.left >= 0 && rect.right <= innerWidth + 1 && rect.top >= 0 && rect.bottom <= innerHeight + 1),
  };
}

function fontResources() {
  const fonts = performance.getEntriesByType('resource').filter((entry) => /\.woff2?(?:[?#]|$)/.test(entry.name));
  return { count: fonts.length, reader: fonts.filter((entry) => /noto-serif-kr|atkinson-hyperlegible-next/i.test(entry.name)).length, transferBytes: fonts.reduce((sum, entry) => sum + entry.transferSize, 0) };
}

const readTypography = (cdp, sessionId) => evaluate(cdp, sessionId, '(' + typography.toString() + ')()');

async function platformFonts(cdp, sessionId) {
  await cdp.send('DOM.enable', {}, sessionId);
  await cdp.send('CSS.enable', {}, sessionId);
  const { root } = await cdp.send('DOM.getDocument', {}, sessionId);
  const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: '[data-reading-content] p' }, sessionId);
  const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId }, sessionId);
  return fonts.filter((font) => font.glyphCount > 0 && font.isCustomFont).map((font) => font.familyName);
}

function focusLayer() {
  const layer = document.querySelector('[data-reading-focus-scrim]');
  const style = getComputedStyle(layer);
  const header = document.querySelector('[data-site-header]');
  const trigger = [...header.querySelectorAll('[data-reading-settings-open]')].find((button) => button.getBoundingClientRect().width > 0);
  const rect = trigger.getBoundingClientRect();
  const hit = document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2);
  return {
    visible: style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity) > 0,
    opacity: Number(style.opacity),
    target: Number(style.getPropertyValue('--reader-focus-progress') || 0),
    transitionDuration: parseFloat(style.transitionDuration),
    pointerEvents: style.pointerEvents,
    filter: style.filter,
    gradient: style.backgroundImage,
    headerUsable: trigger === hit || trigger.contains(hit),
    belowHeader: layer.getBoundingClientRect().top >= header.getBoundingClientRect().bottom - 1,
  };
}

const focusState = '(' + focusLayer.toString() + ')()';
function scrollFocusTo(position) {
  const rect = document.querySelector('[data-reading-content]').getBoundingClientRect();
  const header = Math.max(0, document.querySelector('[data-site-header]').getBoundingClientRect().bottom);
  const viewport = Math.min(innerHeight, window.visualViewport?.height ?? innerHeight);
  const line = header + (viewport - header) / 2;
  const target = position === 'top' ? 0 : position === 'bottom' ? document.scrollingElement.scrollHeight
    : scrollY + rect.top + rect.height / 2 - line;
  scrollTo({top:target,behavior:'instant'});
}
const scrollFocus = (cdp, sessionId, position) =>
  evaluate(cdp, sessionId, '(' + scrollFocusTo.toString() + ')(' + JSON.stringify(position) + ')');
async function auditAutomaticFocus(cdp, sessionId) {
  await scrollFocus(cdp, sessionId, 'top');
  await waitExpression(cdp, sessionId, focusState + '.opacity===0 && '+focusState+'.target===0', 'page starts clear');
  assert((await evaluate(cdp,sessionId,focusState)).transitionDuration>0, 'normal motion has a reversible fade');
  for (const position of ['middle','bottom','middle','top']) {
    await scrollFocus(cdp,sessionId,position);
    const reading = position === 'middle';
    await waitExpression(cdp,sessionId, focusState + (reading ? '.opacity>=0.95' : '.opacity===0 && '+focusState+'.target===0'), 'automatic focus at '+position);
    const state = await evaluate(cdp,sessionId,focusState);
    assert.equal(state.visible, reading, 'focus follows reading location in both scroll directions');
    assert.equal(await evaluate(cdp,sessionId,'document.documentElement.dataset.readerFocus'),'medium','scrolling changes no preference');
  }
}

async function paintAndFonts(cdp, sessionId) {
  await evaluate(cdp, sessionId, '(async () => { await document.fonts.ready; await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))); })()');
}

async function clickReaderControl(cdp, sessionId, selector) {
  const point = await evaluate(cdp, sessionId, `(() => {
    const control = document.querySelector(${JSON.stringify(selector)});
    const target = control.closest('label') || control;
    target.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    const rect = target.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  })()`);
  await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', button: 'left', clickCount: 1, ...point }, sessionId);
  await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', button: 'left', clickCount: 1, ...point }, sessionId);
}

function prepareReadingAnchor() {
  const content = document.querySelector('[data-reading-content]');
  const paragraphs = [...content.querySelectorAll('p')].filter((paragraph) => paragraph.innerText.trim() && paragraph.getClientRects().length);
  const headerBottom = document.querySelector('[data-site-header]').getBoundingClientRect().bottom;
  const candidates = paragraphs.map((paragraph, index) => ({ paragraph, index, rect: paragraph.getBoundingClientRect() }))
    .filter(({ paragraph, index, rect }) => index > paragraphs.length * 0.2 && index < paragraphs.length * 0.8 && paragraph.innerText.length > 40 && rect.height > 40 && rect.height < (innerHeight - headerBottom) * 0.65)
    .sort((a, b) => Math.abs(a.index - paragraphs.length / 2) - Math.abs(b.index - paragraphs.length / 2));
  if (!candidates.length) throw new Error('Long article needs a visible midpoint paragraph for its reading-position regression');
  const { paragraph, index, rect } = candidates[0];
  paragraph.setAttribute('data-reading-anchor-audit', '');
  window.scrollBy({ top: rect.top - (innerHeight + headerBottom - rect.height) / 2, behavior: 'instant' });
  return { language: content.lang, bodyTextLength: content.innerText.length, paragraphCount: paragraphs.length, paragraphIndex: index };
}

function readingPosition() {
  const paragraph = document.querySelector('[data-reading-anchor-audit]');
  const rect = paragraph.getBoundingClientRect();
  const style = getComputedStyle(paragraph);
  const headerBottom = document.querySelector('[data-site-header]').getBoundingClientRect().bottom;
  return {
    top: rect.top,
    bottom: rect.bottom,
    scrollY,
    visible: rect.bottom > headerBottom && rect.top < innerHeight,
    size: parseFloat(style.fontSize),
    leading: parseFloat(style.lineHeight),
    width: document.querySelector('[data-reading-content]').getBoundingClientRect().width,
  };
}

const readPosition = (cdp, sessionId) => evaluate(cdp, sessionId, '(' + readingPosition.toString() + ')()');

function assertReadingPosition(before, after, label) {
  assert(before.visible && after.visible, label + ' keeps the reading paragraph in the viewport');
  assert(Math.abs(after.top - before.top) <= 2, label + ' preserves the paragraph viewport offset: ' + JSON.stringify({ before, after }));
}

// Real input with the popover open reproduces the lost-place bug on a long
// page, including the narrow viewport where the panel covers the paragraph.
export async function auditReadingAnchors(cdp, sessionId) {
  const results = [];
  const runtimeErrors = [];
  const onRuntimeEvent = ({ data }) => {
    const event = JSON.parse(String(data));
    if (event.sessionId !== sessionId) return;
    if (event.method === 'Runtime.exceptionThrown') {
      runtimeErrors.push(event.params.exceptionDetails.exception?.description || event.params.exceptionDetails.text);
    } else if (event.method === 'Runtime.consoleAPICalled' && event.params.type === 'error') {
      runtimeErrors.push(event.params.args.map((argument) => argument.value || argument.description).join(' '));
    }
  };
  await navigate(cdp, sessionId, longArticle);
  const previous = await evaluate(cdp, sessionId, 'localStorage.getItem(' + JSON.stringify(preferenceKey) + ')');
  cdp.socket.addEventListener('message', onRuntimeEvent);
  try {
    for (const { en, width } of [{ en: false, width: 320 }, { en: true, width: 1440 }]) {
      runtimeErrors.length = 0;
      await evaluate(cdp, sessionId, 'localStorage.removeItem(' + JSON.stringify(preferenceKey) + ')');
      await viewport(cdp, sessionId, { width, height: 900, mobile: width < 600, touch: width < 600 });
      await navigate(cdp, sessionId, en ? '/en' + longArticle : longArticle);
      await waitExpression(cdp, sessionId, ready, 'long article reading controls mounted');
      await paintAndFonts(cdp, sessionId);
      await openPanel(cdp, sessionId);
      if (!en) {
        await evaluate(cdp, sessionId, 'window.scrollTo({top:0,behavior:"instant"})');
        await clickReaderControl(cdp, sessionId, '[data-reading-preference=size][value=xlarge]');
        await paintAndFonts(cdp, sessionId);
        assert(Math.abs(await evaluate(cdp, sessionId, 'scrollY')) <= 1, 'using the header settings before reading does not jump down the article');
        await clickReaderControl(cdp, sessionId, '[data-reading-settings-reset]');
        await paintAndFonts(cdp, sessionId);
        assert(Math.abs(await evaluate(cdp, sessionId, 'scrollY')) <= 1, 'reset at the page header does not force a reading position');
      }
      await closePanel(cdp, sessionId);
      const content = await evaluate(cdp, sessionId, '(' + prepareReadingAnchor.toString() + ')()');
      await paintAndFonts(cdp, sessionId);
      await openPanel(cdp, sessionId);
      const changes = [];
      let warmSizeUpdateMs;
      for (const [name, value] of [['size', 'xlarge'], ['leading', 'relaxed'], ...(en ? [['width', 'narrow']] : [])]) {
        const before = await readPosition(cdp, sessionId);
        if (name === 'size') {
          await evaluate(cdp, sessionId, `(() => {
            window.__readerAnchorTiming = null;
            document.querySelector('[data-reading-preferences]').addEventListener('input', () => {
              const start = performance.now();
              requestAnimationFrame(() => requestAnimationFrame(() => { window.__readerAnchorTiming = performance.now() - start; }));
            }, { once: true, capture: true });
          })()`);
        }
        await clickReaderControl(cdp, sessionId, '[data-reading-preference=' + name + '][value=' + value + ']');
        await paintAndFonts(cdp, sessionId);
        const after = await readPosition(cdp, sessionId);
        assertReadingPosition(before, after, name + ' change at ' + width + 'px');
        assert.notEqual(after[name], before[name], name + ' changes the actual long-article typography');
        assert(await evaluate(cdp, sessionId, panelOpen), 'position is preserved while settings remain open');
        if (name === 'size') warmSizeUpdateMs = await evaluate(cdp, sessionId, 'Number(window.__readerAnchorTiming.toFixed(2))');
        changes.push({ setting: name, viewportOffsetChange: Number((after.top - before.top).toFixed(2)), scrollDelta: Number((after.scrollY - before.scrollY).toFixed(2)) });
      }
      const beforeFocus = await readPosition(cdp, sessionId);
      await clickReaderControl(cdp, sessionId, '[data-reading-preference=focus][value=soft]');
      await paintAndFonts(cdp, sessionId);
      const afterFocus = await readPosition(cdp, sessionId);
      assert.equal(afterFocus.scrollY, beforeFocus.scrollY, 'focus shading alone never changes scroll position');
      const beforeReset = await readPosition(cdp, sessionId);
      await clickReaderControl(cdp, sessionId, '[data-reading-settings-reset]');
      await paintAndFonts(cdp, sessionId);
      const afterReset = await readPosition(cdp, sessionId);
      assertReadingPosition(beforeReset, afterReset, 'reset at ' + width + 'px');
      assert(afterReset.size < beforeReset.size, 'reset restores the actual default size');
      changes.push({ setting: 'reset', viewportOffsetChange: Number((afterReset.top - beforeReset.top).toFixed(2)), scrollDelta: Number((afterReset.scrollY - beforeReset.scrollY).toFixed(2)) });
      assert.deepEqual(runtimeErrors, [], 'long-article changes produce no console errors or uncaught exceptions');
      results.push({ readingAnchor: content, viewport: width, warmSizeUpdateMs, changes, runtimeErrors: runtimeErrors.length });
      await closePanel(cdp, sessionId);
    }
    console.log('browser-smoke: PASS reading position ' + JSON.stringify(results));
    return results;
  } finally {
    cdp.socket.removeEventListener('message', onRuntimeEvent);
    await evaluate(cdp, sessionId, previous === null
      ? 'localStorage.removeItem(' + JSON.stringify(preferenceKey) + ')'
      : 'localStorage.setItem(' + JSON.stringify(preferenceKey) + ',' + JSON.stringify(previous) + ')');
  }
}

// Hold a genuine uncached webfont, rather than simulating a font-ready event.
// This catches both native font-swap anchoring and a reader scrolling meanwhile.
export async function auditDelayedReadingFont(cdp, sessionId) {
  await navigate(cdp, sessionId, '/');
  const previous = await evaluate(cdp, sessionId, 'localStorage.getItem(' + JSON.stringify(preferenceKey) + ')');
  const pending = new Set();
  const errors = [];
  const results = [];
  let holding = true;
  let requestCount = 0;
  const continueRequest = async (requestId) => {
    await cdp.send('Fetch.continueRequest', { requestId }, sessionId);
    pending.delete(requestId);
  };
  const onEvent = ({ data }) => {
    const event = JSON.parse(String(data));
    if (event.sessionId !== sessionId) return;
    if (event.method === 'Fetch.requestPaused') {
      const { requestId } = event.params;
      pending.add(requestId);
      requestCount++;
      if (!holding) void continueRequest(requestId).catch((error) => errors.push(String(error)));
    } else if (event.method === 'Runtime.exceptionThrown') {
      errors.push(event.params.exceptionDetails.exception?.description || event.params.exceptionDetails.text);
    } else if (event.method === 'Runtime.consoleAPICalled' && event.params.type === 'error') {
      errors.push(event.params.args.map((argument) => argument.value || argument.description).join(' '));
    }
  };
  cdp.socket.addEventListener('message', onEvent);
  try {
    await viewport(cdp, sessionId, { width: 1440, height: 900 });
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: true }, sessionId);
    await cdp.send('Fetch.enable', { patterns: [{ urlPattern: '*noto-serif-kr*', resourceType: 'Font', requestStage: 'Request' }] }, sessionId);
    for (const manualScroll of [false, true]) {
      holding = true;
      requestCount = 0;
      errors.length = 0;
      await evaluate(cdp, sessionId, 'localStorage.setItem(' + JSON.stringify(preferenceKey) + ',JSON.stringify({font:"sans",size:"standard",leading:"standard",width:"standard",focus:"off"}))');
      await navigate(cdp, sessionId, longArticle);
      await waitExpression(cdp, sessionId, ready, 'saved sans mounts before a cold font change');
      await paintAndFonts(cdp, sessionId);
      assert.equal(requestCount, 0, 'saved sans does not request the deferred Korean reader font');
      await evaluate(cdp, sessionId, '(' + prepareReadingAnchor.toString() + ')()');
      await paintAndFonts(cdp, sessionId);
      await openPanel(cdp, sessionId);
      const before = await readPosition(cdp, sessionId);
      await clickReaderControl(cdp, sessionId, '[data-reading-preference=font][value=default]');
      await poll(() => pending.size, 'actual uncached Noto font request is paused');
      assert.equal(await evaluate(cdp, sessionId, 'document.fonts.status'), 'loading');
      const waiting = await readPosition(cdp, sessionId);
      assertReadingPosition(before, waiting, 'initial fallback during a delayed font change');
      if (manualScroll) {
        await closePanel(cdp, sessionId);
        await cdp.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 400, y: 500, deltaX: 0, deltaY: 900 }, sessionId);
        await waitExpression(cdp, sessionId, 'scrollY > ' + (waiting.scrollY + 700), 'a real wheel advances the reader while the font is held');
        await evaluate(cdp, sessionId, 'new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))');
        assert.equal((await readPosition(cdp, sessionId)).visible, false, 'the reader has deliberately left the previous paragraph');
      }
      holding = false;
      await Promise.all([...pending].map(continueRequest));
      await paintAndFonts(cdp, sessionId);
      const after = await readPosition(cdp, sessionId);
      const fonts = await platformFonts(cdp, sessionId);
      assert(fonts.some((font) => /Noto\s*Serif\s*KR/i.test(font)), 'the deferred font finishes and actually renders the article');
      if (manualScroll) assert.equal(after.visible, false, 'late font completion does not return to the paragraph the reader left');
      else assertReadingPosition(before, after, 'cold font completion without user scrolling');
      assert.deepEqual(errors, [], 'deferred font changes produce no runtime or request errors');
      results.push({ delayedFont: manualScroll ? 'user-scrolled' : 'stationary', actualFontRequests: requestCount, paragraphOffsetChange: Number((after.top - before.top).toFixed(2)), runtimeErrors: errors.length });
    }
    console.log('browser-smoke: PASS delayed reading font ' + JSON.stringify(results));
    return results;
  } finally {
    holding = false;
    await Promise.allSettled([...pending].map(continueRequest));
    await cdp.send('Fetch.disable', {}, sessionId);
    cdp.socket.removeEventListener('message', onEvent);
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: false }, sessionId);
    await navigate(cdp, sessionId, '/');
    await evaluate(cdp, sessionId, previous === null
      ? 'localStorage.removeItem(' + JSON.stringify(preferenceKey) + ')'
      : 'localStorage.setItem(' + JSON.stringify(preferenceKey) + ',' + JSON.stringify(previous) + ')');
  }
}

export async function auditReadingPreferences(cdp, sessionId) {
  const summaries = [];
  await navigate(cdp, sessionId, article);
  const previous = await evaluate(cdp, sessionId, 'localStorage.getItem(' + JSON.stringify(preferenceKey) + ')');
  await evaluate(cdp, sessionId, 'localStorage.removeItem(' + JSON.stringify(preferenceKey) + ')');
  let englishPath;
  try {
    for (const { en, width } of [{ en: false, width: 320 }, { en: true, width: 1440 }]) {
      await viewport(cdp, sessionId, { width, height: 900, mobile: width < 600, touch: width < 600 });
      await cdp.send('Network.setCacheDisabled', { cacheDisabled: true }, sessionId);
      await navigate(cdp, sessionId, en ? englishPath : article);
      await waitExpression(cdp, sessionId, ready, 'article reading controls mounted');
      const initial = await readTypography(cdp, sessionId);
      assert.equal(initial.lang, en ? 'en' : 'ko', 'language comes from the actual article');
      const expectedFamily = en ? /Atkinson Hyperlegible Next/ : /Noto Serif KR/;
      assert.match(initial.family, expectedFamily);
      for (const family of initial.textFamilies) assert.match(family, expectedFamily, 'article text inherits its selected typeface');
      const fonts = await platformFonts(cdp, sessionId);
      const family = en ? /Atkinson\s*Hyperlegible\s*Next/i : /Noto\s*Serif\s*KR/i;
      assert(fonts.some((name) => family.test(name)), 'default webfont renders article glyphs: ' + JSON.stringify(fonts));
      const firstFonts = await evaluate(cdp, sessionId, '(' + fontResources.toString() + ')()');
      await cdp.send('Network.setCacheDisabled', { cacheDisabled: false }, sessionId);
      assert.equal(initial.panelCount, 1);
      assert(!initial.overflow && !initial.headerOverflow);
      assert.equal(await evaluate(cdp, sessionId, 'document.documentElement.dataset.readerFocus'), 'medium', 'new readers default to medium focus');
      await auditAutomaticFocus(cdp, sessionId);
      if (!en) englishPath = await evaluate(cdp, sessionId, 'document.querySelector("[data-locale-choice=en]").getAttribute("href")');

      await openPanel(cdp, sessionId);
      assert((await readTypography(cdp, sessionId)).panelFits, 'panel fits the available viewport');
      assert.equal(await evaluate(cdp, sessionId, 'document.querySelector("[data-reading-preferences]").getAttribute("aria-modal")'), 'false');
      await keyboard(cdp, sessionId, 'Escape', 'Escape', 27);
      await waitExpression(cdp, sessionId, '!' + panelOpen, 'Escape dismisses settings');
      await waitExpression(cdp, sessionId, 'document.activeElement.matches("[data-reading-settings-open]")', 'Escape returns keyboard focus');
      await keyboard(cdp, sessionId, 'Enter', 'Enter', 13);
      await waitExpression(cdp, sessionId, panelOpen, 'keyboard opens settings');
      await evaluate(cdp, sessionId, 'document.querySelector("[data-reading-preference=size]:checked").focus()');
      await keyboard(cdp, sessionId, 'ArrowRight', 'ArrowRight', 39);
      assert((await readTypography(cdp, sessionId)).size > initial.size, 'native radio keyboard selection changes rendered size');
      await choose(cdp, sessionId, 'size', 'small');
      const small = await readTypography(cdp, sessionId);
      await choose(cdp, sessionId, 'size', 'xlarge');
      const large = await readTypography(cdp, sessionId);
      assert(small.size < initial.size && large.size > initial.size);
      if (small.tableSize !== null) assert(large.tableSize > small.tableSize, 'table text responds to the reading size');
      const updateMs = await evaluate(cdp, sessionId, '(async () => { const start=performance.now(); document.querySelector("[data-reading-preference=size][value=large]").click(); await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))); return Number((performance.now()-start).toFixed(2)); })()');
      await choose(cdp, sessionId, 'size', 'xlarge');
      assert(!large.overflow && large.panelFits, 'large text reflows on the current viewport');
      await choose(cdp, sessionId, 'font', en ? 'serif' : 'sans');
      assert.notEqual((await readTypography(cdp, sessionId)).family, initial.family, 'font choice reaches prose');
      await choose(cdp, sessionId, 'leading', 'compact');
      const compact = await readTypography(cdp, sessionId);
      await choose(cdp, sessionId, 'leading', 'relaxed');
      const relaxed = await readTypography(cdp, sessionId);
      assert(compact.leading < initial.leading && relaxed.leading > initial.leading);
      await choose(cdp, sessionId, 'paragraph', 'compact');
      const compactParagraph = await readTypography(cdp, sessionId);
      await choose(cdp, sessionId, 'paragraph', 'relaxed');
      const relaxedParagraph = await readTypography(cdp, sessionId);
      assert(Number.isFinite(compactParagraph.paragraphSpacing) && Number.isFinite(relaxedParagraph.paragraphSpacing), 'a real non-caption prose paragraph is measured');
      assert(relaxedParagraph.paragraphSpacing > compactParagraph.paragraphSpacing, 'paragraph spacing changes actual prose margin');
      assert.equal(compactParagraph.paragraphLeading, relaxedParagraph.paragraphLeading, 'paragraph spacing does not change line height');
      await choose(cdp, sessionId, 'width', 'narrow');
      const narrow = await readTypography(cdp, sessionId);
      await choose(cdp, sessionId, 'width', 'wide');
      const wide = await readTypography(cdp, sessionId);
      if (width > 1000) assert(wide.width > narrow.width + 50, 'desktop measure control changes the actual reading column');
      assert(!narrow.overflow && !wide.overflow);

      await scrollFocus(cdp, sessionId, 'middle');
      await waitExpression(cdp, sessionId, focusState + '.opacity>=0.95', 'reading focus active before testing optional strengths');
      const layers = [];
      for (const level of ['soft', 'medium']) {
        await choose(cdp, sessionId, 'focus', level);
        assert((await evaluate(cdp, sessionId, '(' + focusLayer.toString() + ')()')).visible, 'focus changes preview while settings stay open');
        await closePanel(cdp, sessionId);
        const layer = await evaluate(cdp, sessionId, '(' + focusLayer.toString() + ')()');
        assert(layer.visible && layer.belowHeader && layer.headerUsable, level + ' shading leaves header controls usable');
        assert.equal(layer.pointerEvents, 'none');
        assert.equal(layer.filter, 'none');
        assert.equal((await readTypography(cdp, sessionId)).filter, 'none');
        layers.push(layer.gradient);
      }
      assert.notEqual(layers[0], layers[1], 'focus strengths produce distinct shading');
      await keyboard(cdp, sessionId, 'Tab', 'Tab', 9);
      await evaluate(cdp, sessionId, 'document.querySelector("[data-reading-content] a[href]").focus()');
      assert.equal((await evaluate(cdp, sessionId, '(' + focusLayer.toString() + ')()')).visible, false, 'keyboard-focused prose is not dimmed');
      await openPanel(cdp, sessionId);
      const outside = await evaluate(cdp, sessionId, '(() => { const r=document.querySelector("[data-site-brand]").getBoundingClientRect(); return {x:r.left,y:r.bottom+10}; })()');
      await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', button: 'left', clickCount: 1, ...outside }, sessionId);
      await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', button: 'left', clickCount: 1, ...outside }, sessionId);
      await waitExpression(cdp, sessionId, '!' + panelOpen, 'outside pointer dismisses settings');

      const saved = await evaluate(cdp, sessionId, 'JSON.parse(localStorage.getItem(' + JSON.stringify(preferenceKey) + '))');
      assert.deepEqual(Object.keys(saved).sort(), ['focus', 'font', 'leading', 'paragraph', 'size', 'width'], 'only presentation preferences are saved');
      await navigate(cdp, sessionId, en ? englishPath : article);
      await waitExpression(cdp, sessionId, ready, 'preferences restored after reload');
      const restored = await readTypography(cdp, sessionId);
      assert.equal(restored.size, large.size);
      assert.equal(restored.leading, relaxed.leading);
      assert.equal(restored.paragraphSpacing, relaxedParagraph.paragraphSpacing, 'paragraph choice persists');
      await openPanel(cdp, sessionId);
      assert(await evaluate(cdp, sessionId, 'document.querySelector("[data-reading-preference=focus][value=medium]").checked'));
      await evaluate(cdp, sessionId, 'document.querySelector("[data-reading-settings-reset]").click()');
      const reset = await readTypography(cdp, sessionId);
      assert.equal(reset.family, initial.family);
      assert.equal(reset.size, initial.size);
      assert.equal(reset.leading, initial.leading);
      assert.equal(reset.width, initial.width);
      assert.equal(reset.paragraphSpacing, initial.paragraphSpacing);
      assert.equal(await evaluate(cdp, sessionId, 'document.documentElement.dataset.readerFocus'), 'medium');
      await choose(cdp, sessionId, 'focus', 'off');
      await scrollFocus(cdp, sessionId, 'middle');
      await waitExpression(cdp, sessionId, focusState + '.target===0', 'explicit off remains available inside article');
      assert.equal((await evaluate(cdp, sessionId, focusState)).visible, false, 'explicit off overrides automatic focus');
      await evaluate(cdp, sessionId, 'document.querySelector("[data-reading-settings-reset]").click()');
      await closePanel(cdp, sessionId);
      await scrollFocus(cdp, sessionId, 'top');
      await viewport(cdp, sessionId, { width, height:900, mobile:width<600, touch:width<600, reduced:true });
      await waitExpression(cdp, sessionId, focusState + '.transitionDuration===0', 'reduced motion has no fade animation');
      await scrollFocus(cdp, sessionId, 'middle');
      await waitExpression(cdp, sessionId, focusState + '.opacity>=0.95', 'reduced motion still supports automatic focus');
      await scrollFocus(cdp, sessionId, 'top');
      await waitExpression(cdp, sessionId, focusState + '.opacity===0', 'reduced motion returns to clear header');
      await viewport(cdp, sessionId, { width, height:900, mobile:width<600, touch:width<600 });
      await evaluate(cdp, sessionId, 'document.querySelector("[data-reading-content]").style.setProperty("--reader-size",' + JSON.stringify(initial.size * 2 + 'px') + ')');
      const doubled = await readTypography(cdp, sessionId);
      assert.equal(doubled.size, initial.size * 2, 'reader text accepts a 200% size override');
      assert(!doubled.overflow, 'doubled reader text reflows inside its viewport');
      await evaluate(cdp, sessionId, 'document.querySelector("[data-reading-content]").style.removeProperty("--reader-size")');
      summaries.push({ language: initial.lang, viewport: width, fonts, firstFonts, warmTypographyUpdateMs: updateMs, small: small.size, large: large.size, narrow: narrow.width, wide: wide.width });
    }

    // These reports have an independent prose layout, so verify their width
    // responds to the shared setting as well as the standard article template.
    for (const path of ['/posts/ezekiel-2-1-3-11-1/', '/en/posts/ezekiel-2-1-3-11-1/']) {
      await navigate(cdp, sessionId, path);
      await waitExpression(cdp, sessionId, ready, 'report reader controls mounted');
      await choose(cdp, sessionId, 'width', 'narrow');
      const narrow = await readTypography(cdp, sessionId);
      await choose(cdp, sessionId, 'width', 'wide');
      const wide = await readTypography(cdp, sessionId);
      assert(wide.width > narrow.width + 50, 'report reading width changes: ' + path);
      assert(!narrow.overflow && !wide.overflow);
      await closePanel(cdp, sessionId);
      summaries.push({ report: path, narrow: narrow.width, wide: wide.width });
    }

    summaries.push(...await auditReadingAnchors(cdp, sessionId));
    summaries.push(...await auditDelayedReadingFont(cdp, sessionId));

    // Run real ClientRouter navigation in both directions and wait for its
    // previous view transition to finish before starting the next navigation.
    await navigate(cdp, sessionId, article);
    await waitExpression(cdp, sessionId, ready, 'Korean reader remounts');
    await choose(cdp, sessionId, 'focus', 'soft');
    await closePanel(cdp, sessionId);
    const origin = await evaluate(cdp, sessionId, 'performance.timeOrigin');
    await evaluate(cdp, sessionId, 'document.querySelector("[data-site-brand]").click()');
    await waitExpression(cdp, sessionId, 'location.pathname==="/" && !document.querySelector("[data-reading-content]") && !document.documentElement.hasAttribute("data-astro-transition") && !document.documentElement.hasAttribute("data-route-loading")', 'reader exits to Home through Astro');
    const home = await evaluate(cdp, sessionId, '(() => {const e=document.querySelector("[data-reading-focus-scrim]");return {panel:document.querySelectorAll("[data-reading-preferences]").length,shaded:!!e&&getComputedStyle(e).display!=="none",origin:performance.timeOrigin};})()');
    assert.equal(home.panel, 0);
    assert.equal(home.shaded, false);
    assert.equal(home.origin, origin);
    await evaluate(cdp, sessionId, 'document.querySelector("a[data-post-transition-slug]").click()');
    await waitExpression(cdp, sessionId, ready + ' && !document.documentElement.hasAttribute("data-astro-transition") && !document.documentElement.hasAttribute("data-route-loading")', 'next article binds fresh reader controls');
    assert.equal((await readTypography(cdp, sessionId)).panelCount, 1);
    assert.equal(await evaluate(cdp, sessionId, 'performance.timeOrigin'), origin);
    await openPanel(cdp, sessionId);
    await closePanel(cdp, sessionId);

    // Deny only this feature's storage access in an isolated next document.
    const { identifier } = await cdp.send('Page.addScriptToEvaluateOnNewDocument', { source:
      'for (const name of ["getItem","setItem","removeItem"]) { const original=Storage.prototype[name]; Storage.prototype[name]=function(key,...args) { if(key===' + JSON.stringify(preferenceKey) + ') throw new DOMException("Storage denied for reader audit","SecurityError"); return original.call(this,key,...args); }; }'
    }, sessionId);
    try {
      await navigate(cdp, sessionId, article);
      await waitExpression(cdp, sessionId, ready, 'storage denial still mounts controls');
      const withoutStorage = await readTypography(cdp, sessionId);
      await choose(cdp, sessionId, 'size', 'large');
      assert((await readTypography(cdp, sessionId)).size > withoutStorage.size, 'settings remain usable when persistence is unavailable');
      await closePanel(cdp, sessionId);
    } finally {
      await cdp.send('Page.removeScriptToEvaluateOnNewDocument', { identifier }, sessionId);
    }
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: true }, sessionId);
    await navigate(cdp, sessionId, '/');
    await evaluate(cdp, sessionId, 'document.fonts.ready.then(() => true)');
    const homeFonts = await evaluate(cdp, sessionId, '(' + fontResources.toString() + ')()');
    assert.equal(homeFonts.reader, 0, 'cold Home downloads only its own typography');
    summaries.push({ coldHomeFonts: homeFonts });
    console.log('browser-smoke: PASS reading preferences ' + JSON.stringify(summaries));
    return summaries;
  } catch (error) {
    const state = await evaluate(cdp, sessionId, '({path:location.pathname,active:document.activeElement?.outerHTML.slice(0,180),panelOpen:document.querySelector("[data-reading-preferences]")?.matches(":popover-open"),font:document.documentElement.dataset.readerFont,size:document.documentElement.dataset.readerSize,focus:document.documentElement.dataset.readerFocus})').catch(() => null);
    console.error('Reading preferences failure state', state);
    throw error;
  } finally {
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: false }, sessionId);
    await navigate(cdp, sessionId, '/');
    await evaluate(cdp, sessionId, previous === null
      ? 'localStorage.removeItem(' + JSON.stringify(preferenceKey) + ')'
      : 'localStorage.setItem(' + JSON.stringify(preferenceKey) + ',' + JSON.stringify(previous) + ')');
  }
}
