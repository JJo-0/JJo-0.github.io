import assert from 'node:assert/strict';
import test from 'node:test';
import { groupLectureSections, primaryLectureSlide, hasLectureCandidate } from '../src/lib/rehype/lecture-reader-sections.mjs';

const heading = (depth, id) => ({ type: 'element', tagName: 'h' + depth, properties: { id }, children: [{ type: 'text', value: id }] });
const slide = (name, attrs = {}) => ({ type: 'mdxJsxFlowElement', name, attributes: Object.entries(attrs).map(([name, value]) => ({ type: 'mdxJsxAttribute', name, value })), children: [] });
const prose = value => ({ type: 'element', tagName: 'p', children: [{ type: 'text', value }] });
const gap = { type: 'text', value: '\n' };
const path = '/site/content/posts/self-improving-ai-01-overview.mdx';
const ntu = slide('LearningFigure', { src: '/assets/posts/self-improving-ai-01-overview/ntu-self-improving-01-en.png', source: 'https://speech.ee.ntu.edu.tw/~hylee/ml/ml2026-course-data/Self-Improving.pdf#page=1' });

function flatten(nodes) {
  return nodes.flatMap(node => node.properties && ('data-lecture-section' in node.properties || 'data-lecture-panel' in node.properties) ? flatten(node.children) : [node]);
}

test('strict classification rejects paper, supplementary, video and generic figures', () => {
  for (const name of ['CommunicationSlide', 'LectureSlide', 'SegmentationLectureSlide', 'BenchmarkLecturePage']) assert(primaryLectureSlide(slide(name)));
  assert(primaryLectureSlide(ntu, path));
  assert(!primaryLectureSlide(ntu, '/site/content/posts/news.mdx'));
  assert(!primaryLectureSlide(slide('LearningFigure', { src: ntu.attributes[0].value, source: ntu.attributes[1].value, label: 'Supplement' }), path));
  assert(!primaryLectureSlide(slide('LearningFigure', { src: ntu.attributes[0].value, source: 'https://arxiv.org/pdf/1234.5678#page=1' }), path));
  assert(!primaryLectureSlide(slide('StanfordSlide')));
  assert(!primaryLectureSlide(slide('NewsFigure')));
  assert(primaryLectureSlide(slide('LearningFigure', { src:'/assets/posts/graph-neural-networks-01-why-graphs/cs224w-2026-l1-21.webp',source:'https://web.stanford.edu/class/cs224w/slides/01-intro.pdf#page=21' }), '/site/content/english/en-graph-neural-networks-01-why-graphs.mdx'));
  assert(hasLectureCandidate('<CommunicationSlide slide={1} />', 'communication-001'));
  assert(!hasLectureCandidate('<NewsFigure />', 'news'));
});

test('group complete sections with untouched heading, source, formulas and body', () => {
  const nodes = [prose('intro'), heading(2,'first'),gap,ntu,gap,prose('explanation'),heading(3,'sub'),slide('Math'),prose('equation'),
    heading(2,'second'),slide('CommunicationSlide'),prose('second body'),heading(2,'references'),prose('source list')];
  const result = groupLectureSections(nodes,path);
  const sections = result.filter(node => node.properties && 'data-lecture-section' in node.properties);
  assert.equal(sections.length,2);
  assert.equal(sections[0].children[0].children[0],nodes[1]);
  assert.equal(sections[0].children[0].children[2],ntu);
  assert.equal(sections[0].children.at(-1),nodes[8]);
  assert.deepEqual(flatten(result),nodes);
  for (let i=0;i<nodes.length;i++) assert.equal(flatten(result)[i],nodes[i]);
  assert.equal(result.at(-2),nodes.at(-2));
});

test('no nesting across next primary slide or higher chapter boundary; empty slide stays normal', () => {
  const nodes = [heading(2,'chapter'),heading(3,'p1'),slide('LectureSlide'),prose('text'),heading(3,'p2'),slide('LectureSlide'),
    heading(2,'next chapter'),heading(3,'p3'),slide('LectureSlide'),prose('text'),heading(4,'p4'),slide('LectureSlide'),prose('text')];
  const result = groupLectureSections(nodes,path);
  assert.equal(result.filter(node => node.properties && 'data-lecture-section' in node.properties).length,3);
  assert.deepEqual(flatten(result),nodes);
});
