import assert from 'node:assert/strict';
import test from 'node:test';
import { groupLectureSections, primaryLectureSlide, hasLectureCandidate } from '../src/lib/rehype/lecture-reader-sections.mjs';
import { lectureSegment, lectureTimecode } from '../src/lib/navigation/lecture-segment.mjs';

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

test('timestamped source frames are eligible without changing their nodes', () => {
  const frame = slide('SourceFrame', { video:'2-jQLttcWnM', time:{type:'mdxJsxAttributeValueExpression', value:'1240'} });
  assert(primaryLectureSlide(frame));
  assert(!primaryLectureSlide(slide('SourceFrame', {video:'invalid',time:'1'})));
  assert(!primaryLectureSlide(slide('SourceFrame', {video:'2-jQLttcWnM'})));
  assert(hasLectureCandidate('<SourceFrame video="2-jQLttcWnM" time={1240} />', 'bengio-berlin-safe-by-design-ai'));
  const nodes=[heading(3,'scene'),gap,frame,prose('explanation')];
  const result=groupLectureSections(nodes,'/site/content/posts/bengio-berlin-safe-by-design-ai.mdx');
  assert.equal(result.length,1);
  assert.equal(result[0].children[0].children[2],frame);
  assert.deepEqual(flatten(result),nodes);
});

test('segment bounds use chronological markers of the same recording, explicit bounds and duration', () => {
  const video='2-jQLttcWnM';
  const markers=[{video,time:3300},{video,time:2966,end:2971},{video,time:3580},{video,time:3612,start:3611,end:3615},{video:'other-video',time:3000}];
  assert.deepEqual(lectureSegment(markers[1],markers),{start:2966,end:2971});
  assert.deepEqual(lectureSegment({video,time:2950},markers),{start:2950,end:2966});
  assert.deepEqual(lectureSegment(markers[0],markers),{start:3300,end:3580});
  assert.deepEqual(lectureSegment(markers[2],markers),{start:3580,end:3611});
  assert.deepEqual(lectureSegment(markers[3],markers),{start:3611,end:3615});
  assert.deepEqual(lectureSegment({video,time:4000},markers,4010),{start:4000,end:4010});
  assert.equal(lectureSegment({video,time:4000},markers,4000),null);
  assert.equal(lectureSegment({video,time:'invalid'},markers),null);
  assert.equal(lectureTimecode(3611),'1:00:11');
});
