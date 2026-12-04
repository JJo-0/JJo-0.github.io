/** Guard the two reader defects reported for Information Theory 001.
 * Run after Astro's build: node scripts/information-theory-rendering-audit.mjs
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.resolve(root, process.argv[2] ?? 'dist');
const slug = 'information-theory-001-why-information-is-logarithmic';
const assetPrefix = `/assets/posts/${slug}/`;
const expectedImages = [
  'guide-page-1.svg', 'guide-page-2.svg', 'guide-page-3.svg', 'surprisal.svg',
  'guide-page-4.svg', 'guide-page-5.svg', 'sensor-joint-law.svg',
];
const expectedTableCounts = [2, 9, 8, 4, 13];
const texPattern = /<Math\b[^>]*tex=\{String\.raw`([^`]+)`\}/g;
const tablePattern = /<InformationTable\b[^>]*>\s*([\s\S]*?)\s*<\/InformationTable>/g;
function attr(node, name) { return node.attrs?.find(item => item.name === name)?.value; }
function hasClass(node, name) { return (attr(node, 'class') ?? '').split(/\s+/).includes(name); }
function findAll(node, predicate) {
  return [...(predicate(node) ? [node] : []), ...(node.childNodes ?? []).flatMap(child => findAll(child, predicate))];
}
function text(node, skipMath = false) {
  if (skipMath && (hasClass(node, 'katex') || ['annotation', 'script', 'style'].includes(node.tagName))) return '';
  return node.nodeName === '#text' ? node.value : (node.childNodes ?? []).map(child => text(child, skipMath)).join('');
}
function renderedTex(node) { return findAll(node, item => item.tagName === 'annotation' && attr(item, 'encoding') === 'application/x-tex').map(item => text(item)); }
function mathFromSource(source) { return [...source.matchAll(texPattern)].map(match => match[1]); }
const results = [];
let koreanMath;
for (const lang of ['ko', 'en']) {
  const file = path.join(root, 'site/content', lang === 'ko' ? `posts/${slug}.mdx` : `english/en-${slug}.mdx`);
  const source = fs.readFileSync(file, 'utf8');
  const htmlFile = path.join(dist, lang === 'en' ? 'en/posts' : 'posts', slug, 'index.html');
  const html = fs.readFileSync(htmlFile, 'utf8');
  const dom = parse(html);
  const article = findAll(dom, node => node.tagName === 'article')[0];
  assert.ok(article, `${lang}: no article`);
  const formulas = mathFromSource(source);
  assert.equal(formulas.length, 108, `${lang}: formula inventory changed`);
  if (lang === 'ko') koreanMath = formulas;
  else assert.deepEqual(formulas, koreanMath, 'KO/EN mathematical notation differs');
  assert.deepEqual(renderedTex(article), formulas, `${lang}: rendered formulas differ from MDX`);
  assert.equal(findAll(article, node => hasClass(node, 'katex')).length, formulas.length);
  assert.equal(findAll(article, node => hasClass(node, 'katex-error')).length, 0);

  const sourceTables = [...source.matchAll(tablePattern)].map(match => mathFromSource(match[1]));
  const tables = findAll(article, node => attr(node, 'data-information-table') !== undefined);
  assert.equal(tables.length, 5, `${lang}: missing compact table`);
  assert.deepEqual(sourceTables.map(formulas => formulas.length), expectedTableCounts);
  for (const [index, table] of tables.entries()) {
    assert.equal(findAll(table, node => node.tagName === 'table').length, 1);
    const regions = findAll(table, node => hasClass(node, 'table-scroll'));
    assert.equal(regions.length, 1, `${lang}: table ${index + 1} must have exactly one scroll region`);
    assert.equal(attr(regions[0], 'role'), 'region');
    assert.equal(attr(regions[0], 'tabindex'), '0');
    assert.ok(attr(regions[0], 'aria-label'));
    assert.equal(findAll(table, node => hasClass(node, 'katex')).length, expectedTableCounts[index]);
    assert.deepEqual(renderedTex(table), sourceTables[index]);
    assert.doesNotMatch(text(table, true), /(?:p|i)_X|L_n|R_n|log₂|\\(?:frac|log|Pr)\b/, `${lang}: raw table notation escaped typesetting`);
  }

  const figures = findAll(article, node => hasClass(node, 'learning-figure'));
  const images = figures.map(figure => findAll(figure, node => node.tagName === 'img')[0]);
  assert.equal(figures.length, 7, `${lang}: a source-page guide is still only a link`);
  assert.deepEqual(images.map(image => attr(image, 'src')), expectedImages.map(name => assetPrefix + name));
  let imageBytes = 0;
  for (const [index, image] of images.entries()) {
    const src = attr(image, 'src');
    const bytes = fs.readFileSync(path.join(dist, src));
    const svg = bytes.toString('utf8');
    imageBytes += bytes.length;
    assert.ok(attr(image, 'alt')?.length > 20, `${lang}: missing descriptive alt text`);
    assert.equal(attr(image, 'loading'), 'lazy');
    assert.equal(attr(image, 'decoding'), 'async');
    for (const dimension of ['width', 'height']) {
      const value = Number(attr(image, dimension));
      assert.ok(value > 0);
      assert.match(svg, new RegExp(`<svg\\b[^>]*\\b${dimension}="${value}"`), `${lang}: incorrect intrinsic dimensions for ${src}`);
    }
    assert.equal(image.parentNode.tagName, 'a');
    assert.equal(attr(image.parentNode, 'href'), src);
    assert.equal(attr(image.parentNode, 'target'), '_blank');
    assert.match(attr(image.parentNode, 'aria-label') ?? '', /.+/);
    assert.doesNotMatch(svg, /<script\b|<foreignObject\b|\b(?:href|xlink:href)="https?:/i);
    const page = /guide-page-(\d)/.exec(src)?.[1];
    if (page) {
      const sourceLinks = findAll(figures[index], node => node.tagName === 'a' && (attr(node, 'href') ?? '').includes(`rlkey=c7m7i1ia4vz4arfie973j3j4o#page=${page}`));
      assert.equal(sourceLinks.length, 1, `${lang}: guide page ${page} lost its original PDF mapping`);
    }
  }
  assert.ok(imageBytes < 100 * 1024, `${lang}: vector figure budget exceeds 100 KiB`);
  assert.doesNotMatch(html, /google-adsense-account|pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle/, `${lang}: anchor advertisements can cover the lesson`);
  results.push({ lang, formulas: formulas.length, tableMath: expectedTableCounts, inlineFigures: images.length, vectorBytes: imageBytes, adLoader: false });
}
console.log('Information Theory 001 rendered audit passed:', JSON.stringify(results));
