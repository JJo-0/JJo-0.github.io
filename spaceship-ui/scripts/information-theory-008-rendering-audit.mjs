/** Strict source, production rendering and bilingual parity audit for Information Theory 008. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.resolve(root, process.argv[2] || 'dist');
const slug = 'information-theory-008-fano-sufficient-statistics';
const attr = (node, key) => node.attrs?.find(x => x.name === key)?.value;
const all = (node, test) => [...(test(node) ? [node] : []), ...(node.childNodes || []).flatMap(child => all(child, test))];
const text = node => node.nodeName === '#text' ? node.value : (node.childNodes || []).map(text).join('');
const cls = (node, value) => (attr(node, 'class') || '').split(/\s+/).includes(value);
const normalize = input => input.replace(/^[ \t]+/gm, '');
const formulas = input => [...input.matchAll(/<Math\b[^>]*tex=\{String\.raw(.)([\s\S]*?)\1\}/g)].map(x => normalize(x[2]));
const rendered = node => all(node, el => el.tagName === 'annotation' && attr(el, 'encoding') === 'application/x-tex').map(el => normalize(text(el)));
const orderedPages = [1, 2, 3, 4, 5, 6];
const mathLists = [], programs = [], sources = [];

for (const language of ['ko', 'en']) {
  const input = language === 'ko' ? 'posts/' + slug + '.mdx' : 'english/en-' + slug + '.mdx';
  const source = fs.readFileSync(path.join(root, 'site/content', input), 'utf8');
  const doc = fs.readFileSync(path.join(dist, language === 'ko' ? 'posts' : 'en/posts', slug, 'index.html'), 'utf8');
  const article = all(parse(doc), node => node.tagName === 'article')[0];
  assert.ok(article, language + ' article must be rendered');
  const expectedFormulas = formulas(source);
  assert.equal(expectedFormulas.length, 107, language + ' all authored math expressions must remain');
  assert.deepEqual(rendered(article), expectedFormulas, language + ' rendered KaTeX must match source order and TeX');
  assert.equal(all(article, node => cls(node, 'katex-error')).length, 0, language + ' KaTeX error');
  for (const needle of ['I(X;Y\\mid Z)', 'P_e', 'H(X\\mid\\widehat X)', 'I(S;T)', '0.742086', '0.643220', '\\xrightarrow']) {
    assert.ok(expectedFormulas.some(value => value.includes(needle)), language + ' missing mathematical topic ' + needle);
  }
  const tables = all(article, node => attr(node, 'data-information-table') !== undefined);
  assert.equal(tables.length, 2, language + ' must retain two quantitative tables');
  for (const table of tables) {
    assert.equal(all(table, node => node.tagName === 'table').length, 1, 'invalid markdown table');
    assert.equal(all(table, node => cls(node, 'table-scroll')).length, 1, 'missing accessible horizontal table scrolling');
  }
  const originals = all(article, node => attr(node, 'data-original-lecture-pdf') !== undefined);
  assert.equal(originals.length, 6, language + ' all six original UF Lecture 11 review slides required');
  assert.deepEqual(originals.map(node => Number(attr(node, 'data-original-page'))), orderedPages, language + ' original page order');
  for (const page of originals) {
    assert.equal(attr(page, 'data-original-lecture'), '11');
    assert.equal(attr(page, 'data-original-document'), 'slides');
    assert.equal(Number(attr(page, 'data-original-total-pages')), 6);
    const canvasHolder = all(page, node => node.tagName === 'original-pdf-canvas');
    assert.equal(canvasHolder.length, 1);
    assert.equal(Number(attr(canvasHolder[0], 'data-page')), Number(attr(page, 'data-original-page')));
    assert.ok(attr(canvasHolder[0], 'data-pdf-src')?.includes('/EEL_6532_Lec_11_slides.pdf?'));
    assert.equal(all(page, node => node.tagName === 'canvas').length, 1);
    assert.equal(all(page, node => node.tagName === 'a' && attr(node, 'data-original-page-link') !== undefined).length, 1);
  }
  const panels = all(article, node => attr(node, 'data-lecture-panel') !== undefined);
  assert.equal(panels.length, 6, language + ' must make each source page a reader slide');
  assert.deepEqual(panels.map(panel => {
    const sourceSlide = all(panel, node => attr(node, 'data-original-lecture-pdf') !== undefined)[0];
    return Number(attr(sourceSlide, 'data-original-page'));
  }), orderedPages, language + ' reader panel order');
  assert.doesNotMatch(source, /<OriginalLecturePdfPage[^>]*kind="notes"/, 'do not insert handwritten scans');
  assert.ok(source.includes('EEL_6532_Lec_11_slides.pdf'), 'original source URL');
  assert.ok(source.includes('EEL6532_Lec_11.pdf'), 'handwritten original reference');
  assert.ok(source.includes('MIT6_441S16_course_notes.pdf'), 'independent statistics/Fano reference');
  const python = source.match(/~~~python\n([\s\S]*?)\n~~~/);
  assert.ok(python, language + ' reproducible Python section missing');
  mathLists.push(expectedFormulas);
  programs.push(python[1]);
  sources.push(source);
  console.log('008 ' + language + ': 6 original slides, 6 lecture panels, 107 expressions, 2 tables PASS');
}
assert.deepEqual(mathLists[0], mathLists[1], 'KO/EN mathematical expressions or order differ');
assert.equal(programs[0], programs[1], 'KO/EN Python experiments differ');
const urls = source => [...source.matchAll(/https?:\/\/[^\s"')]+/g)].map(x => x[0]).sort();
assert.deepEqual(urls(sources[0]), urls(sources[1]), 'KO/EN official source URLs differ');

const H = probs => -probs.reduce((sum, p) => sum + (p ? p * Math.log2(p) : 0), 0);
const jointY = {}, jointT = {};
for (let s = 0; s < 2; s++)
  for (let y1 = 0; y1 < 2; y1++)
    for (let y2 = 0; y2 < 2; y2++) {
      const p = .5 * (s === y1 ? .9 : .1) * (s === y2 ? .9 : .1);
      jointY[[s, 2 * y1 + y2]] = p;
      jointT[[s, y1 + y2]] = (jointT[[s, y1 + y2]] || 0) + p;
    }
const MI = (joint, xSize, ySize) => {
  const px = Array.from({length:xSize}, (_,x) => Array.from({length:ySize}, (_,y) => joint[[x,y]] || 0).reduce((a,b)=>a+b,0));
  const py = Array.from({length:ySize}, (_,y) => Array.from({length:xSize}, (_,x) => joint[[x,y]] || 0).reduce((a,b)=>a+b,0));
  let result = 0;
  for (let x=0; x<xSize; x++) for (let y=0; y<ySize; y++) {
    const p = joint[[x,y]] || 0;
    if (p) result += p * Math.log2(p / (px[x] * py[y]));
  }
  return result;
};
const iFull = MI(jointY,2,4), iCount = MI(jointT,2,3);
assert.ok(Math.abs(iFull-iCount) < 1e-12, 'BSC count statistic must preserve MI');
assert.ok(Math.abs(iFull-.7420858585497172) < 1e-12);
assert.ok(Math.abs(H([.7,.1,.1,.1])-(H([.7,.3])+.3*Math.log2(3))) < 1e-12, 'Fano equality numeric');
assert.ok(Math.abs(2-H([.7,.1,.1,.1])-.6432203505529603) < 1e-12);
assert.ok(1-(.6432203505529603+1)/2 < .3, 'weak Fano lower bound');
console.log('information-theory-008-rendering-audit: PASS');
