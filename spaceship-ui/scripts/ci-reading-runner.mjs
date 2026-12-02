import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DEFAULT_PLAN = fileURLToPath(new URL('./ci-reading-plan.json', import.meta.url));
const PHASES = ['source', 'rendered', 'always'];

function positiveNumber(value, label) {
  assert(Number.isFinite(value) && value > 0, `${label} must be positive`);
}

export function validatePlan(plan) {
  assert.equal(plan.schemaVersion, 1, 'Unsupported reading plan schema');
  assert(Array.isArray(plan.groups) && plan.groups.length > 0, 'Reading groups are required');
  assert(plan.suites && typeof plan.suites === 'object', 'Reading suites are required');
  const groups = new Set();
  const suites = new Set();
  for (const group of plan.groups) {
    assert(Number.isSafeInteger(group.id) && group.id >= 0, 'Invalid reading group');
    assert(!groups.has(group.id), `Duplicate reading group ${group.id}`);
    groups.add(group.id);
    assert(Array.isArray(group.suites) && group.suites.length > 0, 'Empty reading group');
    for (const id of group.suites) {
      assert(!suites.has(id), `Reading suite assigned more than once: ${id}`);
      suites.add(id);
      const suite = plan.suites[id];
      assert(suite, `Unknown reading suite: ${id}`);
      positiveNumber(suite.timeoutMinutes, `${id} timeout`);
      const steps = new Set();
      for (const phase of PHASES) {
        assert(Array.isArray(suite[phase]), `${id} is missing ${phase} steps`);
        for (const step of suite[phase]) {
          assert(typeof step.id === 'string' && step.id, 'Step ID is required');
          assert(!steps.has(step.id), `Duplicate step ID in ${id}: ${step.id}`);
          steps.add(step.id);
          assert(typeof step.name === 'string' && step.name, 'Step name is required');
          assert(typeof step.run === 'string' && step.run.trim(), 'Step command is required');
          assert(!step.run.includes('${{'), 'GitHub expressions cannot be executed by the runner');
          if (step.timeoutMinutes !== undefined) positiveNumber(step.timeoutMinutes, `${id}/${step.id} timeout`);
          for (const [key, value] of Object.entries(step.env || {})) {
            assert(/^[A-Za-z_][A-Za-z_0-9]*$/.test(key), `Invalid environment name: ${key}`);
            if (typeof value === 'string') {
              assert(!value.includes('${{'), 'GitHub expressions must be resolved explicitly');
            } else {
              assert(value && typeof value.fromEnv === 'string' && typeof value.default === 'string', 'Invalid environment reference');
              assert(/^[A-Za-z_][A-Za-z_0-9]*$/.test(value.fromEnv), 'Invalid environment reference name');
            }
          }
        }
      }
    }
  }
  assert.deepEqual([...suites].sort(), Object.keys(plan.suites).sort(), 'Every reading suite must be assigned exactly once');
  return plan;
}

export async function loadPlan(filename = DEFAULT_PLAN) {
  const source = await fs.readFile(filename);
  return {
    plan: validatePlan(JSON.parse(source)),
    digest: createHash('sha256').update(source).digest('hex'),
  };
}

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function killGroup(pid, signal) {
  if (!pid) return;
  try {
    process.kill(-pid, signal);
  } catch (error) {
    if (error.code !== 'ESRCH') throw error;
  }
}

/** Run a trusted plan command with the same fail-fast/pipefail shell contract as CI. */
export async function runCommand(command, { cwd, env, timeoutMs, signal, stdio = 'inherit' }) {
  const started = Date.now();
  let timedOut = false;
  let interrupted = Boolean(signal?.aborted);
  if (interrupted || timeoutMs <= 0) {
    return { status: 'failure', exitCode: null, signal: null, timedOut: timeoutMs <= 0, interrupted, durationMs: 0 };
  }
  const child = spawn('bash', ['--noprofile', '--norc', '-e', '-o', 'pipefail', '-c', command], {
    cwd,
    env,
    detached: true,
    stdio,
  });
  let cleanup;
  const terminate = () => {
    if (cleanup) return;
    // A shell may exit before its children. Always send SIGKILL to the process
    // group after the grace period, even if the group leader has already exited.
    killGroup(child.pid, 'SIGTERM');
    cleanup = delay(200).then(() => killGroup(child.pid, 'SIGKILL'));
  };
  const abort = () => { interrupted = true; terminate(); };
  signal?.addEventListener('abort', abort, { once: true });
  const timer = setTimeout(() => { timedOut = true; terminate(); }, timeoutMs);
  let exitCode = null;
  let exitSignal = null;
  let error;
  try {
    const result = await new Promise((resolve, reject) => {
      child.once('error', reject);
      child.once('exit', (code, childSignal) => resolve({ code, childSignal }));
    });
    exitCode = result.code;
    exitSignal = result.childSignal;
  } catch (cause) {
    error = String(cause);
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', abort);
    // Clean up leftover preview/browser descendants on both failure and success.
    terminate();
    await cleanup;
  }
  return {
    status: exitCode === 0 && !timedOut && !interrupted && !error ? 'success' : 'failure',
    exitCode,
    signal: exitSignal,
    timedOut,
    interrupted,
    durationMs: Date.now() - started,
    ...(error ? { error } : {}),
  };
}

function resolveEnv(step, inherited) {
  const result = { ...inherited };
  for (const [key, value] of Object.entries(step.env || {})) {
    result[key] = typeof value === 'string' ? value : inherited[value.fromEnv] ?? value.default;
  }
  return result;
}

async function exists(filename) {
  try { await fs.access(filename); return true; } catch (error) {
    if (error.code === 'ENOENT') return false;
    throw error;
  }
}

async function writeReceipt(filename, receipt) {
  await fs.mkdir(path.dirname(filename), { recursive: true });
  const temporary = `${filename}.${process.pid}.tmp`;
  await fs.writeFile(temporary, JSON.stringify(receipt, null, 2) + '\n');
  await fs.rename(temporary, filename);
}

function validateSourceReceipt(receipt, identity, group, plan) {
  for (const [key, value] of Object.entries(identity)) {
    // Rerun-failed-jobs may reuse successful receipts from a previous attempt.
    // The run ID, source SHA and plan digest remain mandatory exact matches.
    if (key === 'runAttempt') continue;
    assert.deepEqual(receipt[key], value, `Source receipt ${key} does not match this run`);
  }
  assert.equal(receipt.phase, 'source', 'A source-phase receipt is required');
  assert.equal(receipt.group, group.id, 'Source receipt group mismatch');
  assert(Array.isArray(receipt.suites), 'Source suite receipts are required');
  assert.deepEqual(receipt.suites.map((suite) => suite.id), group.suites, 'Source suite inventory mismatch');
  for (const row of receipt.suites) {
    const expected = plan.suites[row.id].source;
    assert(Array.isArray(row.steps), 'Source step receipts are required');
    assert.deepEqual(row.steps.map((step) => step.id), expected.map((step) => step.id), `Incomplete source receipt: ${row.id}`);
    assert(row.steps.every((step) => ['success', 'failure', 'skipped'].includes(step.status)), 'Invalid source step outcome');
    assert(row.steps.every((step) => Number.isFinite(step.durationMs) && step.durationMs >= 0), 'Invalid source step duration');
    const success = row.steps.every((step) => step.status === 'success');
    assert.equal(row.status, success ? 'success' : 'failure', `Inconsistent source suite outcome: ${row.id}`);
    for (const step of row.steps.filter((entry) => entry.status === 'success')) {
      assert.equal(step.exitCode, 0, 'A successful source step must exit zero');
      assert(!step.timedOut && !step.interrupted && !step.error, 'A successful source step cannot be interrupted');
    }
  }
  assert.equal(receipt.status, receipt.suites.every((suite) => suite.status === 'success') ? 'success' : 'failure', 'Inconsistent source phase outcome');
}

async function hasEvidence(filename) {
  let stat;
  try { stat = await fs.stat(filename); } catch (error) {
    if (error.code === 'ENOENT') return false;
    throw error;
  }
  if (stat.isFile()) return true;
  if (!stat.isDirectory()) return false;
  for (const entry of await fs.readdir(filename)) {
    // Match upload-artifact's default exclusion of hidden files.
    if (!entry.startsWith('.') && await hasEvidence(path.join(filename, entry))) return true;
  }
  return false;
}

/** Source checks run without dist; rendered checks consume their exact same-run receipts. */
export async function runPhase({ plan, digest, groupId, phase, cwd = process.cwd(), env = process.env, signal, stdio = 'inherit' }) {
  validatePlan(plan);
  assert(['source', 'rendered'].includes(phase), 'Phase must be source or rendered');
  assert(Number.isSafeInteger(groupId) && groupId >= 0, 'A valid --group is required');
  const group = plan.groups.find((entry) => entry.id === groupId);
  assert(group, `Unknown reading group ${groupId}`);
  const sourceSha = execFileSync('git', ['rev-parse', 'HEAD'], { cwd, encoding: 'utf8' }).trim();
  const identity = {
    schemaVersion: 1,
    planSha256: digest,
    sourceSha,
    runId: env.GITHUB_RUN_ID || null,
    runAttempt: env.GITHUB_RUN_ATTEMPT || null,
  };
  const sourceFile = path.join(cwd, 'ci-receipts', `reading-source-${groupId}.json`);
  const destination = phase === 'source' ? sourceFile : path.join(cwd, 'ci-receipts', `reading-${groupId}.json`);
  let sourceReceipt;
  if (phase === 'source') {
    assert(!(await exists(path.join(cwd, 'dist'))), 'Source checks require dist to be absent; restore the build artifact after this phase');
  } else {
    sourceReceipt = JSON.parse(await fs.readFile(sourceFile, 'utf8'));
    validateSourceReceipt(sourceReceipt, identity, group, plan);
    assert(await exists(path.join(cwd, 'dist', 'index.html')), 'Rendered checks require the restored production artifact');
  }

  const receipt = { ...identity, phase, group: groupId, startedAt: new Date().toISOString(), suites: [] };
  for (const suiteId of group.suites) {
    const suite = plan.suites[suiteId];
    const previous = sourceReceipt?.suites.find((row) => row.id === suiteId);
    let failed = Boolean(signal?.aborted) || (previous ? previous.status !== 'success' : false);
    let spentMs = previous?.steps.reduce((sum, step) => sum + step.durationMs, 0) || 0;
    const row = { id: suiteId, workflow: suite.workflow, sourceStatus: previous?.status ?? null, steps: [], evidence: [] };
    const execute = async (step, always) => {
      if ((!always && failed) || signal?.aborted) {
        failed = true;
        return { id: step.id, name: step.name, status: 'skipped', durationMs: 0, reason: signal?.aborted ? 'cancelled' : 'prior suite step failed' };
      }
      const remaining = suite.timeoutMinutes * 60_000 - spentMs;
      // Evidence runs after normal failure and needs its own bounded allowance,
      // as Actions' always() steps did. A hung browser cannot consume this budget.
      const timeoutMs = always
        ? Math.min((step.timeoutMinutes ?? 2) * 60_000, 120_000)
        : Math.min((step.timeoutMinutes ?? suite.timeoutMinutes) * 60_000, remaining);
      console.log(`::group::Reading ${groupId}: ${suite.workflowName || suiteId} / ${step.name}`);
      let result;
      try {
        result = await runCommand(step.run, { cwd, env: resolveEnv(step, env), timeoutMs, signal, stdio });
      } finally {
        console.log('::endgroup::');
      }
      spentMs += result.durationMs;
      if (result.status !== 'success') failed = true;
      return { id: step.id, name: step.name, ...result };
    };
    for (const step of suite[phase]) row.steps.push(await execute(step, false));
    if (phase === 'rendered') {
      for (const step of suite.always) row.evidence.push(await execute(step, true));
      // The upload action receives all legacy paths. Enforce each suite's
      // original missing-evidence policy before a group upload can mask it.
      for (const artifact of suite.artifacts || []) {
        if (artifact['if-no-files-found'] !== 'error') continue;
        for (const originalPath of artifact.path.trim().split(/\r?\n/)) {
          const artifactPath = path.resolve(cwd, '..', originalPath);
          if (!(await hasEvidence(artifactPath))) {
            failed = true;
            row.evidence.push({ id: `artifact-${artifact.originalStep}`, name: originalPath, status: 'failure', durationMs: 0, error: 'Required legacy evidence is missing' });
          }
        }
      }
    }
    row.status = failed ? 'failure' : 'success';
    row.durationMs = spentMs;
    receipt.suites.push(row);
    // Checkpoint every completed suite so diagnostics survive a later timeout.
    await writeReceipt(destination, { ...receipt, status: 'incomplete' });
  }
  receipt.status = receipt.suites.every((suite) => suite.status === 'success') ? 'success' : 'failure';
  receipt.finishedAt = new Date().toISOString();
  await writeReceipt(destination, receipt);
  console.log(`reading-${groupId} ${phase}: ${receipt.status.toUpperCase()} (${receipt.suites.length} suites; ${path.relative(cwd, destination)})`);
  return receipt;
}

/** Fail closed if any group, suite, or expected step receipt is missing. */
export async function verifyReceipts(directory, { plan, digest, cwd = process.cwd(), env = process.env }) {
  validatePlan(plan);
  const identity = {
    schemaVersion: 1,
    planSha256: digest,
    sourceSha: execFileSync('git', ['rev-parse', 'HEAD'], { cwd, encoding: 'utf8' }).trim(),
    runId: env.GITHUB_RUN_ID || null,
  };
  const files = new Map();
  const walk = async (folder) => {
    for (const entry of await fs.readdir(folder, { withFileTypes: true })) {
      const filename = path.join(folder, entry.name);
      if (entry.isDirectory()) await walk(filename);
      else if (entry.isFile() && /^reading-(?:source-)?\d+\.json$/.test(entry.name)) {
        assert(!files.has(entry.name), `Duplicate reading receipt: ${entry.name}`);
        files.set(entry.name, JSON.parse(await fs.readFile(filename, 'utf8')));
      }
    }
  };
  await walk(path.resolve(cwd, directory));
  const expectedNames = plan.groups.flatMap((group) => [`reading-source-${group.id}.json`, `reading-${group.id}.json`]);
  assert.deepEqual([...files.keys()].sort(), expectedNames.sort(), 'Missing or unexpected reading group receipts');
  let suiteCount = 0;
  let stepCount = 0;
  for (const group of plan.groups) {
    const source = files.get(`reading-source-${group.id}.json`);
    validateSourceReceipt(source, identity, group, plan);
    assert.equal(source.status, 'success', `Reading source group ${group.id} failed`);
    const rendered = files.get(`reading-${group.id}.json`);
    for (const [key, value] of Object.entries(identity)) {
      assert.deepEqual(rendered[key], value, `Rendered receipt ${key} does not match this run`);
    }
    assert.equal(rendered.phase, 'rendered', 'A rendered-phase receipt is required');
    assert.equal(rendered.group, group.id, 'Rendered receipt group mismatch');
    assert.equal(rendered.status, 'success', `Reading rendered group ${group.id} failed or is incomplete`);
    assert.deepEqual(rendered.suites.map((suite) => suite.id), group.suites, 'Rendered suite inventory mismatch');
    for (const row of rendered.suites) {
      const suite = plan.suites[row.id];
      assert.equal(row.status, 'success', `Reading suite ${row.id} failed`);
      assert.equal(row.sourceStatus, 'success', `Reading suite ${row.id} has no successful source checks`);
      for (const [field, expected] of [['steps', suite.rendered], ['evidence', suite.always]]) {
        assert(Array.isArray(row[field]), `Missing ${field} in ${row.id}`);
        assert.deepEqual(row[field].map((step) => step.id), expected.map((step) => step.id), `Incomplete ${field} in ${row.id}`);
        for (const step of row[field]) {
          assert.equal(step.status, 'success', `Failed ${field} step ${row.id}/${step.id}`);
          assert.equal(step.exitCode, 0, `Nonzero ${field} step ${row.id}/${step.id}`);
          assert(!step.timedOut && !step.interrupted && !step.error, 'Successful reading steps cannot be interrupted');
        }
        stepCount += row[field].length;
      }
      stepCount += suite.source.length;
      suiteCount += 1;
    }
  }
  console.log(`reading coverage: PASS ${plan.groups.length} groups, ${suiteCount} suites, ${stepCount} source/rendered/evidence steps at ${identity.sourceSha}`);
  return { groups: plan.groups.length, suites: suiteCount, steps: stepCount, sourceSha: identity.sourceSha };
}

async function main(argv) {
  if (argv[0] === '--verify') {
    assert.equal(argv.length, 2, 'Usage: ci-reading-runner.mjs --verify RECEIPT_DIRECTORY');
    const { plan, digest } = await loadPlan();
    await verifyReceipts(argv[1], { plan, digest });
    return;
  }
  const options = {};
  for (let index = 0; index < argv.length; index += 2) {
    const key = argv[index];
    assert(['--group', '--phase'].includes(key) && argv[index + 1] !== undefined, 'Usage: ci-reading-runner.mjs --group N --phase source|rendered');
    assert(!(key in options), `Duplicate argument ${key}`);
    options[key] = argv[index + 1];
  }
  assert(/^\d+$/.test(options['--group'] || ''), 'A numeric --group is required');
  assert(['source', 'rendered'].includes(options['--phase']), '--phase source|rendered is required');
  const { plan, digest } = await loadPlan();
  const abort = new AbortController();
  const cancel = () => abort.abort();
  process.once('SIGINT', cancel);
  process.once('SIGTERM', cancel);
  try {
    const result = await runPhase({ plan, digest, groupId: Number(options['--group']), phase: options['--phase'], signal: abort.signal });
    process.exitCode = result.status === 'success' ? 0 : 1;
  } finally {
    process.removeListener('SIGINT', cancel);
    process.removeListener('SIGTERM', cancel);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).catch((error) => {
    console.error(`Reading CI failed: ${error.message}`);
    process.exitCode = 1;
  });
}
