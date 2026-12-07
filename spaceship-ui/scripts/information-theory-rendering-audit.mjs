/** Guard original Lecture 2 review slides, faithful typeset lecture equations and tables.
 * Handwritten page images are intentionally absent from the reading surface.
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
const expectedSourcePages = { slides: [1, 2, 3, 4, 5] };
const sourceFiles = { slides: 'EEL_6532_Lec_2_slides.pdf' };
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
  assert.equal(formulas.length, 110, `${lang}: formula inventory changed`);
  assert.ok(formulas.some(tex => tex.includes(String.raw`\Pr(\mathrm{heads})`)), `${lang}: fair/biased coin transcription missing`);
  assert.ok(formulas.some(tex => tex.includes(String.raw`h(n+1)&\ge h(n)`)), `${lang}: entropy axioms transcription missing`);
  assert.doesNotMatch(source, /<OriginalLecturePdfPage[^>]*kind="notes"/, `${lang}: handwritten source page scans must not appear`);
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
  assert.equal(pdfViews.length, 5, `${lang}: exactly five original review slides required`);
  assert.equal(pdfViews.filter(node => attr(node, 'data-original-document') === 'notes').length, 0, `${lang}: handwritten pages must be typeset, not rendered`);
  for (const kind of ['slides']) {
    const views = pdfViews.filter(view => attr(view, 'data-original-document') === kind);
    assert.deepEqual(views.map(view => Number(attr(view, 'data-original-page'))), expectedSourcePages[kind],
      `${lang}: ${kind} pages skipped or reordered`);
    for (const view of views) {
      const page = Number(attr(view, 'data-original-page'));
      assert.equal(Number(attr(view, 'data-original-total-pages')), expectedSourcePages[kind].length);
      const painters = findAll(view, node => node.tagName === 'original-pdf-canvas');
      assert.equal(painters.length, 1, `${lang}: ${kind} page ${page} needs one-page PDF.js renderer`);
      const url = attr(painters[0], 'data-pdf-src') ?? '';
      assert.ok(url.startsWith('https://dl.dropboxusercontent.com/scl/fi/'),
        `${lang}: require direct, non-redirecting and CORS-enabled original Dropbox PDF source`);
      assert.ok(url.includes(sourceFiles[kind]), `${lang}: wrong original PDF source`);
      assert.ok(url.includes('rlkey='), `${lang}: lost public original-source access token`);
      assert.equal(Number(attr(painters[0], 'data-page')), page, `${lang}: wrong canvas page number`);
      const canvases = findAll(view, node => node.tagName === 'canvas');
      assert.equal(canvases.length, 1, `${lang}: page ${page} must render onto one original-PDF canvas`);
      for (const dimension of ['width', 'height']) {
        assert.ok(Number(attr(canvases[0], dimension)) > 0, `${lang}: canvas placeholder size missing`);
      }
      assert.equal(findAll(view, node => node.tagName === 'iframe').length, 0,
        `${lang}: redirected PDF iframe loses exact page selection`);
      const links = findAll(view, node => node.tagName === 'a' && attr(node, 'data-original-page-link') !== undefined);
      assert.equal(links.length, 1, `${lang}: original PDF source link missing for page ${page}`);
      assert.ok((attr(links[0], 'href') ?? '').startsWith('https://www.dropbox.com/scl/fi/'));
      assert.equal(attr(links[0], 'target'), '_blank');
      assert.equal(Number(attr(links[0], 'data-original-page-number')), page);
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
    originalReviewSlides: 5, handwrittenNoteImages: 0, transcribedFormulaGroups: 2, supplementaryFigures: images.length,
    supplementaryVectorBytes: imageBytes, adLoader: false});
}
console.log('Information Theory 001 original PDF audit passed:', JSON.stringify(results));
