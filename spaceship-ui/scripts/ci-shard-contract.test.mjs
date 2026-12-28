import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { createShardRecorder, ENGLISH_CORE_PAIR_WEIGHT, englishCoreCaseIds, englishPairShards, englishShardPlan, readShardConfig,
  SMOKE_PHASE_IDS, smokeShardPlan, sourceSha, validateShardReceipts } from './ci-shard-contract.mjs';
import { TRUSTED_INTERACTION_GROUPS, TRUSTED_INTERACTION_PHASE_IDS,
  trustedLinkId, trustedRoutePlan, validateTrustedInteractionEvidence } from './browser-smoke-trusted-contract.mjs';

const fixture = { pairs: Array.from({ length: 248 }, (_, index) => ({ koSlug: `ko-${index}`, enSlug: `en-${index}` })) };
const head = 'a'.repeat(40);
const baseUrl = 'https://example.test';
function linkFixture(route, href, index, overrides = {}) {
  return { href, text: `Link ${index}`, aria: '', region: 'main', ordinal: 0,
    absolute: new URL(href, new URL(route, baseUrl)).href, target: '', rel: '',
    download: false, movingGraph: false, homeSemantic: href === '/', ...overrides };
}
function routeEvidence(route, count = 10) {
  const hrefs = route === '/posts'
    ? ['/', '/research', '/posts#series', '/posts/tag/ai', '/posts/article']
    : Array.from({ length: count }, (_, index) => `/posts/article-${index}`);
  const inventory = hrefs.map((href, index) => linkFixture(route, href, index));
  const documentUrl = new URL(route, baseUrl).href;
  const plan = trustedRoutePlan(route, inventory, baseUrl, documentUrl);
  return { route, baseUrl, documentUrl, inventory, checkedLinkIds: plan.linkIds,
    expectedClickIds: plan.clickEntries.map(entry => entry.id),
    completedClickIds: plan.clickEntries.map(entry => entry.id), clickCount: plan.clickEntries.length,
    expectedHeadTargets: plan.headTargets,
    completedHeadTargets: plan.headTargets.map(url => ({ url, status: 200, ok: true })) };
}
function interactionEvidence(phaseId, count = 10) {
  const group = TRUSTED_INTERACTION_GROUPS[phaseId];
  const routes = group.routes.map(route => routeEvidence(route, count));
  return { schemaVersion: 1, phaseId, routes, auxiliaryCaseIds: [...group.auxiliary],
    clickCount: routes.reduce((sum, route) => sum + route.clickCount, 0) };
}
function receiptsFor(suite, plan) {
  return plan.map((ids, index) => ({ schemaVersion: 1, suite, sourceSha: head,
    runId: '123', runAttempt: '1', shard: { index, total: plan.length },
    expectedCount: ids.length, completedCaseIds: [...ids], status: 'passed',
    ...(suite === 'smoke' ? { trustedInteractions: ids.filter(id => TRUSTED_INTERACTION_PHASE_IDS.includes(id))
      .map(id => interactionEvidence(id)) } : {}) }));
}

test('shard settings are opt-in and reject partial, ambiguous, and out-of-range input', () => {
  assert.deepEqual(readShardConfig({}), { index: 0, total: 1, enabled: false });
  assert.deepEqual(readShardConfig({ JJO_CI_SHARD_INDEX: '3', JJO_CI_SHARD_TOTAL: '4' }), { index: 3, total: 4, enabled: true });
  for (const [index, total] of [[undefined, '4'], ['0', undefined], ['', '4'], ['-1', '4'], ['0', '0'], ['4', '4'], ['01', '4'], ['1.0', '4'], ['1e0', '4'], ['0', '65'], [' 0', '4']]) {
    assert.throws(() => readShardConfig({ ...(index === undefined ? {} : { JJO_CI_SHARD_INDEX: index }), ...(total === undefined ? {} : { JJO_CI_SHARD_TOTAL: total }) }));
  }
});

test('four English shards preserve every article/theme/viewport and round trip; core remains once', () => {
  const plan = englishShardPlan(fixture, 4);
  assert.deepEqual([...plan.flat()].sort(), [...englishShardPlan(fixture, 1)[0]].sort());
  assert.equal(plan.flat().filter(id => id.startsWith('article:')).length, 248 * 2 * 2);
  assert.equal(plan.flat().filter(id => id.startsWith('roundtrip:')).length, 248 * 2);
  assert.deepEqual(plan[0].filter(id => id.startsWith('core:')), englishCoreCaseIds());
  assert(plan.slice(1).every(ids => ids.every(id => !id.startsWith('core:'))));
  assert.equal(new Set(plan.flat()).size, plan.flat().length);
  assert.throws(() => englishShardPlan({ pairs: [fixture.pairs[0], fixture.pairs[0]] }, 2));
});

test('the shard with the core checks gets fewer pairs, so all English shards have equal work', () => {
  for (const total of [2, 4, 6]) {
    const shards = englishPairShards(fixture.pairs, total);
    const work = Array.from({ length: total }, (_, index) =>
      shards.filter(shard => shard === index).length + (index === 0 ? ENGLISH_CORE_PAIR_WEIGHT : 0));
    assert(Math.max(...work) - Math.min(...work) <= 1, JSON.stringify(work));
    englishShardPlan(fixture, total).forEach((ids, index) => assert.equal(
      ids.filter(id => id.startsWith('roundtrip:')).length, 2 * shards.filter(shard => shard === index).length));
  }
  assert.deepEqual(new Set(englishPairShards(fixture.pairs, 1)), new Set([0]));
});

test('all supported smoke shard counts cover the twelve phases exactly once', () => {
  for (let total = 1; total <= 5; total += 1) {
    const plan = smokeShardPlan(total);
    assert(plan.every(ids => ids.length > 0));
    assert.deepEqual([...plan.flat()].sort(), [...SMOKE_PHASE_IDS].sort());
    assert.equal(new Set(plan.flat()).size, 12);
  }
  assert.throws(() => smokeShardPlan(6));
});

test('long Home and Research routes run on different shards while all trusted cases remain once', () => {
  const plan = smokeShardPlan(5);
  assert.deepEqual(plan[2], ['acts-studies', 'trusted-links-research-posts']);
  assert.deepEqual(plan[4], ['analytics', 'trusted-links-home-about']);
  const result = validateShardReceipts({ suite: 'smoke', plan, receipts: receiptsFor('smoke', plan), head });
  assert.deepEqual(result.trustedInteractions,
    { routeCount: 4, auxiliaryCount: 3, clickCount: 35, headTargetCount: 5 });
  for (let total = 1; total <= 5; total += 1) {
    const combined = smokeShardPlan(total);
    assert.equal(validateShardReceipts({ suite: 'smoke', plan: combined,
      receipts: receiptsFor('smoke', combined), head }).trustedInteractions.clickCount, 35);
  }
});

test('trusted coverage derives archive HEAD and representatives from the complete inventory', () => {
  const route = '/posts';
  const inventory = [
    linkFixture(route, '/', 0),
    linkFixture(route, '/research', 1),
    linkFixture(route, '/posts#first', 2),
    linkFixture(route, '/posts/tag/ai', 3),
    linkFixture(route, '/posts/article?edition=en#first', 4, { movingGraph: true }),
    linkFixture(route, '/posts/article?edition=en#second', 5),
    linkFixture(route, '/posts/article?edition=ko#first', 6),
    linkFixture(route, '/posts/extra', 7),
    linkFixture(route, '/download.pdf', 8, { download: true }),
    linkFixture(route, 'https://external.test/paper', 9, { target: '_blank', rel: 'noopener' }),
    linkFixture(route, '/posts/new-tab', 10, { target: '_blank', rel: 'noreferrer' }),
  ];
  const plan = trustedRoutePlan(route, inventory, baseUrl);
  assert.deepEqual(plan.clickEntries.map(entry => entry.link.href),
    ['/', '/research', '/posts#first', '/posts/tag/ai', '/posts/article?edition=en#first']);
  assert.deepEqual(plan.headTargets, ['/', '/research', '/posts', '/posts/tag/ai',
    '/posts/article?edition=en', '/posts/article?edition=ko', '/posts/extra'].map(href => `${baseUrl}${href}`));
  assert.equal(plan.linkIds.length, inventory.length);
  const coreInventory = inventory.map(link => ({ ...link }));
  assert(!trustedRoutePlan('/research', coreInventory, baseUrl).clickEntries.some(entry => entry.link.movingGraph),
    'moving core-route nodes keep their separate graph audit coverage');
  const duplicate = linkFixture('/', '/posts/same', 0);
  assert.throws(() => trustedRoutePlan('/', [duplicate, duplicate], baseUrl), /duplicate/);
  const distinct = { ...duplicate, ordinal: 1 };
  assert.notEqual(trustedLinkId('/', duplicate), trustedLinkId('/', distinct));
  assert.equal(trustedRoutePlan('/', [duplicate, distinct], baseUrl).clickEntries.length, 2);
  const unsafe = structuredClone(inventory); unsafe[9].rel = '';
  assert.throws(() => trustedRoutePlan(route, unsafe, baseUrl), /external rel/);
});

test('trusted aggregation rejects incomplete phases and paired omissions against DOM inventories', () => {
  const plan = smokeShardPlan(5);
  const mutations = [
    receipts => { delete receipts[4].trustedInteractions; },
    receipts => { receipts[4].trustedInteractions = []; },
    receipts => { receipts[4].trustedInteractions[0].schemaVersion = 2; },
    receipts => { receipts[4].trustedInteractions[0].routes.pop(); },
    receipts => { receipts[4].trustedInteractions[0].routes[1] = receipts[4].trustedInteractions[0].routes[0]; },
    receipts => { [receipts[4].trustedInteractions, receipts[2].trustedInteractions] =
      [receipts[2].trustedInteractions, receipts[4].trustedInteractions]; },
    receipts => { receipts[2].trustedInteractions[0].auxiliaryCaseIds.pop(); },
    receipts => { receipts[2].trustedInteractions[0].auxiliaryCaseIds.push('theme'); },
    receipts => { receipts[4].trustedInteractions[0].auxiliaryCaseIds.push('search'); },
    receipts => { receipts[4].trustedInteractions[0].routes[0].checkedLinkIds.pop(); },
    receipts => {
      const phase = receipts[4].trustedInteractions[0], route = phase.routes[0];
      route.expectedClickIds.pop(); route.completedClickIds.pop(); route.clickCount -= 1; phase.clickCount -= 1;
    },
    receipts => {
      const route = receipts[2].trustedInteractions[0].routes[1];
      route.expectedHeadTargets.pop(); route.completedHeadTargets.pop();
    },
    receipts => { receipts[2].trustedInteractions[0].routes[1].completedHeadTargets[0].status = 500; },
    receipts => { receipts[2].trustedInteractions[0].routes[1].completedHeadTargets[0].ok = false; },
    receipts => { receipts[4].trustedInteractions[0].clickCount += 1; },
    receipts => { receipts[4].trustedInteractions[0].routes[0].completedClickIds.push('invented'); },
    receipts => { receipts[4].trustedInteractions[0].routes[0].documentUrl = `${baseUrl}/research`; },
  ];
  for (const mutate of mutations) {
    const receipts = receiptsFor('smoke', plan);
    mutate(receipts);
    assert.throws(() => validateShardReceipts({ suite: 'smoke', plan, receipts, head }));
  }
});

test('minimum thirty counts route clicks only and remains mandatory for aggregate and unsharded PASS', () => {
  const evidence = TRUSTED_INTERACTION_PHASE_IDS.map(id => interactionEvidence(id, 2));
  for (const item of evidence) validateTrustedInteractionEvidence([item], [item.phaseId]);
  assert.throws(() => validateTrustedInteractionEvidence(evidence), /too few internal controls audited: 11/);
  const plan = smokeShardPlan(5), receipts = receiptsFor('smoke', plan);
  for (const receipt of receipts) {
    receipt.trustedInteractions = receipt.trustedInteractions.map(item => interactionEvidence(item.phaseId, 2));
  }
  assert.throws(() => validateShardReceipts({ suite: 'smoke', plan, receipts, head }), /too few internal controls/);
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'jjo-trusted-minimum-'));
  try {
    const recorder = createShardRecorder({ suite: 'smoke', config: { index: 0, total: 1 },
      expectedIds: TRUSTED_INTERACTION_PHASE_IDS, outputDirectory: directory, head });
    assert.throws(() => recorder.complete(TRUSTED_INTERACTION_PHASE_IDS[0]), /Trusted phases/);
    for (const item of evidence) recorder.complete(item.phaseId, 1, item);
    assert.throws(() => recorder.pass(), /too few internal controls/);
    assert.equal(JSON.parse(fs.readFileSync(recorder.filename, 'utf8')).status, 'running');
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});

test('reading study and preferences stay together before cold mobile on shard zero', () => {
  const plan = smokeShardPlan(5);
  assert.deepEqual(plan[0], ['reading-study', 'reading-preferences', 'mobile-motion', 'home-media', 'renderer']);
  assert.deepEqual(smokeShardPlan(1)[0].slice(0, 3), ['reading-study', 'reading-preferences', 'mobile-motion']);
  assert(plan.slice(1).flat().every(id => !id.startsWith('reading-')));
  const previousCoverage = receiptsFor('smoke', plan);
  previousCoverage[0].completedCaseIds = previousCoverage[0].completedCaseIds.filter(id => !id.startsWith('reading-'));
  previousCoverage[0].expectedCount = previousCoverage[0].completedCaseIds.length;
  assert.throws(() => validateShardReceipts({ suite: 'smoke', plan, receipts: previousCoverage, head }),
    'a receipt for the former nine phases cannot pass the expanded matrix');
});

test('aggregator accepts complete coverage regardless of receipt ordering', () => {
  const plan = englishShardPlan(fixture, 4);
  const result = validateShardReceipts({ suite: 'english', plan, receipts: receiptsFor('english', plan).reverse(), head, runId: '123' });
  assert.equal(result.completedCount, 248 * 6 + englishCoreCaseIds().length);
});

test('aggregator rejects missing, duplicated, failed, stale, malformed, and misassigned evidence', () => {
  const plan = smokeShardPlan(5);
  const mutations = [
    receipts => receipts.pop(),
    receipts => receipts.push(structuredClone(receipts[0])),
    receipts => { receipts[1] = structuredClone(receipts[0]); },
    receipts => { receipts[0].completedCaseIds.pop(); },
    receipts => { receipts[0].completedCaseIds.push(receipts[0].completedCaseIds[0]); },
    receipts => { receipts[0].completedCaseIds[0] = 'invented'; },
    receipts => { [receipts[0].completedCaseIds[0], receipts[1].completedCaseIds[0]] = [receipts[1].completedCaseIds[0], receipts[0].completedCaseIds[0]]; },
    receipts => { receipts[0].status = 'failed'; },
    receipts => { receipts[0].status = 'running'; },
    receipts => { receipts[0].sourceSha = 'b'.repeat(40); },
    receipts => { receipts[0].shard.total = 4; },
    receipts => { receipts[0].shard.index = -1; },
    receipts => { receipts[0].expectedCount += 1; },
    receipts => { receipts[0].suite = 'english'; },
    receipts => { receipts[0].schemaVersion = 2; },
    receipts => { receipts[0].runId = '122'; },
  ];
  for (const mutate of mutations) {
    const receipts = receiptsFor('smoke', plan);
    mutate(receipts);
    assert.throws(() => validateShardReceipts({ suite: 'smoke', plan, receipts, head, runId: '123' }));
  }
});

test('retrying failed jobs can reuse passed shards from the same run and source', () => {
  const plan = smokeShardPlan(5);
  const receipts = receiptsFor('smoke', plan);
  receipts[0].runAttempt = '2';
  assert.equal(validateShardReceipts({ suite: 'smoke', plan, receipts, head, runId: '123' }).completedCount, 12);
});

test('recorder cannot mark an incomplete run successful or duplicate a case', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'jjo-shard-contract-'));
  try {
    const recorder = createShardRecorder({ suite: 'smoke', config: { index: 0, total: 1 }, expectedIds: ['one', 'two'], outputDirectory: directory, head });
    assert.equal(JSON.parse(fs.readFileSync(recorder.filename, 'utf8')).status, 'running');
    recorder.complete('one');
    assert.throws(() => recorder.pass());
    assert.throws(() => recorder.complete('one'));
    assert.throws(() => recorder.complete('unplanned'));
    recorder.complete('two'); recorder.pass();
    assert.equal(JSON.parse(fs.readFileSync(recorder.filename, 'utf8')).status, 'passed');
    recorder.fail('later teardown failed');
    assert.equal(JSON.parse(fs.readFileSync(recorder.filename, 'utf8')).status, 'failed');
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});

test('shard exit guard accepts only its exact marker backed by complete evidence', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'jjo-shard-guard-'));
  const receiptPath = path.join(directory, 'receipt.json');
  const guard = fileURLToPath(new URL('./browser-smoke-exit-guard.mjs', import.meta.url));
  const plan = smokeShardPlan(5);
  const valid = receiptsFor('smoke', plan)[0];
  valid.sourceSha = sourceSha();
  const run = marker => spawnSync(process.execPath,
    ['--import', guard, '--input-type=module', '--eval', `console.log(${JSON.stringify(marker)})`], {
      encoding: 'utf8', timeout: 5_000,
      env: { ...process.env, JJO_CI_SHARD_INDEX: '0', JJO_CI_SHARD_TOTAL: '5',
        JJO_CI_SHARD_RECEIPT: receiptPath, JJO_SMOKE_MAX_RUNTIME_MS: '80' },
    });
  try {
    fs.writeFileSync(receiptPath, JSON.stringify(valid));
    assert.equal(run('browser-smoke: PASS shard 0/5').status, 0);
    assert.equal(run('browser-smoke: PASS complete matrix').status, 1, 'partial run cannot use full success marker');
    assert.equal(run('browser-smoke: PASS shard 1/5').status, 1, 'another shard cannot finish this shard');
    const incomplete = structuredClone(valid); incomplete.completedCaseIds.pop();
    fs.writeFileSync(receiptPath, JSON.stringify(incomplete));
    assert.equal(run('browser-smoke: PASS shard 0/5').status, 1);
    fs.rmSync(receiptPath);
    assert.equal(run('browser-smoke: PASS shard 0/5').status, 1, 'marker without receipt is not success');
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});

test('aggregate CLI fails for absent or malformed evidence and accepts a full smoke run', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'jjo-shard-cli-'));
  const script = fileURLToPath(new URL('./ci-shard-aggregate.mjs', import.meta.url));
  const plan = smokeShardPlan(5);
  const receipts = receiptsFor('smoke', plan);
  const run = () => spawnSync(process.execPath,
    [script, '--suite', 'smoke', '--total', '5', '--receipts', directory], {
      encoding: 'utf8', timeout: 5_000,
      env: { ...process.env, GITHUB_RUN_ID: '123', GITHUB_RUN_ATTEMPT: '1' },
    });
  try {
    assert.notEqual(run().status, 0);
    receipts.forEach((receipt, index) => {
      receipt.sourceSha = sourceSha();
      fs.writeFileSync(path.join(directory, `smoke-${index}.json`), JSON.stringify(receipt));
    });
    assert.equal(run().status, 0);
    fs.writeFileSync(path.join(directory, 'unexpected.json'), '{');
    assert.notEqual(run().status, 0);
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});
