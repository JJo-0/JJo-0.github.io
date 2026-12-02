/** A disposable cache of deterministic image derivatives, never of build results. */
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';

const digest = value => createHash('sha256').update(value).digest('hex');
function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value).sort().map(key => [key, stable(value[key])]));
  return value;
}
const serialize = value => JSON.stringify(stable(value));

async function atomicWrite(file, data) {
  const temporary = file + '.tmp-' + randomUUID();
  try {
    await fs.writeFile(temporary, data, { flag: 'wx' });
    await fs.rename(temporary, file);
  } finally {
    await fs.rm(temporary, { force: true }).catch(() => {});
  }
}

export function createLecturePreviewCache({ directory, identity, inspect }) {
  const namespace = digest(serialize({ schema: 1, identity }));
  const stats = { hits: 0, misses: 0, invalid: 0, writes: 0, errors: 0, restoredBytes: 0 };
  const key = request => digest(serialize({ namespace, request }));

  async function validateCandidate(request, candidate, seen) {
    const { width, height, data } = candidate;
    if (!request.widths.includes(width) || seen.has(width) || !Number.isInteger(height) || height <= 0 ||
        !Buffer.isBuffer(data) || !data.length || data.length >= request.originalBytes * request.maxBytesRatio ||
        Math.abs(height - request.height * width / request.width) > 1) {
      throw new Error('Invalid cached lecture preview dimensions or size');
    }
    seen.add(width);
    const meta = await inspect(data);
    if (meta.format !== 'webp' || meta.width !== width || meta.height !== height || (meta.pages ?? 1) !== 1) {
      throw new Error('Invalid cached lecture preview format');
    }
  }

  return {
    stats, namespace, key,
    async read(request) {
      if (!directory) {
        stats.misses++;
        return null;
      }
      let hasEntry = false;
      try {
        const entryDir = path.join(directory, key(request));
        const text = await fs.readFile(path.join(entryDir, 'entry.json'), 'utf8');
        hasEntry = true;
        const envelope = JSON.parse(text);
        if (typeof envelope.payload !== 'string' || digest(envelope.payload) !== envelope.sha256) {
          throw new Error('Invalid cached lecture preview manifest checksum');
        }
        const entry = JSON.parse(envelope.payload);
        if (entry.schema !== 1 || entry.namespace !== namespace || serialize(entry.request) !== serialize(request) ||
            !Array.isArray(entry.candidates) || entry.candidates.length > request.widths.length) {
          throw new Error('Incompatible cached lecture previews');
        }
        const candidates = [];
        const seen = new Set();
        for (const record of entry.candidates) {
          // Construct paths from the expected numeric width, never from cache metadata.
          if (!request.widths.includes(record.width)) throw new Error('Unexpected cached preview width');
          const data = await fs.readFile(path.join(entryDir, record.width + '.webp'));
          if (data.length !== record.bytes || digest(data) !== record.sha256) throw new Error('Corrupt cached preview');
          const candidate = { width: record.width, height: record.height, data };
          await validateCandidate(request, candidate, seen);
          candidates.push(candidate);
        }
        const ordered = candidates.map(c => c.width);
        if (serialize(ordered) !== serialize(request.widths.filter(w => seen.has(w)))) throw new Error('Unordered cached previews');
        stats.hits++;
        stats.restoredBytes += candidates.reduce((sum, c) => sum + c.data.length, 0);
        return candidates;
      } catch (error) {
        stats.misses++;
        if (hasEntry) stats.invalid++;
        else if (error.code !== 'ENOENT') stats.errors++;
        // A missing, damaged or unavailable cache must take the normal encode path.
        return null;
      }
    },
    async write(request, candidates) {
      if (!directory) return false;
      try {
        const seen = new Set();
        for (const candidate of candidates) await validateCandidate(request, candidate, seen);
        const widths = candidates.map(c => c.width);
        if (serialize(widths) !== serialize(request.widths.filter(w => seen.has(w)))) throw new Error('Unordered generated previews');
        const entryDir = path.join(directory, key(request));
        await fs.mkdir(entryDir, { recursive: true });
        const records = [];
        for (const { width, height, data } of candidates) {
          await atomicWrite(path.join(entryDir, width + '.webp'), data);
          records.push({ width, height, bytes: data.length, sha256: digest(data) });
        }
        const payload = serialize({ schema: 1, namespace, request, candidates: records });
        // Publish metadata last, after every referenced file is complete.
        await atomicWrite(path.join(entryDir, 'entry.json'), JSON.stringify({ sha256: digest(payload), payload }) + '\n');
        stats.writes++;
        return true;
      } catch {
        // Storage is optional: the caller already has the freshly generated bytes.
        stats.errors++;
        return false;
      }
    },
  };
}
