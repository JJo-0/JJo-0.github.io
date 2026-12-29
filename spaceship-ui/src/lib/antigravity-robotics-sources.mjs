import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const DEFAULT_DIRECTORY = path.resolve('src/data/antigravity-robotics');
const digest = (value) => createHash('sha256').update(value).digest('hex');

/**
 * @typedef {object} VerbatimSourceEntry
 * @property {string} id
 * @property {string} repo
 * @property {string} commit
 * @property {string} license
 * @property {string} upstreamPath
 * @property {string} localPath
 * @property {string} language
 * @property {number} bytes
 * @property {number} lines
 * @property {string} sha256
 * @property {string} githubUrl
 */

/**
 * @typedef {VerbatimSourceEntry & { content: string }} VerbatimSource
 */

/** Load the pinned manifest metadata for verbatim upstream source toggles. */
export function loadVerbatimManifest(directory = DEFAULT_DIRECTORY) {
  const manifestPath = path.join(directory, 'manifest.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  if (manifest.schemaVersion !== 1 || !Array.isArray(manifest.files)) {
    throw new Error(`Invalid antigravity-robotics source manifest: ${manifestPath}`);
  }
  return /** @type {{ schemaVersion: number, upstreamRepos: Record<string, unknown>, files: VerbatimSourceEntry[] }} */ (manifest);
}

/**
 * List all pinned verbatim source entries without reading file payloads.
 * @returns {readonly VerbatimSourceEntry[]}
 */
export function listVerbatimSources(directory = DEFAULT_DIRECTORY) {
  return Object.freeze(loadVerbatimManifest(directory).files.map((entry) => Object.freeze({ ...entry })));
}

/**
 * Load one verbatim upstream file and verify its byte length and SHA-256
 * checksum against manifest.json. No rewriting occurs here.
 * @param {string} id
 * @param {string} [directory]
 * @returns {Readonly<VerbatimSource>}
 */
export function loadVerbatimSource(id, directory = DEFAULT_DIRECTORY) {
  const manifest = loadVerbatimManifest(directory);
  const entry = manifest.files.find((item) => item.id === id);
  if (!entry) {
    throw new Error(`Unknown antigravity-robotics verbatim source id: ${id}`);
  }
  const sourcesRoot = path.resolve(directory, 'sources');
  const resolved = path.resolve(sourcesRoot, entry.localPath);
  if (!resolved.startsWith(`${sourcesRoot}${path.sep}`)) {
    throw new Error(`Verbatim source path escapes sources directory: ${entry.localPath}`);
  }
  const buffer = fs.readFileSync(resolved);
  if (buffer.length !== entry.bytes || digest(buffer) !== entry.sha256) {
    throw new Error(`Verbatim source checksum mismatch: ${id} (${entry.localPath})`);
  }
  return Object.freeze({ ...entry, content: buffer.toString('utf8') });
}
