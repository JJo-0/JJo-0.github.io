import assert from 'node:assert/strict';
import {
  BASE,
  evaluate,
  navigate,
  pathnameEqualsExpression,
  poll,
  TIMEOUT,
  viewport,
  waitExpression,
} from './browser-smoke-harness.mjs';
import { TRUSTED_INTERACTION_GROUPS, TRUSTED_INTERACTION_ROUTES,
  trustedRoutePlan, validateTrustedInteractionEvidence } from './browser-smoke-trusted-contract.mjs';

export const DESTINATION_TIMEOUT = TIMEOUT;

const NORMALIZE = `(value) => (value || '').replace(/\\s+/g, ' ').trim()`;
const REGION = `(anchor) => {
  if (anchor.closest('[aria-label="Breadcrumb"]')) return 'breadcrumb';
  const nav = anchor.closest('nav');
  if (nav) return 'nav:' + (nav.getAttribute('aria-label') || 'unlabelled');
  if (anchor.closest('header')) return 'header';
  if (anchor.closest('footer')) return 'footer';
  if (anchor.closest('aside')) return 'aside';
  if (anchor.closest('main')) return 'main';
  return 'other';
}`;
const VISIBLE = `(node) => {
  if (!node || node.closest('.sr-only, [hidden], [aria-hidden="true"]')) return false;
  const style = getComputedStyle(node);
  const rect = node.getBoundingClientRect();
  return style.display !== 'none' && style.visibility !== 'hidden' &&
    Number(style.opacity) > 0 && rect.width > 1 && rect.height > 1;
}`;

const INVENTORY = `(() => {
  const normalize = ${NORMALIZE};
  const regionOf = ${REGION};
  const visible = ${VISIBLE};
  const all = [...document.querySelectorAll('a[href]')]
    .filter((node) => !(node instanceof SVGAElement));
  const shown = all.filter(visible);

  return shown.map((anchor) => {
    const href = anchor.getAttribute('href');
    const text = normalize(anchor.textContent);
    const aria = anchor.getAttribute('aria-label') || '';
    const region = regionOf(anchor);
    const matches = all.filter((candidate) =>
      candidate.getAttribute('href') === href &&
      normalize(candidate.textContent) === text &&
      (candidate.getAttribute('aria-label') || '') === aria &&
      regionOf(candidate) === region
    );
    return {
      href,
      text,
      aria,
      region,
      ordinal: matches.indexOf(anchor),
      absolute: new URL(href, location.href).href,
      target: anchor.getAttribute('target') || '',
      rel: anchor.getAttribute('rel') || '',
      download: anchor.hasAttribute('download'),
      movingGraph: anchor.hasAttribute('data-post-graph-node'),
      homeSemantic: anchor.hasAttribute('data-site-brand') ||
        anchor.closest('[aria-label="Breadcrumb"]') !== null ||
        /\\bhome\\b|park\\s*jiho/i.test(text + ' ' + aria),
    };
  });
})()`;

function identitySource(link) {
  return `
    const normalize = ${NORMALIZE};
    const regionOf = ${REGION};
    const matches = [...document.querySelectorAll('a[href]')]
      .filter((node) => !(node instanceof SVGAElement))
      .filter((candidate) =>
        candidate.getAttribute('href') === ${JSON.stringify(link.href)} &&
        normalize(candidate.textContent) === ${JSON.stringify(link.text)} &&
        (candidate.getAttribute('aria-label') || '') === ${JSON.stringify(link.aria)} &&
        regionOf(candidate) === ${JSON.stringify(link.region)}
      );
    const target = matches[${link.ordinal}];
  `;
}

function stablePointExpression(link) {
  return `(async () => {
    ${identitySource(link)}
    if (!target) return null;

    const root = document.documentElement;
    const body = document.body;
    const previousRootBehavior = root.style.scrollBehavior;
    const previousBodyBehavior = body.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    body.style.scrollBehavior = 'auto';

    const initial = target.getBoundingClientRect();
    const absoluteTop = scrollY + initial.top;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - innerHeight);
    const desired = Math.min(maxScroll, Math.max(0, absoluteTop - innerHeight / 2 + initial.height / 2));
    scrollTo({ top: desired, left: 0, behavior: 'instant' });
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

    root.style.scrollBehavior = previousRootBehavior;
    body.style.scrollBehavior = previousBodyBehavior;

    const rect = target.getBoundingClientRect();
    if (rect.width <= 1 || rect.height <= 1) return null;
    const insetX = Math.min(24, Math.max(4, rect.width * 0.2));
    const insetY = Math.min(24, Math.max(4, rect.height * 0.2));
    const candidates = [
      { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
      { x: rect.left + insetX, y: rect.top + insetY },
      { x: rect.right - insetX, y: rect.top + insetY },
      { x: rect.left + insetX, y: rect.bottom - insetY },
      { x: rect.right - insetX, y: rect.bottom - insetY },
    ].filter((point) =>
      point.x >= 0 && point.x < innerWidth && point.y >= 0 && point.y < innerHeight
    );

    for (const point of candidates) {
      const hit = document.elementFromPoint(point.x, point.y);
      if (hit && (hit === target || target.contains(hit))) {
        return {
          ...point,
          hitTag: hit.tagName,
          hitText: (hit.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 80),
          targetRect: { left: rect.left, top: rect.top, width: rect.width, height: rect.height },
        };
      }
    }

    return {
      blocked: true,
      targetRect: { left: rect.left, top: rect.top, width: rect.width, height: rect.height },
      hits: candidates.map((point) => {
        const hit = document.elementFromPoint(point.x, point.y);
        return {
          ...point,
          tag: hit?.tagName || null,
          text: (hit?.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 80),
        };
      }),
    };
  })()`;
}

async function trustedClick(cdp, sessionId, pointExpression, label) {
  const point = await poll(
    () => evaluate(cdp, sessionId, pointExpression),
    `${label} hit-test`,
    20_000,
    (point) => point && !point.blocked,
  );
  assert.ok(Number.isFinite(point?.x) && Number.isFinite(point?.y), `${label}: invalid point`);

  await cdp.send(
    'Input.dispatchMouseEvent',
    { type: 'mouseMoved', x: point.x, y: point.y, button: 'none', pointerType: 'mouse' },
    sessionId,
  );
  await cdp.send(
    'Input.dispatchMouseEvent',
    {
      type: 'mousePressed',
      x: point.x,
      y: point.y,
      button: 'left',
      buttons: 1,
      clickCount: 1,
      pointerType: 'mouse',
    },
    sessionId,
  );
  await cdp.send(
    'Input.dispatchMouseEvent',
    {
      type: 'mouseReleased',
      x: point.x,
      y: point.y,
      button: 'left',
      buttons: 0,
      clickCount: 1,
      pointerType: 'mouse',
    },
    sessionId,
  );
  return point;
}

export async function expectUrl(cdp, sessionId, expected, label, timeout = DESTINATION_TIMEOUT) {
  try {
    await waitExpression(
      cdp,
      sessionId,
      `location.origin === ${JSON.stringify(expected.origin)} &&
       ${pathnameEqualsExpression(expected.pathname)} &&
       location.search === ${JSON.stringify(expected.search)} &&
       location.hash === ${JSON.stringify(expected.hash)}`,
      label,
      timeout,
    );
  } catch (error) {
    const diagnostic = await evaluate(cdp, sessionId, `({
      actual: location.pathname + location.search + location.hash,
      href: location.href,
      activeText: (document.activeElement?.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 120),
      activeHref: document.activeElement?.getAttribute?.('href') || null,
      readyState: document.readyState,
      routeLoading: document.documentElement.hasAttribute('data-route-loading'),
    })`);
    throw new Error(`${label}: ${error.message}; diagnostic=${JSON.stringify(diagnostic)}`);
  }
}

async function probeInternalTargets(targets, route) {
  const completed = [];
  for (let offset = 0; offset < targets.length; offset += 8) {
    const batch = targets.slice(offset, offset + 8);
    const results = await Promise.all(
      batch.map(async (url) => {
        try {
          const response = await fetch(url, { method: 'HEAD', redirect: 'follow' });
          return { url, status: response.status, ok: response.ok };
        } catch (error) {
          return { url, status: 0, ok: false, error: error instanceof Error ? error.message : String(error) };
        }
      }),
    );
    for (const result of results) {
      assert.equal(
        result.ok,
        true,
        `${route}: unreachable internal target ${result.url}; status=${result.status}; error=${result.error || 'none'}`,
      );
      completed.push(result);
    }
  }
  return completed;
}

async function validateClickedDestination(cdp, sessionId, route, entry) {
  await navigate(cdp, sessionId, route);
  // Archive cards may live inside collapsed native series disclosures. Activate
  // the outermost closed summary using a real pointer before testing the link.
  // Do not silently omit these destinations or bypass their hit-test.
  for (let depth = 0; depth < 4; depth += 1) {
    const hasClosedParent = await evaluate(cdp, sessionId, `(() => {
      ${identitySource(entry.link)}
      return Boolean(target?.closest('details:not([open])'));
    })()`);
    if (!hasClosedParent) break;
    await trustedClick(cdp, sessionId, `(async () => {
      ${identitySource(entry.link)}
      let disclosure = target?.closest('details:not([open])');
      while (disclosure?.parentElement?.closest('details:not([open])')) {
        disclosure = disclosure.parentElement.closest('details:not([open])');
      }
      const summary = disclosure?.querySelector(':scope > summary');
      if (!summary) return null;
      summary.scrollIntoView({ block: 'center', behavior: 'instant' });
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const rect = summary.getBoundingClientRect();
      const point = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
      const hit = document.elementFromPoint(point.x, point.y);
      if (!hit || (hit !== summary && !summary.contains(hit))) return { blocked: true };
      return point;
    })()`, `${entry.label} series disclosure`);
  }
  await trustedClick(cdp, sessionId, stablePointExpression(entry.link), entry.label);
  await expectUrl(cdp, sessionId, entry.expected, `${entry.label} destination`);

  if (entry.expected.hash) {
    const targetId = decodeURIComponent(entry.expected.hash.slice(1));
    await waitExpression(
      cdp,
      sessionId,
      `Boolean(document.getElementById(${JSON.stringify(targetId)}))`,
      `${entry.label}: hash target ready`,
      DESTINATION_TIMEOUT,
    );
  }
}

async function auditRoute(cdp, sessionId, route) {
  await navigate(cdp, sessionId, route);
  const snapshot = await evaluate(cdp, sessionId, `({ url: location.href, links: ${INVENTORY} })`);
  const plan = trustedRoutePlan(route, snapshot.links, BASE, snapshot.url);
  const evidence = {
    route, baseUrl: BASE, documentUrl: snapshot.url, inventory: snapshot.links,
    checkedLinkIds: plan.linkIds,
    expectedClickIds: plan.clickEntries.map(entry => entry.id), completedClickIds: [],
    expectedHeadTargets: plan.headTargets, completedHeadTargets: [], clickCount: 0,
  };
  // Core routes still activate every non-moving internal control. The archive
  // still probes every internal target (including moving graph links), then
  // activates the same representative route families selected from that list.
  if (route === '/posts') {
    evidence.completedHeadTargets = await probeInternalTargets(plan.headTargets, route);
  }
  for (const entry of plan.clickEntries) {
    await validateClickedDestination(cdp, sessionId, route, entry);
    evidence.completedClickIds.push(entry.id);
    evidence.clickCount += 1;
  }
  if (route === '/posts') {
    console.log(
      `browser-smoke: PASS ${route} link integrity (${evidence.completedHeadTargets.length} HEAD targets; ${evidence.clickCount} representative trusted clicks)`,
    );
  } else {
    console.log(`browser-smoke: PASS ${route} stable trusted-link routing (${evidence.clickCount} internal clicks)`);
  }
  return evidence;
}

function selectorPoint(selectorExpression) {
  return `(async () => {
    const target = ${selectorExpression};
    if (!target) return null;
    const rect = target.getBoundingClientRect();
    const point = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    const hit = document.elementFromPoint(point.x, point.y);
    if (!hit || (hit !== target && !target.contains(hit))) {
      return { blocked: true, tag: hit?.tagName || null };
    }
    return point;
  })()`;
}

async function auditSearch(cdp, sessionId) {
  await navigate(cdp, sessionId, '/');
  await trustedClick(
    cdp,
    sessionId,
    selectorPoint(`document.querySelector('button[aria-label="Search"]')`),
    'Search button',
  );
  await waitExpression(
    cdp,
    sessionId,
    `Boolean(document.querySelector('input[placeholder^="Search post"]'))`,
    'search dialog open',
  );
  assert.equal(await evaluate(cdp, sessionId, `location.pathname`), '/');

  await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape' }, sessionId);
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape' }, sessionId);
  await waitExpression(
    cdp,
    sessionId,
    `!document.querySelector('input[placeholder^="Search post"]')`,
    'search dialog Escape close',
  );

  await trustedClick(
    cdp,
    sessionId,
    selectorPoint(`document.querySelector('button[aria-label="Search"]')`),
    'Search button reopen',
  );
  const sample = await evaluate(
    cdp,
    sessionId,
    `fetch('/api/search.json').then((response) => response.json()).then((items) => ({
      id: items[0].id,
      title: items[0].data.title,
    }))`,
  );
  assert.ok(sample?.id && sample?.title, 'search API returned no auditable item');
  await waitExpression(
    cdp,
    sessionId,
    `Boolean(document.querySelector('input[placeholder^="Search post"]'))`,
    'search dialog reopen',
  );
  await evaluate(cdp, sessionId, `(() => {
    const input = document.querySelector('input[placeholder^="Search post"]');
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    setter.call(input, ${JSON.stringify(sample.title)});
    input.dispatchEvent(new InputEvent('input', {
      bubbles: true,
      inputType: 'insertText',
      data: ${JSON.stringify(sample.title)},
    }));
  })()`);

  const href = `/posts/${sample.id}`;
  await trustedClick(
    cdp,
    sessionId,
    selectorPoint(`document.querySelector(${JSON.stringify(`[data-search-dialog] a[href="${href}"]`)})`),
    'Search result',
  );
  await expectUrl(cdp, sessionId, new URL(href, BASE), 'search result destination');
  assert.notEqual(await evaluate(cdp, sessionId, `location.pathname`), '/');
  console.log('browser-smoke: PASS Search open/Escape/result trusted routing');
}

async function auditTheme(cdp, sessionId) {
  await navigate(cdp, sessionId, '/about');
  for (const name of ['Dark', 'Light', 'System']) {
    await trustedClick(
      cdp,
      sessionId,
      selectorPoint(`document.querySelector('button[aria-label="Theme Menu"]')`),
      `Theme menu ${name}`,
    );
    await trustedClick(
      cdp,
      sessionId,
      selectorPoint(
        `[...document.querySelectorAll('button')]
          .find((button) => button.textContent.trim() === ${JSON.stringify(name)})`,
      ),
      `Theme ${name}`,
    );
    await waitExpression(
      cdp,
      sessionId,
      `localStorage.getItem('theme') === ${JSON.stringify(name.toLowerCase())}`,
      `theme ${name}`,
    );
    assert.equal(await evaluate(cdp, sessionId, `location.pathname`), '/about');
    assert.equal(
      await evaluate(cdp, sessionId, `document.documentElement.classList.contains('dark')`),
      name === 'Dark',
    );
  }
  console.log('browser-smoke: PASS Theme trusted clicks preserve About route');
}

async function auditAboutFont(cdp, sessionId) {
  await navigate(cdp, sessionId, '/about');
  const metrics = await waitExpression(
    cdp,
    sessionId,
    `document.fonts.ready.then(() => {
      const title = document.querySelector('[data-about-title]');
      const content = document.querySelector('[data-about-content]');
      const paragraph = content?.querySelector('p');
      const heading = content?.querySelector('h2');
      if (!title || !content || !paragraph || !heading) return null;
      const nodes = [title, content, paragraph, heading];
      return {
        families: nodes.map((node) => getComputedStyle(node).fontFamily),
        weight: Number(getComputedStyle(title).fontWeight),
        overflow: document.documentElement.scrollWidth > innerWidth + 1,
      };
    })`,
    'About typography metrics',
  );
  const [titleFamily, contentFamily, paragraphFamily, headingFamily] = metrics.families;
  assert.equal(titleFamily, headingFamily, `editorial fonts diverged: ${metrics.families.join(' | ')}`);
  assert.equal(contentFamily, paragraphFamily, `reading fonts diverged: ${metrics.families.join(' | ')}`);
  assert.notEqual(titleFamily, contentFamily, `editorial/reading fonts collapsed: ${titleFamily}`);
  assert.match(titleFamily, /Iowan Old Style|Noto Serif KR|Nanum Myeongjo|Georgia/i);
  assert.match(contentFamily, /Noto Sans KR|Apple SD Gothic Neo|Malgun Gothic/i);
  assert.ok(metrics.weight >= 700);
  assert.equal(metrics.overflow, false);
  console.log(`browser-smoke: PASS About editorial/reading typography (${titleFamily} | ${contentFamily})`);
}

const AUXILIARY_AUDITS = { search: auditSearch, theme: auditTheme, 'about-typography': auditAboutFont };

export async function auditInteractionGroup(cdp, sessionId, phaseId) {
  assert(Object.hasOwn(TRUSTED_INTERACTION_GROUPS, phaseId), `Unknown trusted interaction group: ${phaseId}`);
  const group = TRUSTED_INTERACTION_GROUPS[phaseId];
  await viewport(cdp, sessionId, { width: 1440, height: 900 });
  const evidence = { schemaVersion: 1, phaseId, routes: [], auxiliaryCaseIds: [], clickCount: 0 };
  for (const route of group.routes) {
    const result = await auditRoute(cdp, sessionId, route);
    evidence.routes.push(result);
    evidence.clickCount += result.clickCount;
  }
  for (const id of group.auxiliary) {
    await AUXILIARY_AUDITS[id](cdp, sessionId);
    evidence.auxiliaryCaseIds.push(id);
  }
  validateTrustedInteractionEvidence([evidence], [phaseId]);
  return evidence;
}

// Retain the public, complete audit and its original route/auxiliary order for
// callers outside the shard runner. The shard runner uses independent targets.
export async function auditInteractions(cdp, sessionId) {
  await viewport(cdp, sessionId, { width: 1440, height: 900 });
  const routes = [];
  for (const route of TRUSTED_INTERACTION_ROUTES) routes.push(await auditRoute(cdp, sessionId, route));
  const clicks = routes.reduce((sum, result) => sum + result.clickCount, 0);
  assert.ok(clicks >= 30, `too few internal controls audited: ${clicks}`);
  const auxiliaryCaseIds = [];
  for (const [id, audit] of Object.entries(AUXILIARY_AUDITS)) {
    await audit(cdp, sessionId);
    auxiliaryCaseIds.push(id);
  }
  validateTrustedInteractionEvidence(Object.entries(TRUSTED_INTERACTION_GROUPS).map(([phaseId, group]) => {
    const selected = routes.filter(result => group.routes.includes(result.route));
    return { schemaVersion: 1, phaseId, routes: selected,
      auxiliaryCaseIds: auxiliaryCaseIds.filter(id => group.auxiliary.includes(id)),
      clickCount: selected.reduce((sum, result) => sum + result.clickCount, 0) };
  }));
  return clicks;
}
