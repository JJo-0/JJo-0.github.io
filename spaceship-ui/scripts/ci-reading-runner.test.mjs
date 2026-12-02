import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { loadPlan, runCommand, runPhase, validatePlan, verifyReceipts } from './ci-reading-runner.mjs';

const runner = fileURLToPath(new URL('./ci-reading-runner.mjs', import.meta.url));
const step = (id, run, extra = {}) => ({ id, name: id, run, ...extra });
const suite = (source = [], rendered = [], always = [], extra = {}) => ({
  workflow: 'fixture.yml', workflowName: 'Fixture reading', timeoutMinutes: 1,
  source, rendered, always, artifacts: [], ...extra,
});
const planFor = (suites) => ({ schemaVersion: 1, groups: [{ id: 0, suites: Object.keys(suites) }], suites });

async function workspace(t) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'jjo-reading-ci-'));
  const cwd = path.join(root, 'spaceship-ui');
  await fs.mkdir(cwd);
  execFileSync('git', ['init', '--quiet', root]);
  execFileSync('git', ['-c', 'user.name=CI fixture', '-c', 'user.email=fixture@example.invalid', 'commit', '--allow-empty', '--quiet', '-m', 'fixture'], { cwd });
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  return cwd;
}

async function restore(cwd) {
  await fs.mkdir(path.join(cwd, 'dist'), { recursive: true });
  await fs.writeFile(path.join(cwd, 'dist', 'index.html'), '<!doctype html>fixture');
}

function options(plan, cwd, extra = {}) {
  return { plan, digest: 'fixture-plan-sha256', groupId: 0, cwd, env: { ...process.env, GITHUB_RUN_ID: '321', GITHUB_RUN_ATTEMPT: '1' }, stdio: 'ignore', ...extra };
}

test('a source failure skips that suite, preserves always evidence, and continues independent suites', async (t) => {
  const cwd = await workspace(t);
  const plan = planFor({
    failed: suite([
      step('1', "printf 'failed-source\\n' >> events.txt\nexit 7"),
      step('2', "printf 'UNEXPECTED-source\\n' >> events.txt"),
    ], [step('3', "printf 'UNEXPECTED-rendered\\n' >> events.txt")], [step('4', "printf 'failed-evidence\\n' >> events.txt")]),
    independent: suite([step('1', "printf 'independent-source\\n' >> events.txt")],
      [step('2', "test -f dist/index.html\nprintf 'independent-rendered\\n' >> events.txt")],
      [step('3', "printf 'independent-evidence\\n' >> events.txt")]),
  });
  const source = await runPhase({ ...options(plan, cwd), phase: 'source' });
  assert.equal(source.status, 'failure');
  assert.deepEqual(source.suites.map((row) => row.status), ['failure', 'success']);
  assert.equal(source.suites[0].steps[1].status, 'skipped');
  await restore(cwd);
  const rendered = await runPhase({ ...options(plan, cwd), phase: 'rendered' });
  assert.equal(rendered.status, 'failure');
  assert.deepEqual(rendered.suites.map((row) => row.status), ['failure', 'success']);
  assert.deepEqual((await fs.readFile(path.join(cwd, 'events.txt'), 'utf8')).trim().split('\n'), [
    'failed-source', 'independent-source', 'failed-evidence', 'independent-rendered', 'independent-evidence',
  ]);
  const receipt = JSON.parse(await fs.readFile(path.join(cwd, 'ci-receipts', 'reading-0.json')));
  assert.equal(receipt.status, 'failure');
  assert.equal(receipt.runId, '321');
  assert.equal(receipt.suites[0].evidence[0].status, 'success');
});

test('rendered failure and failed evidence both fail the aggregate without blocking later evidence or suites', async (t) => {
  const cwd = await workspace(t);
  const plan = planFor({
    first: suite([], [step('1', 'false | cat'), step('2', 'touch unexpected')], [
      step('3', 'exit 8'), step('4', 'touch preserved-after-evidence-failure'),
    ]),
    second: suite([], [step('1', 'touch second-suite-ran')], []),
  });
  await runPhase({ ...options(plan, cwd), phase: 'source' });
  await restore(cwd);
  const result = await runPhase({ ...options(plan, cwd), phase: 'rendered' });
  assert.equal(result.status, 'failure');
  assert.equal(result.suites[0].steps[0].exitCode, 1, 'A failed piped command must fail the step');
  assert.equal(result.suites[0].steps[1].status, 'skipped');
  await fs.access(path.join(cwd, 'preserved-after-evidence-failure'));
  await fs.access(path.join(cwd, 'second-suite-ran'));
  await assert.rejects(fs.access(path.join(cwd, 'unexpected')), { code: 'ENOENT' });
});

test('step environment values are scoped and explicit base URL inheritance survives', async (t) => {
  const cwd = await workspace(t);
  const plan = planFor({
    isolated: suite([
      step('1', 'test "$JJO_CI_TEST_LOCAL" = scoped\ntest "$JJO_SMOKE_BASE_URL" = https://fixture.invalid', {
        env: { JJO_CI_TEST_LOCAL: 'scoped', JJO_SMOKE_BASE_URL: { fromEnv: 'JJO_SMOKE_BASE_URL', default: '' } },
      }),
      step('2', 'test -z "${JJO_CI_TEST_LOCAL:-}"'),
    ]),
  });
  const result = await runPhase({ ...options(plan, cwd, { env: { ...process.env, JJO_SMOKE_BASE_URL: 'https://fixture.invalid' } }), phase: 'source' });
  assert.equal(result.status, 'success');
});

test('timeout kills the whole process group, including a child that ignores SIGTERM', async (t) => {
  const cwd = await workspace(t);
  const result = await runCommand("(trap '' TERM; sleep 0.7; printf escaped > escaped.txt) &\nwait", {
    cwd, env: process.env, timeoutMs: 40, stdio: 'ignore',
  });
  assert.equal(result.status, 'failure');
  assert.equal(result.timedOut, true);
  await delay(700);
  await assert.rejects(fs.access(path.join(cwd, 'escaped.txt')), { code: 'ENOENT' });
});

test('rendered phase rejects missing, stale, incomplete, and inconsistent source receipts', async (t) => {
  const cwd = await workspace(t);
  const plan = planFor({ fixture: suite([step('1', 'true')], [step('2', 'true')]) });
  await assert.rejects(runPhase({ ...options(plan, cwd), phase: 'rendered' }), { code: 'ENOENT' });
  await runPhase({ ...options(plan, cwd), phase: 'source' });
  await restore(cwd);
  await assert.rejects(runPhase({ ...options(plan, cwd), digest: 'different-plan', phase: 'rendered' }), /planSha256/);
  await assert.rejects(runPhase({ ...options(plan, cwd), env: { ...process.env, GITHUB_RUN_ID: 'other', GITHUB_RUN_ATTEMPT: '1' }, phase: 'rendered' }), /runId/);
  const filename = path.join(cwd, 'ci-receipts', 'reading-source-0.json');
  const source = JSON.parse(await fs.readFile(filename));
  await fs.writeFile(filename, JSON.stringify({ ...source, status: 'incomplete' }));
  await assert.rejects(runPhase({ ...options(plan, cwd), phase: 'rendered' }), /Inconsistent source phase/);
  source.suites[0].steps = [];
  await fs.writeFile(filename, JSON.stringify(source));
  await assert.rejects(runPhase({ ...options(plan, cwd), phase: 'rendered' }), /Incomplete source receipt/);
});

test('source phase refuses an already restored build and rendered phase requires index.html', async (t) => {
  const cwd = await workspace(t);
  const plan = planFor({ fixture: suite([step('1', 'true')]) });
  await runPhase({ ...options(plan, cwd), phase: 'source' });
  await assert.rejects(runPhase({ ...options(plan, cwd), phase: 'rendered' }), /restored production artifact/);
  await restore(cwd);
  await assert.rejects(runPhase({ ...options(plan, cwd), phase: 'source' }), /dist to be absent/);
});

test('required per-suite evidence cannot be masked by another successful suite upload', async (t) => {
  const cwd = await workspace(t);
  const plan = planFor({
    missing: suite([], [step('1', 'true')], [], {
      artifacts: [{ originalStep: 4, path: 'spaceship-ui/missing-evidence/', 'if-no-files-found': 'error' }],
    }),
    present: suite([], [], [step('1', 'mkdir -p evidence\nprintf receipt > evidence/tested-sha.txt')]),
  });
  await runPhase({ ...options(plan, cwd), phase: 'source' });
  await restore(cwd);
  const result = await runPhase({ ...options(plan, cwd), phase: 'rendered' });
  assert.equal(result.status, 'failure');
  assert.match(result.suites[0].evidence[0].error, /Required legacy evidence/);
  assert.equal(result.suites[1].status, 'success');
});

test('plan and CLI fail closed for missing groups, duplicate suites, or unresolved GitHub expressions', async (t) => {
  const cwd = await workspace(t);
  const plan = planFor({ fixture: suite([step('1', 'true')]) });
  await assert.rejects(runPhase({ ...options(plan, cwd), groupId: 8, phase: 'source' }), /Unknown reading group/);
  assert.throws(() => validatePlan({ ...plan, groups: [{ id: 0, suites: ['fixture', 'fixture'] }] }), /more than once/);
  assert.throws(() => validatePlan(planFor({ fixture: suite([step('1', 'echo ${{ github.sha }}')]) })), /GitHub expressions/);
  const result = spawnSync(process.execPath, [runner, '--phase', 'source'], { cwd, encoding: 'utf8' });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /numeric --group/);
  const loaded = await loadPlan();
  assert.equal(Object.keys(loaded.plan.suites).length, 16);
  assert.equal(loaded.plan.groups.length, 4);
});

test('aggregate requires complete receipts and allows earlier successful run attempts only for the same run and SHA', async (t) => {
  const cwd = await workspace(t);
  const plan = planFor({
    fixture: suite([step('1', 'true')], [step('2', 'true')], [step('3', 'true')]),
  });
  const opts = options(plan, cwd);
  await runPhase({ ...opts, phase: 'source' });
  await restore(cwd);
  await runPhase({ ...opts, phase: 'rendered' });
  const rerun = { ...opts, env: { ...opts.env, GITHUB_RUN_ATTEMPT: '2' } };
  assert.equal((await verifyReceipts('ci-receipts', rerun)).suites, 1);
  await assert.rejects(verifyReceipts('ci-receipts', { ...rerun, env: { ...rerun.env, GITHUB_RUN_ID: 'different' } }), /runId/);
  const filename = path.join(cwd, 'ci-receipts', 'reading-0.json');
  const rendered = JSON.parse(await fs.readFile(filename));
  await fs.writeFile(filename, JSON.stringify({ ...rendered, suites: [{ ...rendered.suites[0], evidence: [] }] }));
  await assert.rejects(verifyReceipts('ci-receipts', rerun), /Incomplete evidence/);
  await fs.rm(filename);
  await assert.rejects(verifyReceipts('ci-receipts', rerun), /Missing or unexpected reading group/);
});
