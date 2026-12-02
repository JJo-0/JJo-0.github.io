import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { englishShardPlan, smokeShardPlan, sourceSha, validateShardReceipts } from './ci-shard-contract.mjs';

const args = process.argv.slice(2);
assert.equal(args.length, 6, 'Usage: --suite english|smoke --total N --receipts DIRECTORY');
const options = new Map();
for (let index = 0; index < args.length; index += 2) {
  assert(['--suite', '--total', '--receipts'].includes(args[index]) && !options.has(args[index]), 'Invalid or repeated argument');
  options.set(args[index], args[index + 1]);
}
const suite = options.get('--suite');
assert(['english', 'smoke'].includes(suite), 'Unknown suite');
const totalText = options.get('--total');
assert(/^[1-9]\d*$/.test(totalText), 'Invalid shard total');
const total = Number(totalText);
const plan = suite === 'english'
  ? englishShardPlan(JSON.parse(fs.readFileSync(new URL('../site/english-edition.json', import.meta.url), 'utf8')), total)
  : smokeShardPlan(total);
const directory = options.get('--receipts');
assert(fs.statSync(directory).isDirectory(), 'Receipt path must be a directory');
const files = fs.readdirSync(directory, { recursive: true })
  .filter(file => file.endsWith('.json'))
  .map(file => path.join(directory, file))
  .filter(file => fs.statSync(file).isFile());
// Each suite has its own artifact directory. Reject unknown JSON instead of
// silently filtering away missing, malformed, stale, or wrong-suite evidence.
const receipts = files.map(file => JSON.parse(fs.readFileSync(file, 'utf8')));
const result = validateShardReceipts({ suite, plan, receipts, head: sourceSha(),
  // A rerun of failed jobs can reuse passed shards from an earlier attempt of
  // this exact workflow run and source SHA. Attempt remains receipt metadata.
  runId: process.env.GITHUB_RUN_ID || null });
console.log(`ci-shard-aggregate: PASS ${JSON.stringify(result)}`);
