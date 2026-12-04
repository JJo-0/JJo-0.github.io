/** Guard original source-PDF pages and per-table math in Information Theory 001.
 * The original PDFs remain hosted at the lecture's official Dropbox links.
 * This HTML audit checks source fidelity/mapping; visual PDF rendering needs live-browser verification.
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
const expectedImages = ['surprisal.svg', 'sensor-joint-law.svg'];
const expectedSourcePages = { slides: [1, 2, 3, 4, 5], notes: [1, 2, 3, 4, 5, 6, 7] };
const sourceFiles = {
  slides: 'EEL_6532_Lec_2_slides.pdf',
  notes: 'EEL6532_Lec_02.pdf',
};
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
function renderedTex(node) {
  return findAll(node, item => item.tagName === 'annotation' && attr(item, 'encoding') === 'application/x-tex').map(item => text(item));
}
function mathFromSource(source) { return [...source.matchAll(texPattern)].map(match => match[1]); }

const results = [];
let koreanMath;
for (const lang of ['ko', 'en']) {
  const filename = lang === 'ko' ? `posts/${slug}.mdx` : `english/en-${slug}.mdx`;
  const source = fs.readFileSync(path.join(root, 'site/content', filename), 'utf8');
  const htmlFile = path.join(dist, lang === 'en' ? 'en/posts' : 'posts', slug, 'index.html');
  const html = fs.readFileSync(htmlFile, 'utf8');
  const dom = parse(html);
  const article = findAll(dom, node => node.tagName === 'article')[0];
  assert.ok(article, `${lang}: article not found`);
  const formulas = mathFromSource(source);
  assert.equal(formulas.length, 108, `${lang}: formula inventory changed`);
  if (lang === 'ko') koreanMath = formulas;
  else assert.deepEqual(formulas, koreanMath, 'KO/EN mathematical notation differs');
  assert.deepEqual(renderedTex(article), formulas, `${lang}: formula output differs from MDX`);
  assert.equal(findAll(article, node => hasClass(node, 'katex')).length, formulas.length);
  assert.equal(findAll(article, node => hasClass(node, 'katex-error')).length, 0);

  const sourceTables = [...source.matchAll(tablePattern)].map(match => mathFromSource(match[1]));
  const tables = findAll(article, node => attr(node, 'data-information-table') !== undefined);
  assert.equal(tables.length, 5, `${lang}: a math table is missing`);
  assert.deepEqual(sourceTables.map(items => items.length), expectedTableCounts);
  for (const [index, table] of tables.entries()) {
    assert.equal(findAll(table, node => node.tagName === 'table').length, 1);
    const regions = findAll(table, node => hasClass(node, 'table-scroll'));
    assert.equal(regions.length, 1, `${lang}: table ${index + 1} needs one scroll region`);
    assert.equal(attr(regions[0], 'role'), 'region');
    assert.equal(attr(regions[0], 'tabindex'), '0');
    assert.ok(attr(regions[0], 'aria-label'));
    assert.equal(findAll(table, node => hasClass(node, 'katex')).length, expectedTableCounts[index]);
    assert.deepEqual(renderedTex(table), sourceTables[index]);
    assert.doesNotMatch(text(table, true), /(?:p|i)_X|L_n|R_n|log₂|\\(?:frac|log|Pr)\b/);
  }

  const pdfViews = findAll(article, node => attr(node, 'data-original-lecture-pdf') !== undefined);
  assert.equal(pdfViews.length, 12, `${lang}: 12 original PDF page views required`);
  for (const kind of ['slides', 'notes']) {
    const views = pdfViews.filter(view => attr(view, 'data-original-document') === kind);
    assert.deepEqual(views.map(view => Number(attr(view, 'data-original-page'))), expectedSourcePages[kind], `${lang}: ${kind} pages skipped or reordered`);
    for (const view of views) {
      const page = Number(attr(view, 'data-original-page'));
      assert.equal(Number(attr(view, 'data-original-total-pages')), expectedSourcePages[kind].length);
      const frames = findAll(view, node => node.tagName === 'iframe');
      assert.equal(frames.length, 1, `${lang}: ${kind} page ${page} needs an original PDF iframe`);
      const frame = frames[0];
      const url = attr(frame, 'src') ?? '';
      assert.ok(url.startsWith('https://www.dropbox.com/scl/fi/'), `${lang}: expected lecture-hosted PDF`);
      assert.ok(url.includes(sourceFiles[kind]), `${lang}: wrong original PDF`);
      assert.ok(url.includes('raw=1'), `${lang}: PDF must be rendered inline, not downloaded`);
      assert.ok(url.includes(`#page=${page}&view=FitH`), `${lang}: wrong PDF page`);
      assert.ok(!url.includes('dl=1'), `${lang}: forced download cannot embed`);
      assert.equal(attr(frame, 'loading'), 'lazy');
      assert.equal(attr(frame, 'referrerpolicy'), 'no-referrer');
      assert.ok((attr(frame, 'title') ?? '').length > 10);
      const links = findAll(view, node => node.tagName === 'a' && attr(node, 'data-original-page-link') !== undefined);
      assert.equal(links.length, 1, `${lang}: PDF page ${page} lacks full source-page link`);
      assert.equal(attr(links[0], 'href'), url);
      assert.equal(attr(links[0], 'target'), '_blank');
    }
  }
  assert.doesNotMatch(source, /guide-page-[1-5]\.svg/, `${lang}: generated substitute still in the source`);
  assert.doesNotMatch(html, /guide-page-[1-5]\.svg/, `${lang}: generated substitute still on the published page`);

  const figures = findAll(article, node => hasClass(node, 'learning-figure'));
  const images = figures.map(figure => findAll(figure, node => node.tagName === 'img')[0]);
  assert.equal(figures.length, 2, `${lang}: the two separately credited supplementary figures must remain`);
  assert.deepEqual(images.map(image => attr(image, 'src')), expectedImages.map(name => assetPrefix + name));
  let imageBytes = 0;
  for (const image of images) {
    const src = attr(image, 'src');
    const bytes = fs.readFileSync(path.join(dist, src));
    const svg = bytes.toString('utf8');
    imageBytes += bytes.length;
    assert.ok((attr(image, 'alt') ?? '').length > 20);
    assert.equal(attr(image, 'loading'), 'lazy');
    assert.equal(attr(image, 'decoding'), 'async');
    assert.equal(image.parentNode.tagName, 'a');
    assert.equal(attr(image.parentNode, 'href'), src);
    for (const dimension of ['width', 'height']) {
      const value = Number(attr(image, dimension));
      assert.ok(value > 0);
      assert.match(svg, new RegExp(`<svg\\b[^>]*\\b${dimension}="${value}"`));
    }
  }
  assert.ok(imageBytes < 100 * 1024);
  assert.doesNotMatch(html, /google-adsense-account|pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle/);
  results.push({lang, formulas: formulas.length, tableMath: expectedTableCounts,
    originalReviewSlides: 5, originalLectureNotes: 7, supplementaryFigures: images.length,
    supplementaryVectorBytes: imageBytes, adLoader: false});
}
console.log('Information Theory 001 original PDF audit passed:', JSON.stringify(results));
