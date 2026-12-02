import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import { packBuild, restoreBuild } from './ci-build-artifact.mjs';

async function fixture(t) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'jjo-ci-build-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const git = (...args) => execFileSync('git', args, { cwd: root, stdio: 'pipe' });
  git('init', '-q');
  await fs.writeFile(path.join(root, 'pnpm-lock.yaml'), 'lockfileVersion: 9\n');
  git('add', 'pnpm-lock.yaml');
  git('-c', 'user.name=CI test', '-c', 'user.email=ci@example.invalid', 'commit', '-qm', 'fixture');
  await fs.mkdir(path.join(root, 'dist'));
  await fs.writeFile(path.join(root, 'dist', 'index.html'), '<html>Exact build</html>');
  return { root, destination: path.join(root, 'artifact'), git };
}

test('restores the exact build and removes stale output', async (t) => {
  const { root, destination } = await fixture(t);
  const receipt = await packBuild(root, destination);
  await fs.writeFile(path.join(root, 'dist', 'stale.html'), 'must not survive');
  await fs.writeFile(path.join(root, 'dist', 'index.html'), 'modified');
  assert.deepEqual(await restoreBuild(root, destination), receipt);
  assert.equal(await fs.readFile(path.join(root, 'dist', 'index.html'), 'utf8'), '<html>Exact build</html>');
  await assert.rejects(fs.access(path.join(root, 'dist', 'stale.html')));
});

test('rejects a different checkout, dependency lock, environment or corrupt archive before deleting dist', async (t) => {
  const { root, destination } = await fixture(t);
  const receipt = await packBuild(root, destination);
  const manifest = path.join(destination, 'build.json');
  for (const [field, value, error] of [
    ['sha', 'f'.repeat(40), /another checkout/],
    ['lockSha256', '0'.repeat(64), /lockfile changed/],
    ['environment', 'production', /preview artifacts/],
    ['archiveSha256', '0'.repeat(64), /corrupt/],
  ]) {
    await fs.writeFile(manifest, JSON.stringify({ ...receipt, [field]: value }));
    await assert.rejects(restoreBuild(root, destination), error);
    assert.equal(await fs.readFile(path.join(root, 'dist', 'index.html'), 'utf8'), '<html>Exact build</html>');
  }
  await fs.writeFile(manifest, JSON.stringify(receipt));
  await fs.appendFile(path.join(destination, 'site.tar'), 'damaged');
  await assert.rejects(restoreBuild(root, destination), /corrupt/);
});
