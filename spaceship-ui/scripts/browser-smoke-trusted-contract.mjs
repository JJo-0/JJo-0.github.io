import assert from 'node:assert/strict';

export const TRUSTED_INTERACTION_GROUPS = Object.freeze({
  'trusted-links-home-about': Object.freeze({ routes: ['/', '/about'], auxiliary: [] }),
  'trusted-links-research-posts': Object.freeze({
    routes: ['/research', '/posts'], auxiliary: ['search', 'theme', 'about-typography'],
  }),
});
export const TRUSTED_INTERACTION_PHASE_IDS = Object.freeze(Object.keys(TRUSTED_INTERACTION_GROUPS));
export const TRUSTED_INTERACTION_ROUTES = Object.freeze(['/', '/research', '/about', '/posts']);

function unique(values, label) {
  assert(Array.isArray(values) && values.every(value => typeof value === 'string' && value.length > 0),
    `${label}: expected non-empty string IDs`);
  assert.equal(new Set(values).size, values.length, `${label}: duplicate IDs`);
}

function sameIds(actual, expected, label) {
  unique(actual, label);
  unique(expected, `${label} inventory`);
  assert.deepEqual([...actual].sort(), [...expected].sort(), `${label}: missing, extra, or wrongly assigned coverage`);
}

export function trustedLinkId(route, link) {
  return JSON.stringify([route, link.href, link.text, link.aria, link.region, link.ordinal]);
}

// Recompute expected coverage from the complete visible DOM inventory. A
// receipt cannot omit an eligible case from both its expected and passed lists.
// In particular, archive HEAD probes and representatives include moving graph
// nodes, just as the original route audit did.
export function trustedRoutePlan(route, inventory, baseUrl, documentUrl = new URL(route, baseUrl).href) {
  assert(TRUSTED_INTERACTION_ROUTES.includes(route), `Unknown trusted route: ${route}`);
  assert(Array.isArray(inventory), `${route}: missing DOM inventory`);
  const origin = new URL(baseUrl).origin;
  const document = new URL(documentUrl);
  assert.equal(document.origin, origin, `${route}: inventory origin mismatch`);
  assert.equal(document.pathname.replace(/\/+$/, '') || '/', route, `${route}: inventory route mismatch`);
  const internalEntries = [];
  const linkIds = [];

  for (const [index, link] of inventory.entries()) {
    assert(link && typeof link === 'object', `${route}: invalid inventory entry`);
    for (const field of ['href', 'text', 'aria', 'region', 'absolute', 'target', 'rel']) {
      assert.equal(typeof link[field], 'string', `${route}: invalid ${field}`);
    }
    for (const field of ['download', 'movingGraph', 'homeSemantic']) {
      assert.equal(typeof link[field], 'boolean', `${route}: invalid ${field}`);
    }
    assert(Number.isSafeInteger(link.ordinal) && link.ordinal >= 0, `${route}: invalid link ordinal`);
    const label = `${route} ${link.region}:${link.text || link.aria || link.href || index}`;
    assert.ok(link.href, `${label}: empty href`);
    assert.equal(/^javascript:/i.test(link.href), false, `${label}: javascript URL`);
    const expected = new URL(link.absolute);
    assert.equal(expected.href, new URL(link.href, documentUrl).href, `${label}: inventory URL mismatch`);
    const id = trustedLinkId(route, link);
    linkIds.push(id);
    const http = expected.protocol === 'http:' || expected.protocol === 'https:';
    const internal = http && expected.origin === origin && !link.download &&
      (!link.target || link.target === '_self');
    if (!internal) {
      if (http && expected.origin !== origin) {
        assert.equal(link.target, '_blank', `${label}: external target`);
        assert.match(link.rel, /noopener|noreferrer/, `${label}: external rel`);
      } else if (http && link.target === '_blank') {
        assert.match(link.rel, /noopener|noreferrer/, `${label}: target blank rel`);
      }
      continue;
    }
    if (expected.pathname === '/') {
      assert.equal(link.homeSemantic, true, `${label}: unexpected Home target`);
    }
    internalEntries.push({ id, link, label, expected });
  }
  unique(linkIds, `${route} DOM inventory`);

  if (route !== '/posts') {
    return { linkIds, clickEntries: internalEntries.filter(({ link }) => !link.movingGraph), headTargets: [] };
  }
  const headTargets = [...new Set(internalEntries.map(({ expected }) => {
    const target = new URL(expected.href);
    target.hash = '';
    return target.href;
  }))];
  const representatives = [
    internalEntries.find(({ expected }) => expected.pathname === '/'),
    internalEntries.find(({ expected }) => expected.pathname === '/research'),
    internalEntries.find(({ expected }) => expected.pathname === '/posts' && Boolean(expected.hash)),
    internalEntries.find(({ expected }) => expected.pathname.startsWith('/posts/tag/')),
    internalEntries.find(({ expected }) => expected.pathname.startsWith('/posts/') &&
      !expected.pathname.startsWith('/posts/tag/')),
  ].filter(Boolean);
  const clickEntries = [];
  const seen = new Set();
  for (const entry of representatives) {
    const key = `${entry.expected.pathname}${entry.expected.search}${entry.expected.hash}`;
    if (seen.has(key)) continue;
    seen.add(key);
    clickEntries.push(entry);
  }
  assert.ok(clickEntries.length >= 4, `/posts: too few representative trusted targets: ${clickEntries.length}`);
  return { linkIds, clickEntries, headTargets };
}

export function validateTrustedInteractionEvidence(evidence, expectedPhaseIds = TRUSTED_INTERACTION_PHASE_IDS) {
  unique(expectedPhaseIds, 'Trusted phase plan');
  assert(expectedPhaseIds.every(id => Object.hasOwn(TRUSTED_INTERACTION_GROUPS, id)), 'Unknown trusted phase plan');
  assert(Array.isArray(evidence), 'Missing trusted interaction evidence');
  sameIds(evidence.map(item => item?.phaseId), expectedPhaseIds, 'Trusted phases');
  const routes = [];
  const auxiliary = [];
  const completedClicks = [];
  const origins = [];
  let headTargetCount = 0;
  for (const item of evidence) {
    assert.equal(item.schemaVersion, 1, 'Unknown trusted evidence schema');
    const group = TRUSTED_INTERACTION_GROUPS[item.phaseId];
    assert(Array.isArray(item.routes), `${item.phaseId}: missing route evidence`);
    sameIds(item.routes.map(result => result?.route), group.routes, `${item.phaseId} routes`);
    sameIds(item.auxiliaryCaseIds, group.auxiliary, `${item.phaseId} auxiliary cases`);
    auxiliary.push(...item.auxiliaryCaseIds);
    let phaseClickCount = 0;
    for (const result of item.routes) {
      assert.equal(typeof result.baseUrl, 'string', `${result.route}: missing base URL`);
      assert.equal(typeof result.documentUrl, 'string', `${result.route}: missing document URL`);
      const plan = trustedRoutePlan(result.route, result.inventory, result.baseUrl, result.documentUrl);
      const expectedClickIds = plan.clickEntries.map(entry => entry.id);
      sameIds(result.checkedLinkIds, plan.linkIds, `${result.route} checked links`);
      sameIds(result.expectedClickIds, expectedClickIds, `${result.route} expected clicks`);
      sameIds(result.completedClickIds, expectedClickIds, `${result.route} completed clicks`);
      assert.equal(result.clickCount, expectedClickIds.length, `${result.route}: incorrect click count`);
      sameIds(result.expectedHeadTargets, plan.headTargets, `${result.route} expected HEAD targets`);
      assert(Array.isArray(result.completedHeadTargets), `${result.route}: missing HEAD results`);
      sameIds(result.completedHeadTargets.map(target => target?.url), plan.headTargets,
        `${result.route} completed HEAD targets`);
      for (const target of result.completedHeadTargets) {
        assert(target.ok === true && Number.isInteger(target.status) && target.status >= 200 && target.status < 300,
          `${result.route}: unsuccessful HEAD target ${target.url}`);
      }
      routes.push(result.route);
      origins.push(new URL(result.baseUrl).origin);
      completedClicks.push(...result.completedClickIds);
      phaseClickCount += result.clickCount;
      headTargetCount += plan.headTargets.length;
    }
    assert.equal(item.clickCount, phaseClickCount, `${item.phaseId}: incorrect aggregate click count`);
  }
  unique(routes, 'Trusted route union');
  unique(auxiliary, 'Trusted auxiliary union');
  unique(completedClicks, 'Trusted click union');
  assert(new Set(origins).size <= 1, 'Trusted routes used different site origins');
  if (expectedPhaseIds.length === TRUSTED_INTERACTION_PHASE_IDS.length) {
    sameIds(routes, TRUSTED_INTERACTION_ROUTES, 'Complete trusted route union');
    sameIds(auxiliary, ['search', 'theme', 'about-typography'], 'Complete trusted auxiliary union');
    // The original minimum counts only route activations, not Search or Theme
    // pointer events. Partial shards cannot independently satisfy this gate.
    assert.ok(completedClicks.length >= 30, `too few internal controls audited: ${completedClicks.length}`);
  }
  return { routeCount: routes.length, auxiliaryCount: auxiliary.length,
    clickCount: completedClicks.length, headTargetCount };
}
