import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

async function sha256(file) {
  const hash = createHash('sha256');
  for await (const chunk of createReadStream(file)) hash.update(chunk);
  return hash.digest('hex');
}

function head(root) {
  return execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
}

// An artifact is scoped to this exact checkout and dependency lock. It is never
// used as a persistent build cache or promoted from a PR into a Pages release.
export async function packBuild(root, destination) {
  await fs.mkdir(destination, { recursive: true });
  const archive = path.join(destination, 'site.tar');
  execFileSync('tar', ['-cf', archive, 'dist'], { cwd: root, stdio: 'inherit' });
  const receipt = {
    schema: 1,
    environment: 'preview',
    sha: head(root),
    lockSha256: await sha256(path.join(root, 'pnpm-lock.yaml')),
    archiveSha256: await sha256(archive),
    node: process.version,
    createdAt: new Date().toISOString(),
  };
  await fs.writeFile(path.join(destination, 'build.json'), `${JSON.stringify(receipt, null, 2)}\n`);
  console.log(`ci-build: packed ${receipt.sha} (${(await fs.stat(archive)).size} bytes)`);
  return receipt;
}

export async function restoreBuild(root, source) {
  const receipt = JSON.parse(await fs.readFile(path.join(source, 'build.json'), 'utf8'));
  assert.equal(receipt.schema, 1, 'Unsupported build artifact schema');
  assert.equal(receipt.environment, 'preview', 'Only same-run preview artifacts may be restored');
  assert.equal(receipt.sha, head(root), 'Build artifact belongs to another checkout');
  assert.equal(receipt.lockSha256, await sha256(path.join(root, 'pnpm-lock.yaml')), 'Build lockfile changed');
  const archive = path.join(source, 'site.tar');
  assert.equal(receipt.archiveSha256, await sha256(archive), 'Build archive is corrupt');
  const names = execFileSync('tar', ['-tf', archive], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }).trim().split('\n');
  assert(names.length > 1 && names.every(name => /^dist(?:\/|$)/.test(name) && !name.split('/').includes('..')), 'Unexpected archive entry');
  // Refuse to mix two builds, which could hide a missing route or stale file.
  await fs.rm(path.join(root, 'dist'), { recursive: true, force: true });
  execFileSync('tar', ['-xf', archive], { cwd: root, stdio: 'inherit' });
  console.log(`ci-build: restored verified ${receipt.sha}`);
  return receipt;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [mode, directory = '../ci-build'] = process.argv.slice(2);
  assert(['pack', 'restore'].includes(mode), 'Usage: node scripts/ci-build-artifact.mjs pack|restore [directory]');
  await (mode === 'pack' ? packBuild : restoreBuild)(process.cwd(), path.resolve(directory));
}
