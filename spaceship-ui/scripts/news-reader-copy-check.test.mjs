import assert from 'node:assert/strict';
import { editorialLeaks } from './news-reader-copy-check.mjs';
assert.deepEqual(editorialLeaks('---\nstatus: BACKLOG_CANDIDATE\n---\n생쥐 대상 연구다.\n## 출처\nhttps://doi.org/10.1234/test\n<details>\n<summary>원문 확인 범위</summary>\n보충자료 대조는 미완료다.\n</details>'), []);
assert.deepEqual(editorialLeaks('```yaml\nstatus: BACKLOG_CANDIDATE\n```\n설명'), []);
assert.deepEqual(editorialLeaks('~~~text\nPEER_REVIEWED_FRONTIER\n~~~\n설명'), []);
for (const text of [
  'BACKLOG_CANDIDATE',
  '**rank/contentId/status:** 3',
  '## 후보 기록',
  '## 기록 카드',
  '## Record fields',
  '## Study record',
  'SELECTED · 1위 · 93/100',
  'SELECTED · research draft.',
  'PEER_REVIEWED_FRONTIER',
  'INDUSTRY_TRIGGER',
  'EARLY_SIGNAL',
  'NOT_ENOUGH_DEPTH',
  '(PAPER_EXPLICIT)',
  '<details>BACKLOG_CANDIDATE</details>',
  '- contentId: `test`',
  '- normalizedTitle: `test`',
  '- evidenceGrade: `EARLY_SIGNAL`',
  '- arxivId: 확인되지 않음',
  'Editorial score: 96 / 100',
  '첨부의 97점',
  '비공개 검수본',
  'private review draft',
  'internal review draft',
]) assert(editorialLeaks(text).length > 0, text);

for (const clean of [
  'selected cells were analyzed for gene expression.',
  'candidate genes in the region reached genome-wide significance.',
  'The private review image of the table is excluded under CC BY-NC.',
  'Reviewer 2 considered the work ready for publication after minor revisions.',
  'Weighted F1 score reached 0.90 on the held-out split.',
]) assert.deepEqual(editorialLeaks(clean), [], clean);

console.log('PASS reader-copy regression: metadata leakage rejected; sources, limitations, frontmatter and examples preserved');

assert.deepEqual(editorialLeaks(JSON.stringify({stage: 'QA', articleProgress: {}})), ['non-article-json']);
