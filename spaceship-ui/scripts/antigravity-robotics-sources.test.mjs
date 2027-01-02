import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { loadVerbatimManifest, loadVerbatimSource } from '../src/lib/antigravity-robotics-sources.mjs';

const root = process.cwd();
const dataDir = path.join(root, 'src', 'data', 'antigravity-robotics');
const seriesPath = path.join(root, 'src', 'data', 'antigravity-robotics-series.json');
const koPostsDir = path.join(root, 'site', 'content', 'posts');
const enPostsDir = path.join(root, 'site', 'content', 'english');
const HTML_BLOCK_START = /^(?:<!--[\s\S]*?-->\s*)*<(?:article|aside|blockquote|canvas|div|figure|footer|form|h[1-6]|header|ins|main|nav|ol|p|script|section|style|table|ul)\b/i;

const manifest = loadVerbatimManifest(dataDir);
assert.equal(manifest.schemaVersion, 1, 'manifest schemaVersion must be 1');
assert(manifest.files.length > 0, 'manifest must contain at least one upstream file');

const seenIds = new Set();
for (const entry of manifest.files) {
  assert(entry.id && !seenIds.has(entry.id), `duplicate or empty source id: ${entry.id}`);
  seenIds.add(entry.id);
  const loaded = loadVerbatimSource(entry.id, dataDir);
  const buffer = Buffer.from(loaded.content, 'utf8');
  assert.equal(buffer.length, entry.bytes, `${entry.id}: byte length mismatch`);
  assert.equal(createHash('sha256').update(buffer).digest('hex'), entry.sha256, `${entry.id}: sha256 mismatch`);
  assert.equal(loaded.content.split(/\r?\n/).length - (loaded.content.endsWith('\n') ? 1 : 0), entry.lines, `${entry.id}: line count mismatch`);
  assert(!/[가-힣]/.test(loaded.content), `${entry.id}: upstream source must not contain Korean characters`);
  const trimmed = loaded.content.trim();
  assert(!(trimmed.length >= 500 && HTML_BLOCK_START.test(trimmed)), `${entry.id}: must not trigger content-integrity HTML-as-code check`);
  assert.match(entry.githubUrl, /^https:\/\/github\.com\/[^/]+\/[^/]+\/blob\/[0-9a-f]{40}\//, `${entry.id}: githubUrl must pin a 40-char commit SHA`);
}

// Verify series roadmap ordering and part bounds.
const series = JSON.parse(fs.readFileSync(seriesPath, 'utf8'));
assert.equal(series.id, 'antigravity-robotics');
const orders = [];
for (const part of series.parts) {
  assert(part.entries.length > 0, `Part ${part.number} must have entries`);
  assert.equal(part.entries[0].order, part.firstOrder, `Part ${part.number} firstOrder mismatch`);
  assert.equal(part.entries.at(-1).order, part.lastOrder, `Part ${part.number} lastOrder mismatch`);
  for (const item of part.entries) {
    assert(item.title && item.englishTitle, `Part ${part.number} order ${item.order} needs bilingual titles`);
    orders.push(item.order);
  }
}
assert.equal(orders.length, series.total, 'series.total must match total entries');
assert.deepEqual(orders, Array.from({ length: series.total }, (_, i) => i), 'orders must be contiguous 0..total-1');

// Verify every <VerbatimSourceToggle id="..." /> in KO and EN posts resolves and matches 1:1,
// and confirm all planned episodes are present with zero unused/orphan manifest entries.
const koFiles = fs.readdirSync(koPostsDir).filter((f) => /^antigravity-robotics-.*\.mdx$/.test(f)).sort();
assert.equal(koFiles.length, series.total, `Expected all ${series.total} antigravity-robotics KO posts, found ${koFiles.length}`);

const extractIds = (source) => [...source.matchAll(/<VerbatimSourceToggle\b[^>]*\bid="([^"]+)"/g)].map((m) => m[1]);
const usedIds = new Set();
for (const koFile of koFiles) {
  const enFile = `en-${koFile}`;
  const koPath = path.join(koPostsDir, koFile);
  const enPath = path.join(enPostsDir, enFile);
  assert(fs.existsSync(enPath), `Missing English pair: ${enFile}`);
  const koIds = extractIds(fs.readFileSync(koPath, 'utf8'));
  const enIds = extractIds(fs.readFileSync(enPath, 'utf8'));
  for (const id of koIds) {
    assert(seenIds.has(id), `${koFile}: unknown VerbatimSourceToggle id "${id}"`);
    usedIds.add(id);
  }
  assert.deepEqual(enIds, koIds, `${koFile}: KO/EN VerbatimSourceToggle id order mismatch`);
}
const unusedIds = [...seenIds].filter((id) => !usedIds.has(id));
assert.equal(unusedIds.length, 0, `Unused manifest source id(s): ${unusedIds.join(', ')}`);

console.log(`antigravity-robotics-sources: PASS (${manifest.files.length} pinned files, ${series.total} planned episodes, ${koFiles.length} bilingual post pair(s), 0 orphans)`);
