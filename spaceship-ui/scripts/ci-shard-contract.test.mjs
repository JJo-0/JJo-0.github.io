import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { createShardRecorder, englishCoreCaseIds, englishShardPlan, readShardConfig,
  SMOKE_PHASE_IDS, smokeShardPlan, sourceSha, validateShardReceipts } from './ci-shard-contract.mjs';

const fixture = { pairs: Array.from({ length: 248 }, (_, index) => ({ koSlug: `ko-${index}`, enSlug: `en-${index}` })) };
const head = 'a'.repeat(40);
function receiptsFor(suite, plan) {
  return plan.map((ids, index) => ({ schemaVersion: 1, suite, sourceSha: head,
    runId: '123', runAttempt: '1', shard: { index, total: plan.length },
    expectedCount: ids.length, completedCaseIds: [...ids], status: 'passed' }));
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

test('all supported smoke shard counts cover the nine phases exactly once', () => {
  for (let total = 1; total <= 5; total += 1) {
    const plan = smokeShardPlan(total);
    assert(plan.every(ids => ids.length > 0));
    assert.deepEqual([...plan.flat()].sort(), [...SMOKE_PHASE_IDS].sort());
    assert.equal(new Set(plan.flat()).size, 9);
  }
  assert.throws(() => smokeShardPlan(6));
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
  assert.equal(validateShardReceipts({ suite: 'smoke', plan, receipts, head, runId: '123' }).completedCount, 9);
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
