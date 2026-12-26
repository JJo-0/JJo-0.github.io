import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  checkDesign,
  checkMerge,
  checkOutline,
  checkResearch,
  checkSynthesis,
  decide,
  changedSections,
  hashFiles,
  nextStep,
} from './deep-post.mjs';

const example = () =>
  JSON.parse(fs.readFileSync(new URL('./example.job.json', import.meta.url), 'utf8'));
const has = (issues, part) =>
  assert.ok(
    issues.some((issue) => issue.includes(part)),
    issues.join('\n')
  );
const review = (overall, changes = {}, extra = {}) => ({
  overall,
  axes: {
    accuracy: 8,
    evidence: 8,
    depth: 8,
    structure: 8,
    readability: 8,
    visuals: 8,
    reproducibility: 8,
    ...changes,
  },
  reviewerSession: 'reviewer',
  writerSession: 'writer',
  contentSha256: 'abc',
  blocking: [],
  checked: ['ran the code'],
  scope: 'full',
  ...extra,
});

test('the example passes every planning gate', () => {
  const job = example();
  for (const check of [checkOutline, checkResearch, checkSynthesis, checkDesign])
    assert.deepEqual(check(job), []);
});

test('the outline needs both plans', () => {
  const job = example();
  job.visualizationPlan[0].aspectRatio = 'wide';
  delete job.literatureSearchStrategy.micro;
  has(checkOutline(job), 'aspectRatio');
  has(checkOutline(job), 'micro');
});

test('a research loop cannot stop while it still finds things', () => {
  const job = example();
  job.research.design.at(-1).openQuestions = ['one more?'];
  has(checkResearch(job), 'not settled');
});

test('claims need evidence that fits their label', () => {
  const job = example();
  job.claims[0].evidence = [];
  has(checkSynthesis(job), 'needs evidence');
  const other = example();
  other.claims[0].after = [other.claims[1].id];
  other.claims[1].after = [other.claims[0].id];
  has(checkSynthesis(other), 'cycle');
});

test('unverified claims and closed figures stay out', () => {
  const job = example();
  job.claims[0].label = 'unverified';
  has(checkDesign(job), 'unverified');
  const other = example();
  Object.assign(other.visualizationPlan[0], {
    origin: 'source-figure',
    source: other.sources[0].id,
    locator: 'Fig. 2',
  });
  has(checkDesign(other), 'not reusable');
});

test('a revision is kept only when it does not lose', () => {
  assert.equal(decide(review(7), review(7.5), 1).action, 'accept');
  assert.equal(decide(review(7), review(7, { depth: 9, visuals: 7 }), 1).action, 'accept');
  assert.equal(decide(review(7), review(7, { depth: 7 }), 1).action, 'revert-and-stop');
  assert.equal(decide(review(7), review(6.5, { depth: 10 }), 1).action, 'revert-and-stop');
  assert.equal(decide(review(7), review(8), 4).action, 'accept-and-stop');
  assert.throws(() => decide(review(7), review(11), 1), /overall/);
});

test('merging needs a separate session, the same text and green CI', () => {
  const now = { contentSha256: 'abc', ci: 'success' };
  assert.deepEqual(checkMerge(review(8), now), []);
  has(checkMerge(review(7.9), now), 'below 8');
  has(checkMerge(review(9, { accuracy: 5 }), now), 'floor');
  has(checkMerge(review(9, {}, { blocking: ['wrong sign'] }), now), 'blocking');
  has(checkMerge(review(9, {}, { reviewerSession: 'writer' }), now), 'different session');
  has(checkMerge(review(9), { ...now, contentSha256: 'xyz' }), 'text changed');
  has(checkMerge(review(9), { ...now, ci: 'pending' }), 'CI');
  has(checkMerge(review(9, {}, { scope: 'changed' }), now), 'full text');
});

test('the hash follows the content, not the order', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'deep-post-'));
  const [a, b] = ['a.mdx', 'b.mdx'].map((name) => path.join(dir, name));
  fs.writeFileSync(a, 'one');
  fs.writeFileSync(b, 'two');
  const first = hashFiles([a, b]);
  assert.equal(first, hashFiles([b, a]));
  fs.writeFileSync(b, 'three');
  assert.notEqual(first, hashFiles([a, b]));
  fs.rmSync(dir, { recursive: true });
});

test('the router asks only for work that is still missing', () => {
  const job = example();
  assert.equal(nextStep(job).step, 'visuals');
  assert.equal(nextStep(job).run[0].by, 'code');
  job.research.design.at(-1).openQuestions = ['why eight boxes?'];
  const research = nextStep(job);
  assert.deepEqual(
    research.run.map((item) => item.track),
    ['design']
  );
  assert.deepEqual(research.run[0].ask, ['why eight boxes?']);
  assert.ok(research.run[0].alreadyRead.includes('goldfeld'));
});

test('a revision of a finished post skips planning and research', () => {
  const job = { entry: 'revise', state: { contentSha256: 'abc' } };
  assert.equal(nextStep(job).step, 'checks');
  job.state.checkedSha256 = 'abc';
  assert.equal(nextStep(job).run[0].scope, 'full');
  job.reviews = [review(7, { visuals: 5 }, { contentSha256: 'old' })];
  assert.equal(nextStep(job).run[0].scope, 'changed');
  job.reviews.push(review(8.5, {}, { scope: 'changed' }));
  assert.equal(nextStep(job).run[0].scope, 'full');
  job.reviews = [review(7, { visuals: 5 })];
  assert.equal(nextStep(job).step, 'revise');
  assert.equal(nextStep(job).run[0].weakest[0], 'visuals');
});

test('the router merges, waits, reverts and stops on budget', () => {
  const state = { contentSha256: 'abc', checkedSha256: 'abc', ci: 'success' };
  const job = { entry: 'revise', state, reviews: [review(8)] };
  assert.equal(nextStep(job).step, 'merge');
  state.ci = 'pending';
  assert.equal(nextStep(job).step, 'wait');
  state.ci = 'success';
  job.reviews = [review(7.5, {}, { contentSha256: 'old' }), review(7)];
  assert.match(nextStep(job).why, /lost points/);
  state.tokensSpent = 1e9;
  assert.match(nextStep(job).why, /budget/);
});

test('only changed sections are sent back to a reviewer', () => {
  const before = 'top\n## A\none\n```\n## not a heading\n```\n## B\ntwo';
  assert.deepEqual(changedSections(before, before.replace('two', 'three')), {
    changed: ['B'],
    removed: [],
  });
  assert.deepEqual(changedSections(before, before.replace('## A', '## C')), {
    changed: ['C'],
    removed: ['A'],
  });
});
