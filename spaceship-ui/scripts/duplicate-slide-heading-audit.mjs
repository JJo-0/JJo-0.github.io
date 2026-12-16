import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const roots = [
  path.join(process.cwd(), 'site', 'content', 'posts'),
  path.join(process.cwd(), 'site', 'content', 'english'),
];

// A source caption already identifies the lecture, source page and slide number.
// Headings should communicate the learning objective rather than repeat that locator.
const pagePrefixes = [
  /^(?:(?:UF\s+)?Lecture\s+\d+\s+원본\s+\d+(?:[–-]\d+)?쪽)/i,
  /^(?:UF\s+)?원본(?:\s+복습\s+슬라이드|\s+슬라이드)?\s+\d+(?:[–-]\d+)?쪽/i,
  /^원본\s+복습\s+슬라이드\s+\d+\/\d+/i,
  /^(?:하편\s+)?\d+쪽/,
  /^(?:PDF\s+)?\d+쪽/,
  /^PDF\s+page\s+\d+/i,
  /^P\d{3}\./,
  /^1-\d+\./,
  /^(?:슬라이드|Slide|Page)\s+\d+/i,
  /^(?:Original\s+)?(?:UF\s+)?(?:Lecture\s+\d+\s+)?(?:original\s+|source\s+|review\s+)?slides?\s+\d+/i,
  /^(?:Original\s+)?pages?\s+\d+/i,
  /^Source\s+slide\s+\d+/i,
  /^CS329Z\s+(?:page\s+)?\d+/i,
  /^Part\s+II,\s*(?:p\.|page)\s*\d+/i,
  /^Second\s+half,\s*slide\s*\d+/i,
];

function hasRedundantSourceHeading(heading, following) {
  const content = heading.replace(/^#{2,4}\s+/, '').replace(/^\d+\.\s+/, '');
  if (!pagePrefixes.some((regex) => regex.test(content))) return false;
  return /<(?:OriginalLecturePdfPage|CommunicationSlide|LearningFigure|SegmentationLectureSlide|BenchmarkLecturePage|BenchmarkHleFigure|figure|img)\b/i.test(following);
}

for (const [heading, following, expected] of [
  ['## Lecture 17 원본 4쪽', '<OriginalLecturePdfPage lecture={17} page={4} />', true],
  ['## 12. Lecture 17 원본 4쪽 — 무손실 부호', '<OriginalLecturePdfPage page={4} />', true],
  ['## 1-46. 네트워크 성능', '<CommunicationSlide slide={46} />', true],
  ['## P032. 네 가지 출력 형식', '<SegmentationLectureSlide page={32} />', true],
  ['## 조건부 상호정보량의 정의', '<OriginalLecturePdfPage page={4} />', false],
  ['## 2. 원본 Figure 1의 설명', '<LearningFigure />', false],
  ['## 2026년 이후 연구 방향', '<figure />', false],
]) {
  assert.equal(hasRedundantSourceHeading(heading, following), expected, heading);
}

function allPosts(root) {
  if (!fs.existsSync(root)) return [];
  return fs.readdirSync(root, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(root, entry.name);
    if (entry.isDirectory()) return allPosts(file);
    return /\.mdx?$/.test(entry.name) ? [file] : [];
  });
}

const errors = [];
let scanned = 0;
for (const file of roots.flatMap(allPosts)) {
  scanned += 1;
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  let fence = false;
  for (let i = 0; i < lines.length; i += 1) {
    if (/^\s*(?:`{3,}|~{3,})/.test(lines[i])) {
      fence = !fence;
      continue;
    }
    if (fence || !/^#{2,4}\s+/.test(lines[i])) continue;
    const following = lines.slice(i + 1, i + 15).join('\n');
    if (hasRedundantSourceHeading(lines[i], following)) {
      errors.push(`${path.relative(process.cwd(), file)}:${i + 1}: ${lines[i]}`);
    }
  }
}

if (errors.length) {
  console.error(`Redundant lecture/page headings (${errors.length}):\n${errors.join('\n')}`);
  process.exitCode = 1;
} else {
  console.log(`Lecture-page heading check passed for ${scanned} KO/EN posts.`);
}
