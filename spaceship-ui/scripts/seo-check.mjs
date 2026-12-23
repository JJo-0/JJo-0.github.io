#!/usr/bin/env node
/**
 * SEO metadata validator for Astro posts.
 * Checks that every post in site/content/posts/ has required SEO fields and
 * that site/search-titles.json is usable. With --dist it also checks the built
 * HTML and sitemap, which is what search engines read.
 * Exits with code 1 if any violations are found.
 */

import { existsSync, readFileSync, readdirSync, statSync } from 'fs';
import { basename, join, extname } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import searchTitles from '../site/search-titles.json' with { type: 'json' };
import { SEARCH_TITLE_WIDTH, titleWidth } from '../src/lib/search-title.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const POSTS_DIR = join(__dirname, '..', 'site', 'content', 'posts');

const REQUIRED_FIELDS = ['title', 'description', 'pubDate'];
const DESC_MIN_LENGTH = 10;
const DESC_MAX_LENGTH = 160;

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;

  const fm = {};
  for (const line of match[1].split('\n')) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    const value = line.slice(colonIdx + 1).trim().replace(/^['"]|['"]$/g, '');
    if (key) fm[key] = value;
  }
  return fm;
}

function collectFiles(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    if (entry.startsWith('_')) continue; // skip _template etc
    const fullPath = join(dir, entry);
    if (statSync(fullPath).isDirectory()) {
      files.push(...collectFiles(fullPath));
    } else if (['.md', '.mdx'].includes(extname(entry))) {
      files.push(fullPath);
    }
  }
  return files;
}

const files = collectFiles(POSTS_DIR);
const errors = [];
const slugs = new Set();

for (const file of files) {
  const content = readFileSync(file, 'utf-8');
  const fm = parseFrontmatter(content);
  const rel = file.replace(POSTS_DIR + '/', '');

  if (!fm) {
    errors.push(`${rel}: frontmatter 없음`);
    continue;
  }

  if (fm.pubDate) {
    const id = basename(file, extname(file)).toLowerCase();
    slugs.add(fm.slug || `${fm.pubDate.slice(0, 10)}-${id}`);
  }

  for (const field of REQUIRED_FIELDS) {
    if (!fm[field]) {
      errors.push(`${rel}: '${field}' 누락`);
    }
  }

  if (fm.description) {
    if (fm.description.length < DESC_MIN_LENGTH) {
      errors.push(`${rel}: description 너무 짧음 (${fm.description.length}자, 최소 ${DESC_MIN_LENGTH}자)`);
    }
    if (fm.description.length > DESC_MAX_LENGTH) {
      errors.push(`${rel}: description 너무 김 (${fm.description.length}자, 최대 ${DESC_MAX_LENGTH}자)`);
    }
  }
}

const seenTitles = { ko: new Map(), en: new Map() };
for (const [slug, entry] of Object.entries(searchTitles)) {
  if (!slugs.has(slug)) errors.push(`search-titles.json: 없는 글 '${slug}'`);
  for (const lang of ['ko', 'en']) {
    const title = entry[lang];
    if (title === undefined) continue;
    if (!title.trim() || titleWidth(title) > SEARCH_TITLE_WIDTH) {
      errors.push(`search-titles.json: ${slug} ${lang} 제목 폭 ${titleWidth(title)} (1~${SEARCH_TITLE_WIDTH})`);
    }
    if (seenTitles[lang].has(title)) errors.push(`search-titles.json: ${lang} 제목 중복 ${slug} = ${seenTitles[lang].get(title)}`);
    seenTitles[lang].set(title, slug);
  }
  for (const key of ['koDescription', 'enDescription']) {
    const length = entry[key]?.length;
    if (length !== undefined && (length < 40 || length > DESC_MAX_LENGTH)) errors.push(`search-titles.json: ${slug} ${key} ${length}자`);
  }
}

if (process.argv.includes('--dist')) checkDist();

function checkDist() {
  const DIST = join(__dirname, '..', 'dist');
  const ORIGIN = 'https://jjo-0.github.io';
  if (!existsSync(join(DIST, 'sitemap-index.xml'))) {
    errors.push('dist: sitemap-index.xml 없음 (먼저 pnpm build)');
    return;
  }
  const sitemapUrls = new Set();
  for (const name of readdirSync(DIST).filter(name => /^sitemap-\d+\.xml$/.test(name))) {
    for (const [, url] of readFileSync(join(DIST, name), 'utf-8').matchAll(/<loc>([^<]+)<\/loc>/g)) sitemapUrls.add(url);
  }
  const titles = new Map();
  for (const url of sitemapUrls) {
    const path = decodeURIComponent(new URL(url).pathname);
    const file = join(DIST, path, 'index.html');
    if (!existsSync(file)) {
      errors.push(`sitemap: HTML 없는 주소 ${path}`);
      continue;
    }
    const html = readFileSync(file, 'utf-8');
    const head = html.slice(0, html.indexOf('</head>'));
    if (/<meta name="robots" content="[^"]*noindex/.test(head)) errors.push(`sitemap: noindex 페이지 ${path}`);
    if (!/^\/(en\/)?posts\/[^/]+\/$/.test(path)) continue;

    const canonical = head.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    if (canonical !== url) errors.push(`${path}: canonical ${canonical}`);
    for (const [, href] of head.matchAll(/<link rel="alternate" hreflang="[^"]+" href="([^"]+)"/g)) {
      if (href.startsWith(ORIGIN) && !href.endsWith('/')) errors.push(`${path}: 리디렉션되는 hreflang ${href}`);
    }
    if (!head.includes('"@type":"BlogPosting"')) errors.push(`${path}: BlogPosting 구조화 데이터 없음`);
    const title = head.match(/<title>([^<]*)<\/title>/)?.[1];
    if (!title) errors.push(`${path}: title 없음`);
    else if (titles.has(title)) errors.push(`${path}: title 중복 ${titles.get(title)}`);
    titles.set(title, path);
  }
  console.log(`dist: 검색 대상 ${sitemapUrls.size}개 주소, 글 ${titles.size}개 확인`);
}

if (errors.length > 0) {
  console.error(`\n❌ SEO check 실패 — ${errors.length}개 문제 발견:\n`);
  for (const e of errors) console.error(`  • ${e}`);
  console.error('');
  process.exit(1);
} else {
  console.log(`✅ SEO check 통과 — ${files.length}개 포스트 모두 정상`);
}
