import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function editorialLeaks(source) {
  // A bookkeeping receipt must never replace an article and pass prose checks.
  try {
    const parsed = JSON.parse(source);
    if (parsed && typeof parsed === 'object') return ['non-article-json'];
  } catch { /* Ordinary MDX is not JSON. */ }

  // Frontmatter and fenced examples are not reader prose. Collapsed prose is.
  const body = source.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, '')
    .replace(/<!--[^]*?-->/g, '')
    .replace(/^(`{3,}|~{3,})[^\n]*\n[^]*?^\1\s*$/gm, '');
  const rules = [
    ['candidate-state', /\b(?:BACKLOG_CANDIDATE|PEER_REVIEWED_FRONTIER|INDUSTRY_TRIGGER|EARLY_SIGNAL|NOT_ENOUGH_DEPTH|PAPER_EXPLICIT)\b/],
    ['selected-banner', /\bSELECTED\b[^\n]*(?:·|\d+\s*\/\s*100|연구 초안|research draft|Top\s*[123])/],
    ['internal-field', /\b(?:contentId|normalizedTitle|evidenceGrade|arxivId|rank\s*\/\s*contentId|title\s*\/\s*normalizedTitle|DOI\s*\/\s*arxivId)\b/],
    ['candidate-section', /^#{1,6}\s+(?:후보 기록|기록|기록 카드|기록 필드|Record card|Record fields|Study record|후보 보류 이유와 재검토 트리거|Why the candidate was held and what would prompt another review)\s*$/m],
    ['editorial-score', /(?:중요도\s*\d+\s*\+\s*새로움|(?:선정|후보|편집)\s*점수|기준일[^\n]*\d+\s*\/\s*100|첨부의\s*\d+점|(?:Selection|Editorial|Candidate|Supplied)\s+score\b|후보 상태|Candidate status|제작 중인 해설|Commentary in progress|비공개 검수본|비공개 작업본|비공개 교정본|비공개 초안|연구 초안|연구 작업본|private review (?:copy|draft)|internal review draft|\bresearch draft\b|발행 준비 완료|공개 준비 완료로 표시하지 않는다|marked ready for publication|not yet[^\n]*ready for publication|오늘\s+편집안|이번\s+편집안|제공된\s+편집안|첨부\s*편집안|첨부\s*선정안|첨부\s*초안|첨부\s*후보안|보류\s*후보|supplied editorial|supplied selection|supplied draft|candidate draft)/i],
  ];
  return rules.filter(([, pattern]) => pattern.test(body)).map(([id]) => id);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const postsDir = new URL('../site/content/posts/', import.meta.url);
  const englishDir = new URL('../site/content/english/', import.meta.url);
  const manifestUrl = new URL('../site/english-edition.json', import.meta.url);
  const explicit = process.argv.slice(2);
  let files = explicit;
  if (!files.length) {
    const publishedKoNames = fs.readdirSync(postsDir).filter((name) => {
      if (!/^2026-\d{2}-\d{2}.*-(?:news|frontier-one)\.mdx$/.test(name)) return false;
      const frontmatter = fs.readFileSync(new URL(name, postsDir), 'utf8').split('---')[1] || '';
      return !/^draft:\s*true\s*$/m.test(frontmatter);
    });
    const koSet = new Set(publishedKoNames);
    const manifest = JSON.parse(fs.readFileSync(manifestUrl, 'utf8'));
    const pairedEnFiles = (manifest.pairs || [])
      .filter((pair) => koSet.has(pair.koFile) && pair.enFile)
      .map((pair) => new URL(pair.enFile, englishDir))
      .filter((url) => {
        if (!fs.existsSync(url)) return false;
        const frontmatter = fs.readFileSync(url, 'utf8').split('---')[1] || '';
        return !/^draft:\s*true\s*$/m.test(frontmatter);
      })
      .map((url) => fileURLToPath(url));
    files = [
      ...publishedKoNames.map((name) => fileURLToPath(new URL(name, postsDir))),
      ...pairedEnFiles,
    ];
  }
  let failed = false;
  for (const file of files) {
    const issues = editorialLeaks(fs.readFileSync(file, 'utf8'));
    if (issues.length) { failed = true; console.error(`${file}: ${issues.join(', ')}`); }
  }
  if (failed) process.exitCode = 1;
  else console.log(`Reader-copy check PASS: ${files.length} articles. Source, rights, depth and rendering require separate review.`);
}
