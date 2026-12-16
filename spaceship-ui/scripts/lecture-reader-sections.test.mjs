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

test('no nesting across next primary slide or higher chapter boundary; caption-only slides are registered', () => {
  const nodes = [heading(2,'chapter'),heading(3,'p1'),slide('LectureSlide'),prose('text'),heading(3,'p2'),slide('LectureSlide'),
    heading(2,'next chapter'),heading(3,'p3'),slide('LectureSlide'),prose('text'),heading(4,'p4'),slide('LectureSlide'),prose('text')];
  const result = groupLectureSections(nodes,path);
  assert.equal(result.filter(node => node.properties && 'data-lecture-section' in node.properties).length,4);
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


test('information theory original PDF slides form independent lecture panels, without moving content', () => {
  const file='/site/content/posts/information-theory-004-chain-rule-and-mutual-information.mdx';
  const enFile='/site/content/english/en-information-theory-004-chain-rule-and-mutual-information.mdx';
  const pdf=(page,kind='slides')=>slide('OriginalLecturePdfPage',{
    lecture:{type:'mdxJsxAttributeValueExpression',value:'5'},kind,
    page:{type:'mdxJsxAttributeValueExpression',value:String(page)}
  });
  const first=pdf(1),second=pdf(2),third=pdf(3),supplement=pdf(4,'notes');
  assert(primaryLectureSlide(first,file),'official slide recognized');
  assert(primaryLectureSlide(first,enFile),'English official slide recognized');
  assert(!primaryLectureSlide(supplement,file),'handwritten notes do not become a sticky slide');
  assert(!primaryLectureSlide(first,'/site/content/posts/research-paper.mdx'),'generic papers cannot activate the reader');
  assert(hasLectureCandidate('<OriginalLecturePdfPage lecture={5} kind="slides" page={1} />',
    'information-theory-004-chain-rule-and-mutual-information'));
  assert(!hasLectureCandidate('<OriginalLecturePdfPage lecture={5} kind="notes" page={1} />',
    'information-theory-004-chain-rule-and-mutual-information'));
  assert(!hasLectureCandidate('<OriginalLecturePdfPage lecture={5} kind="slides" page={1} />',
    'unrelated-article'));
  const nodes=[
    heading(2,'lesson-1'),first,prose('explanation of first slide'),
    second,prose('explanation of second slide'),
    heading(2,'lesson-2'),prose('introductory text before page three'),third,
    prose('explanation of third slide'),heading(2,'resources'),supplement,
    prose('supplementary notes stay in ordinary flow')
  ];
  const grouped=groupLectureSections(nodes,file);
  const sections=grouped.filter(n=>n.properties && 'data-lecture-section' in n.properties);
  assert.equal(sections.length,3,'one section per original source slide including a page without heading');
  assert.deepEqual(flatten(grouped),nodes,'every original heading, PDF page and prose node stays in order');
  assert.equal(sections[0].children[0].children[0],nodes[0]);
  assert.equal(sections[0].children[0].children[1],first);
  assert.equal(sections[1].children[0].children[0],second);
  assert.equal(sections[2].children[0].children[0],third,'intro before a PDF stays in ordinary flow');
  assert(!sections.some(section=>section.children[0].children.includes(supplement)));
});

test('original PDFs are not eligible from unknown sources or unnumbered pages',()=>{
  const path='/site/content/posts/information-theory-005-conditional-mutual-information.mdx';
  const make=attrs=>slide('OriginalLecturePdfPage',attrs);
  assert(!primaryLectureSlide(make({kind:'slides'}),path));
  assert(!primaryLectureSlide(make({kind:'notes',lecture:{type:'mdxJsxAttributeValueExpression',value:'6'},page:{type:'mdxJsxAttributeValueExpression',value:'1'}}),path));
  assert(!primaryLectureSlide(make({kind:'slides',lecture:{type:'mdxJsxAttributeValueExpression',value:'6'},page:{type:'mdxJsxAttributeValueExpression',value:'0'}}),path));
  assert(primaryLectureSlide(make({kind:'slides',lecture:{type:'mdxJsxAttributeValueExpression',value:'6'},page:{type:'mdxJsxAttributeValueExpression',value:'5'}}),path));
});

test('legacy Stanford, HLE lecture excerpts, default UF lecture and LeCun aliases are registered', () => {
  const bench='/site/content/posts/ai-benchmark-09-hle-and-hle-diamond.mdx';
  const lecun='/site/content/posts/lecun-ntu-world-models.mdx';
  const uf='/site/content/posts/information-theory-001-why-information-is-logarithmic.mdx';
  assert(primaryLectureSlide(slide('StanfordSlide',{deck:'lecture01',page:'32'}),bench));
  assert(primaryLectureSlide(slide('BenchmarkHleFigure',{figure:'z13-p017'}),bench));
  assert(primaryLectureSlide(slide('BenchmarkHleFigure',{figure:'cme7-p125'}),bench));
  assert(!primaryLectureSlide(slide('BenchmarkHleFigure',{figure:'hle-v12-fig3'}),bench));
  assert(primaryLectureSlide(slide('OriginalLecturePdfPage',{kind:'slides',page:'1'}),uf));
  assert(primaryLectureSlide(slide('LectureFrame',{time:'0'}),lecun));
  assert(!primaryLectureSlide(slide('LectureFrame',{time:'0'}),'/site/content/posts/news.mdx'));
  assert(hasLectureCandidate('<LectureFigures from={0} until={1034} />','lecun-ntu-world-models'));
  assert(hasLectureCandidate('<LectureScreenList day={1} />','hinton-lectures-2026-paul-christiano'));
  assert(hasLectureCandidate('<StanfordSlide deck="lecture01" page={32} />','ai-benchmark-01-overview'));
  assert(hasLectureCandidate('<OriginalLecturePdfPage kind="slides" page={1} />','information-theory-001-why-information-is-logarithmic'));
});

test('every consecutive primary media node has its own panel and original order', () => {
  const frame=slide('LectureFrame',{time:'0'});
  const list=slide('LectureFigures',{from:'0',until:'1034'});
  const nodes=[prose('intro'),frame,slide('LectureFrame',{time:'320'}),heading(2,'topic'),prose('lead'),slide('LectureFrame',{time:'715'}),prose('explanation'),list,prose('after list')];
  const grouped=groupLectureSections(nodes,'/site/content/posts/lecun-ntu-world-models.mdx');
  const sections=grouped.filter(n=>n.properties && 'data-lecture-section' in n.properties);
  assert.equal(sections.length,3);
  assert(grouped.includes(list),'composite owns its own panels, not a nested duplicate');
  assert.deepEqual(flatten(grouped),nodes);
});

test('source recording stills are primary even with a recording label; paper figures remain inline', () => {
  const frame=slide('LearningFigure',{src:'/assets/posts/self-improving-ai-20-retaining-skills-and-improving-the-improver/ntu-video-33-en.png',source:'https://www.youtube.com/watch?v=cQLKVzbwN7I&t=2004s',label:'Lecture recording'});
  assert(primaryLectureSlide(frame,'/site/content/english/en-self-improving-ai-20-retaining-skills-and-improving-the-improver.mdx'));
  assert(!primaryLectureSlide(frame,'/site/content/posts/news.mdx'));
});


test('newly published UF Lecture 11 pages do not require a classifier update', () => {
  const file='/site/content/posts/information-theory-008-fano-sufficient-statistics.mdx';
  const nodes=Array.from({length:6},(_,i)=>slide('OriginalLecturePdfPage',{lecture:'11',kind:'slides',page:String(i+1)}));
  assert(nodes.every(n=>primaryLectureSlide(n,file)));
  const grouped=groupLectureSections(nodes,file);
  assert.equal(grouped.length,6);
  assert.deepEqual(flatten(grouped),nodes);
});

test('ontology official PDF pages remain individual lecture panels in both languages', () => {
  const ko='/site/content/posts/ontology-001-what-is-ontology.mdx';
  const en='/site/content/english/en-ontology-001-what-is-ontology.mdx';
  const pdf = page => slide('OriginalLecturePdfPage', {
    kind:'stanford-kg-2021', page:{type:'mdxJsxAttributeValueExpression',value:String(page)}
  });
  assert(primaryLectureSlide(pdf(9),ko));
  assert(primaryLectureSlide(pdf(10),en));
  assert(!primaryLectureSlide(pdf(67),ko));
  assert(!primaryLectureSlide(pdf(0),ko));
  assert(!primaryLectureSlide(pdf(10),'/site/content/posts/unrelated.mdx'));
  assert(hasLectureCandidate('<OriginalLecturePdfPage kind="stanford-kg-2021" page={9} />','ontology-001-what-is-ontology'));
  const nodes=[heading(2,'graph'),pdf(9),prose('graph'),pdf(10),prose('triple')];
  const sections=groupLectureSections(nodes,ko);
  assert.equal(sections.filter(n=>n.properties && 'data-lecture-section' in n.properties).length,2);
  assert.deepEqual(flatten(sections),nodes);
});

test('revised ontology slides group with their own narration', () => {
  const path = '/site/content/english/en-ontology-021-scope-and-competency-questions.mdx';
  const revised = slide('OntologyRevisedSlide', {
    deck: 'design', page: { type: 'mdxJsxAttributeValueExpression', value: '25' }
  });
  const nodes = [heading(2, 'nodes'), revised, prose('Read the arrows'), heading(2, 'references')];
  const sections = groupLectureSections(nodes, path);
  assert.equal(sections.length, 2);
  assert.equal(sections[0].children[0].children.at(-1), revised);
  assert.equal(sections[0].children[1], nodes[2]);
  assert.deepEqual(flatten(sections), nodes);
  assert(!primaryLectureSlide(revised, '/site/content/posts/unrelated.mdx'));
  assert(hasLectureCandidate('<OntologyRevisedSlide deck="design" page={25} />', 'ontology-021-scope-and-competency-questions'));
});
