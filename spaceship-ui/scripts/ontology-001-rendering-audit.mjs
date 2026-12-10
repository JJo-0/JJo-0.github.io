/** Ontology 001: verify the actual bilingual render, source identity and study map. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.resolve(root, process.argv[2] || 'dist');
const slug = 'ontology-001-what-is-ontology';
const source = 'https://web.stanford.edu/class/cs520/What_Is_A_Knowledge_Graph.pdf';
const pages = [9, 10, 12, 15, 33, 42, 52];
const attr = (node, key) => node?.attrs?.find(a => a.name === key)?.value;
const all = (node, predicate) => [...(predicate(node) ? [node] : []), ...(node.childNodes || []).flatMap(child => all(child, predicate))];
const text = node => node.nodeName === '#text' ? node.value : (node.childNodes || []).map(text).join('');
const checkStanfordFrame = (node, page) => {
  const [disclosure] = all(node, item => attr(item, 'data-original-media') === 'pdf');
  const expected = source + '#page=' + page + '&toolbar=0&navpanes=0&view=Fit';
  assert.equal(attr(disclosure, 'data-original-media-src'), expected);
  assert.equal(all(disclosure, item => item.tagName === 'iframe').length, 0, 'archive PDF must not load on entry');
  const [template] = all(disclosure, item => item.tagName === 'template');
  const [frame] = all(template.content, item => item.tagName === 'iframe');
  assert.equal(attr(frame, 'src'), expected);
  assert.ok(attr(frame, 'title')?.includes(String(page) + '/66'));
};
const sha = content => createHash('sha256').update(content).digest('hex');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'site/english-edition.json'), 'utf8')).pairs.find(pair => pair.key === 'en-' + slug);
assert.ok(manifest, 'translation manifest must contain 001');
const roadmap = JSON.parse(fs.readFileSync(path.join(root, 'src/data/ontology-series.json'), 'utf8'));
const materials = JSON.parse(fs.readFileSync(path.join(root, 'src/data/ontology-materials.json'), 'utf8'));
const lessons = roadmap.modules.flatMap(module => module.lessons);
assert.equal(roadmap.modules.length, 10);
assert.deepEqual(lessons.map(lesson => lesson.order), Array.from({ length: 52 }, (_, i) => i + 1));
assert.ok(lessons.every(lesson => lesson.ko && lesson.en), 'every roadmap lesson is bilingual');
assert.deepEqual(Object.keys(materials.episodes).map(Number), lessons.map(lesson => lesson.order));
for (const [key, deck] of Object.entries(materials.decks)) {
  for (const [slide, preview] of Object.entries(deck.previews)) {
    const filename = key + '-' + slide.padStart(3, '0');
    for (const [extension, digest] of [['webp', preview.sha256], ['m4a', preview.audio?.sha256]]) {
      if (!digest) continue;
      const file = path.join(dist, 'assets/ontology/revised', filename + '.' + extension);
      assert.equal(sha(fs.readFileSync(file)), digest, 'source asset changed: ' + file);
    }
  }
}

const published = new Map();
for (const filename of fs.readdirSync(path.join(root, 'site/content/posts')).filter(name => /^ontology-\d{3}-.+\.mdx$/.test(name))) {
  const mdx = fs.readFileSync(path.join(root, 'site/content/posts', filename), 'utf8');
  const frontmatter = mdx.split('---', 3)[1];
  if (!/^draft: false$/m.test(frontmatter)) continue;
  assert.match(frontmatter, /^[ ]{2}id: ontology$/m);
  assert.match(frontmatter, /^category: ai-machine-learning$/m);
  assert.match(frontmatter, /^subcategory: ontology$/m);
  assert.match(frontmatter, /^type: study-note$/m);
  const order = Number(frontmatter.match(/^[ ]{2}order: (\d+)$/m)?.[1]);
  assert.ok(lessons.some(lesson => lesson.order === order) && !published.has(order));
  assert.ok(fs.existsSync(path.join(root, 'site/content/english', 'en-' + filename)));
  published.set(order, filename.slice(0, -4));
}
const orders = [...published.keys()].sort((a, b) => a - b);
const programs = [], equations = [], urls = [];
for (const lang of ['ko', 'en']) {
  const prefix = lang === 'en' ? 'en/posts' : 'posts';
  const filename = lang === 'en' ? manifest.enFile : manifest.koFile;
  const mdx = fs.readFileSync(path.join(root, 'site/content', lang === 'en' ? 'english' : 'posts', filename), 'utf8');
  assert.equal(sha(mdx), lang === 'en' ? manifest.englishSha256 : manifest.sourceSha256);
  assert.doesNotMatch(mdx, /\*\*[^*\n]+\*\*/, 'use explicit MDX strong elements');
  const document = parse(fs.readFileSync(path.join(dist, prefix, slug, 'index.html'), 'utf8'));
  const article = all(document, node => attr(node, 'data-reading-content') !== undefined)[0];
  assert.ok(article, lang + ' reading content missing');
  const panels = all(article, node => attr(node, 'data-lecture-panel') !== undefined);
  assert.equal(panels.length, 8, lang + ' seven original pages and one recording required');
  const originals = all(article, node => attr(node, 'data-original-lecture-pdf') !== undefined);
  assert.deepEqual(originals.map(node => Number(attr(node, 'data-original-page'))), pages);
  assert.deepEqual(panels.flatMap(panel => all(panel, node => attr(node, 'data-original-lecture-pdf') !== undefined).map(node => Number(attr(node, 'data-original-page')))), pages);
  for (const original of originals) {
    const page = Number(attr(original, 'data-original-page'));
    assert.equal(attr(original, 'data-original-document'), 'stanford-kg-2021');
    assert.equal(attr(original, 'data-original-lecture'), 'StanfordCS520');
    assert.equal(Number(attr(original, 'data-original-total-pages')), 66);
    checkStanfordFrame(original, page);
    const revisedPage = materials.stanfordPreviewPages[page];
    const [preview] = all(original, node => attr(node, 'data-revised-ontology-slide') !== undefined);
    assert.equal(attr(preview, 'data-revised-ontology-slide'), revisedPage ? 'foundations:' + revisedPage : undefined);
    if (revisedPage) {
      const [image] = all(preview, node => node.tagName === 'img');
      assert.equal(attr(image, 'src'), '/assets/ontology/revised/foundations-' + String(revisedPage).padStart(3, '0') + '.webp');
    }
    const [link] = all(original, node => attr(node, 'data-original-page-link') !== undefined);
    assert.equal(attr(link, 'href'), source + '#page=' + page);
  }
  const frames = panels.flatMap(panel => all(panel, node => node.tagName === 'lecture-source-frame'));
  assert.equal(frames.length, 1);
  assert.equal(attr(frames[0], 'data-video'), 'FRcF6sh8sI0');
  const [direct] = all(frames[0], node => attr(node, 'data-youtube-direct') !== undefined);
  assert.ok(attr(direct, 'href')?.startsWith('https://www.youtube.com/watch?v=FRcF6sh8sI0'));
  const math = [...mdx.matchAll(/<Math\b[^>]*tex=\{String\.raw(.)([\s\S]*?)\1\}/g)].map(match => match[2]);
  assert.equal(math.length, 6);
  const renderedMath = all(article, node => node.tagName === 'annotation' && attr(node, 'encoding') === 'application/x-tex').map(text);
  assert.deepEqual(renderedMath, math, lang + ' rendered equations differ');
  const [connections, triples] = all(article, node => attr(node, 'data-lecture-section') !== undefined);
  const pairExamples = all(connections, node => node.tagName === 'code').map(text);
  for (const example of ['V = {A, C}', 'E = {(A, C)}', '(A, A)', '(A, C)', '(C, A)', '(C, C)', 'R = {B}', '(A, B, C)']) {
    assert.ok(pairExamples.includes(example), lang + ' missing slide notation example ' + example);
  }
  const [turtleTriple] = all(triples, node => node.tagName === 'pre').map(text);
  assert.deepEqual(turtleTriple.trim().split(/\s+/), [
    '<http://www.wikidata.org/entity/Q9125>',
    '<http://www.wikidata.org/prop/direct/P190>',
    '<http://www.wikidata.org/entity/Q488134>',
    '.',
  ]);
  assert.equal(all(article, node => (attr(node, 'class') || '').split(/\s+/).includes('katex-error')).length, 0);
  const [courseReference] = all(article, node => attr(node, 'id') === 'ontology-course-reference');
  assert.equal(courseReference?.tagName, 'details');
  assert.equal(attr(courseReference, 'open'), undefined, 'the reading list starts closed');
  assert.equal(all(courseReference, node => node.tagName === 'tbody')[0]?.childNodes.filter(node => node.tagName === 'tr').length, 4);
  assert.equal(all(article, node => node.tagName === 'table').length, 5, lang + ' course list and four source-example tables must render');
  assert.equal(all(article, node => attr(node, 'data-ontology-materials') === '1').length, 1);
  const program = mdx.match(/~~~python\n([\s\S]*?)\n~~~/)?.[1];
  assert.ok(program, 'reproducible Python example missing');
  programs.push(program);
  equations.push(math);
  urls.push([...mdx.matchAll(/https?:\/\/[^\s"')]+/g)].map(match => match[0]).sort());
  const maps = all(document, node => attr(node, 'data-ontology-map') !== undefined);
  assert.equal(maps.length, 1, lang + ' learning map missing');
  const steps = all(maps[0], node => attr(node, 'data-ontology-episode') !== undefined);
  assert.deepEqual(steps.map(node => Number(attr(node, 'data-ontology-episode'))), orders);
  for (const step of steps) {
    const order = Number(attr(step, 'data-ontology-episode'));
    assert.equal(attr(step, 'href'), '/' + prefix + '/' + published.get(order) + '/');
  }
  assert.equal(steps.filter(node => attr(node, 'aria-current') === 'page').length, 1);
  const [disclosure] = all(maps[0], node => attr(node, 'data-ontology-roadmap') !== undefined);
  assert.equal(disclosure?.tagName, 'details');
  assert.equal(attr(disclosure, 'open'), undefined, 'curriculum leaves the article opening visible');
  const units = all(disclosure, node => attr(node, 'data-ontology-module') !== undefined);
  assert.equal(units.length, 10);
  assert.deepEqual(units.filter(node => attr(node, 'open') !== undefined).map(node => attr(node, 'data-ontology-module')), ['O01']);
  console.log('ontology 001 ' + lang + ': seven original pages, one original recording, six math expressions, collapsible reading list, four example tables, learning map PASS');
}
assert.deepEqual(equations[0], equations[1]);
assert.equal(programs[0], programs[1]);
assert.deepEqual(urls[0], urls[1]);
const execution = spawnSync('python3', ['-c', programs[0]], { encoding: 'utf8', timeout: 5000 });
assert.equal(execution.status, 0, execution.stderr);
assert.equal(execution.stdout.trim(), "[('Q488134', 'P190', 'Q9125')]");
console.log('ontology-001-rendering-audit: PASS');

/** Episode 002 and archive-level grouping: check real output, not just frontmatter. */
const secondSlug = 'ontology-002-classes-and-individuals';
const second = JSON.parse(fs.readFileSync(path.join(root, 'site/english-edition.json'), 'utf8')).pairs.find(pair => pair.key === 'en-' + secondSlug);
assert.ok(second);
assert.equal(published.get(2), secondSlug);
const secondPrograms = [], secondMath = [];
for (const lang of ['ko','en']) {
  const prefix = lang === 'en' ? 'en/posts' : 'posts';
  const filename = lang === 'en' ? second.enFile : second.koFile;
  const mdx = fs.readFileSync(path.join(root,'site/content',lang === 'en' ? 'english':'posts',filename),'utf8');
  assert.equal(sha(mdx),lang === 'en' ? second.englishSha256 : second.sourceSha256);
  const document = parse(fs.readFileSync(path.join(dist,prefix,secondSlug,'index.html'),'utf8'));
  const article = all(document,node => attr(node,'data-reading-content') !== undefined)[0];
  assert.ok(article);
  const panels = all(article,node => attr(node,'data-lecture-panel') !== undefined);
  assert.equal(panels.length,5);
  const originals = panels.flatMap(panel => all(panel,node => attr(node,'data-original-lecture-pdf') !== undefined));
  assert.deepEqual(originals.map(node => Number(attr(node,'data-original-page'))),[11,12,13,14]);
  for (const node of originals) {
    const n = Number(attr(node,'data-original-page'));
    assert.equal(attr(node,'data-original-document'),'stanford-kg-2021');
    checkStanfordFrame(node, n);
    const [a] = all(node,n => attr(n,'data-original-page-link') !== undefined);
    assert.equal(attr(a,'href'),source+'#page='+n);
  }
  const frames = panels.flatMap(panel => all(panel,node => node.tagName === 'lecture-source-frame'));
  assert.equal(frames.length,1);
  assert.equal(attr(frames[0],'data-video'),'FRcF6sh8sI0');
  const expressions = all(article,node=>node.tagName==='annotation' && attr(node,'encoding')==='application/x-tex').map(text);
  assert.equal(expressions.length,8);
  assert.equal(all(article,node=>(attr(node,'class')||'').split(/\s+/).includes('katex-error')).length,0);
  secondMath.push(expressions);
  const code = mdx.match(/~~~python\n([\s\S]*?)\n~~~/)?.[1];
  assert.ok(code);
  secondPrograms.push(code);
  const maps = all(document,node => attr(node,'data-ontology-map') !== undefined);
  assert.equal(maps.length,1);
  const steps = all(maps[0],node => attr(node,'data-ontology-episode') !== undefined);
  assert.deepEqual(steps.map(node=>Number(attr(node,'data-ontology-episode'))),orders);
  assert.equal(attr(steps.find(node=>Number(attr(node,'data-ontology-episode'))===2),'aria-current'),'page');
  const nav = all(document,node => attr(node,'data-series-reading-navigation')==='ontology')[0];
  assert.ok(nav);
  const [prev] = all(nav,node=>attr(node,'rel')==='prev');
  assert.equal(attr(prev,'href'),'/'+prefix+'/'+slug+'/');
  const firstDocument = parse(fs.readFileSync(path.join(dist,prefix,slug,'index.html'),'utf8'));
  const firstNav = all(firstDocument,node=>attr(node,'data-series-reading-navigation')==='ontology')[0];
  const [next] = all(firstNav,node=>attr(node,'rel')==='next');
  assert.equal(attr(next,'href'),'/'+prefix+'/'+secondSlug+'/');
  const research = parse(fs.readFileSync(path.join(dist,lang==='en'?'en/research':'research','index.html'),'utf8'));
  const groups = all(research,node=>attr(node,'data-series-group')==='ontology');
  assert.equal(groups.length,1,lang+' research index must contain one ontology series');
  const links = all(groups[0],node=>node.tagName==='a').map(node=>(attr(node,'href')||'').replace(/\/$/,''));
  assert.ok(links.includes('/'+prefix+'/'+slug) && links.includes('/'+prefix+'/'+secondSlug));
  assert.ok(links.indexOf('/'+prefix+'/'+slug)<links.indexOf('/'+prefix+'/'+secondSlug));
}
assert.deepEqual(secondMath[0],secondMath[1]);
assert.equal(secondPrograms[0],secondPrograms[1]);
const secondRun = spawnSync('python3',['-c',secondPrograms[0]],{encoding:'utf8',timeout:5000});
assert.equal(secondRun.status,0,secondRun.stderr);
assert.equal(secondRun.stdout.trim(),"Mary: Person, Woman\nJohn: Father, Man, Parent, Person");
console.log('ontology-002-rendering-audit: PASS (KO/EN slides, equations, exercise, roadmap, navigation, research group)');

/** Episode 003: exact source panels, parity, rule execution and both archive groups. */
const thirdSlug = 'ontology-003-properties-and-relations';
const third = JSON.parse(fs.readFileSync(path.join(root,'site/english-edition.json'),'utf8')).pairs.find(pair=>pair.key==='en-'+thirdSlug);
assert.ok(third);
assert.equal(published.get(3),thirdSlug);
const thirdPrograms=[], thirdMath=[];
for (const lang of ['ko','en']) {
  const prefix=lang==='en'?'en/posts':'posts';
  const filename=lang==='en'?third.enFile:third.koFile;
  const mdx=fs.readFileSync(path.join(root,'site/content',lang==='en'?'english':'posts',filename),'utf8');
  assert.equal(sha(mdx),lang==='en'?third.englishSha256:third.sourceSha256);
  const document=parse(fs.readFileSync(path.join(dist,prefix,thirdSlug,'index.html'),'utf8'));
  const article=all(document,node=>attr(node,'data-reading-content')!==undefined)[0];
  assert.ok(article);
  const panels=all(article,node=>attr(node,'data-lecture-panel')!==undefined);
  assert.equal(panels.length,6);
  const originals=panels.flatMap(panel=>all(panel,node=>attr(node,'data-original-lecture-pdf')!==undefined));
  assert.deepEqual(originals.map(node=>Number(attr(node,'data-original-page'))),[9,10,13,15,33]);
  for(const node of originals){
    const n=Number(attr(node,'data-original-page'));
    assert.equal(attr(node,'data-original-document'),'stanford-kg-2021');
    checkStanfordFrame(node, n);
    const [link]=all(node,c=>attr(c,'data-original-page-link')!==undefined);
    assert.equal(attr(link,'href'),source+'#page='+n);
  }
  const frames=panels.flatMap(panel=>all(panel,node=>node.tagName==='lecture-source-frame'));
  assert.equal(frames.length,1);
  assert.equal(attr(frames[0],'data-video'),'FRcF6sh8sI0');
  const expressions=[...mdx.matchAll(/<Math\b[^>]*tex=\{String\.raw(.)([\s\S]*?)\1\}/g)].map(m=>m[2]);
  assert.equal(expressions.length,9);
  assert.deepEqual(all(article,node=>node.tagName==='annotation'&&attr(node,'encoding')==='application/x-tex').map(text),expressions);
  assert.equal(all(article,node=>(attr(node,'class')||'').split(/\s+/).includes('katex-error')).length,0);
  assert.equal(all(article,node=>node.tagName==='table').length,3);
  thirdMath.push(expressions);
  const code=mdx.match(/~~~python\n([\s\S]*?)\n~~~/)?.[1];
  assert.ok(code);
  thirdPrograms.push(code);
  const maps=all(document,node=>attr(node,'data-ontology-map')!==undefined);
  assert.equal(maps.length,1);
  const steps=all(maps[0],node=>attr(node,'data-ontology-episode')!==undefined);
  assert.deepEqual(steps.map(node=>Number(attr(node,'data-ontology-episode'))),orders);
  assert.equal(attr(steps.find(node=>Number(attr(node,'data-ontology-episode'))===3),'aria-current'),'page');
  const nav=all(document,node=>attr(node,'data-series-reading-navigation')==='ontology')[0];
  const [prev]=all(nav,node=>attr(node,'rel')==='prev');
  assert.equal(attr(prev,'href'),'/'+prefix+'/'+secondSlug+'/');
  const secondDoc=parse(fs.readFileSync(path.join(dist,prefix,secondSlug,'index.html'),'utf8'));
  const secondNav=all(secondDoc,node=>attr(node,'data-series-reading-navigation')==='ontology')[0];
  const [next]=all(secondNav,node=>attr(node,'rel')==='next');
  assert.equal(attr(next,'href'),'/'+prefix+'/'+thirdSlug+'/');
  for(const route of [lang==='en'?'en/research':'research',prefix]){
    const index=parse(fs.readFileSync(path.join(dist,route,'index.html'),'utf8'));
    const groups=all(index,node=>attr(node,'data-series-group')==='ontology');
    assert.equal(groups.length,1,route+' must have one ontology group');
    const links=all(groups[0],node=>node.tagName==='a').map(node=>(attr(node,'href')||'').replace(/\/$/,''));
    const expected=[slug,secondSlug,thirdSlug].map(s=>'/'+prefix+'/'+s);
    assert.deepEqual(links.filter(link=>expected.includes(link)),expected,route+' ordered lessons 001–003');
  }
}
assert.deepEqual(thirdMath[0],thirdMath[1]);
assert.equal(thirdPrograms[0],thirdPrograms[1]);
const thirdRun=spawnSync('python3',['-c',thirdPrograms[0]],{encoding:'utf8',timeout:5000});
assert.equal(thirdRun.status,0,thirdRun.stderr);
assert.equal(thirdRun.stdout.trim(),"Asserted: 5\nDerived: 9\nA hasAncestor B\nA hasAncestor C\nB hasAncestor C\nB hasChild A\nBrockville P190 Ontario\nC hasChild B\nJohn hasSpouse Mary\nMary hasSpouse John\nWinterthur P190 Ontario\nIncorrect P190 transitivity reproduced");
console.log('ontology-003-rendering-audit: PASS (source pages, 9 paired equations, 3 tables, positive closure, P190 counterexample, roadmap and both archives)');

/** Source-first case policy: retain original questions and reject superseded invented workcell examples. */
for(const [n,questions,markers] of [[1,['01_01','01_03'],['Q9125','Q488134','Library of Congress']],[2,['01_01'],['art','bob','Mary','John','Father']],[3,['01_02','02_01','02_06'],['Brockville','hasParent','hasAncestor','P190']]]){
  const current=published.get(n);
  for(const lang of ['ko','en']){
    const prefix=lang==='en'?'en/posts':'posts';
    const mdx=fs.readFileSync(path.join(root,'site/content',lang==='en'?'english':'posts',(lang==='en'?'en-':'')+current+'.mdx'),'utf8');
    assert.doesNotMatch(mdx,/Robot01|Camera01|Worker01|ZoneA|Cell01/);
    for(const marker of markers)assert.ok(mdx.includes(marker),current+' original example '+marker);
    const document=parse(fs.readFileSync(path.join(dist,prefix,current,'index.html'),'utf8'));
    const links=all(document,node=>node.tagName==='a').map(node=>attr(node,'href'));
    for(const id of questions){
      assert.ok(links.includes('https://vchaudhri.github.io/KG_Course/questions/exercise_'+id+'.html'),current+' missing original exercise '+id);
      assert.ok(links.includes('https://github.com/vchaudhri/KG_Course/blob/63e6893bb1134a9b4accd249723b94da9d6f0b9a/questions/exercise_'+id+'.html'));
    }
  }
}
console.log('ontology-source-first-cases: PASS');

const edition = JSON.parse(fs.readFileSync(path.join(root, 'site/english-edition.json'), 'utf8'));
const bySlug = new Map(edition.pairs.map(pair => [pair.koSlug, pair]));
const seriesHref = (prefix, order) => '/' + prefix + '/' + published.get(order) + '/';
assert.deepEqual(orders, Array.from({ length: orders.length }, (_, index) => index + 1),
  'Published ontology lessons must form a continuous sequence from 001');

const designPrograms = [];
for (const lang of ['ko', 'en']) {
  const prefix = lang === 'en' ? 'en/posts' : 'posts';
  const readRoute = route => parse(fs.readFileSync(path.join(dist, route, 'index.html'), 'utf8'));
  const designSlug = published.get(21);
  const [designArticle] = all(readRoute(prefix + '/' + designSlug), node => attr(node, 'data-reading-content') !== undefined);
  const designSections = all(designArticle, node => attr(node, 'data-lecture-section') !== undefined);
  assert.deepEqual(designSections.map(section => {
    const [panel] = all(section, node => attr(node, 'data-lecture-panel') !== undefined);
    const [slide] = all(panel, node => attr(node, 'data-revised-ontology-slide') !== undefined);
    const [audio] = all(slide, node => node.tagName === 'audio');
    const slideNumber = attr(slide, 'data-revised-ontology-slide')?.split(':')[1];
    assert.equal(attr(audio, 'src'), '/assets/ontology/revised/design-' + slideNumber.padStart(3, '0') + '.m4a');
    assert.equal(attr(audio, 'preload'), 'none');
    assert.ok(section.childNodes.some(node => node.tagName === 'p' && text(node).trim()), 'every slide has its own narration');
    return attr(slide, 'data-revised-ontology-slide');
  }), ['design:4', 'design:25', 'design:33', 'design:35']);
  assert.deepEqual(all(designArticle, node => attr(node, 'data-lecture-section') !== undefined
    || attr(node, 'data-ontology-materials') === '21').map(node => attr(node, 'data-ontology-materials')),
  [undefined, undefined, undefined, undefined, '21'], 'the lesson leads into the course materials');
  const filename = lang === 'en' ? bySlug.get(designSlug).enFile : bySlug.get(designSlug).koFile;
  const designMdx = fs.readFileSync(path.join(root, 'site/content', lang === 'en' ? 'english' : 'posts', filename), 'utf8');
  const program = designMdx.match(/~~~python\n([\s\S]*?)\n~~~/)?.[1];
  assert.ok(program, 'lecture lab is available in both languages');
  designPrograms.push(program);

  for (const order of orders) {
    const document = readRoute(prefix + '/' + published.get(order));
    const [section] = all(document, node => attr(node, 'data-ontology-materials') === String(order));
    assert.ok(section, lang + ' original materials missing for lesson ' + order);
    const { deck, slide, pdf, pdfPage, video, guides, publicSlide, relatedLectures = [] } = materials.episodes[order];
    const publicDeck = materials.publicSlideDecks[publicSlide?.deck];
    const originalPdf = materials.pdfs[pdf];
    const pdfSource = originalPdf?.url === publicDeck?.url && !originalPdf?.pages?.length ? undefined : originalPdf;
    const recording = materials.videos[video];
    const publicDeckLink = publicDeck?.format === 'pdf' && publicSlide.page
      ? publicDeck.url + '#page=' + publicSlide.page : publicDeck?.url;
    const expected = [
      ...(deck ? [materials.course + 'slides/' + materials.decks[deck].file] : []),
      ...(pdfSource ? [pdfSource.url + (pdfPage ? '#page=' + pdfPage : '')] : []),
      ...(recording ? [recording.url] : []),
      ...(publicDeckLink ? [publicDeckLink] : []),
      ...(publicDeck?.download ? [publicDeck.download] : []),
      ...(guides ?? []).map(key => materials.guides[key].url),
    ];
    const links = all(section, node => node.tagName === 'a').map(node => attr(node, 'href'));
    assert.ok(expected.length > 0, 'a lesson must have verified source materials');
    for (const href of expected) assert.ok(links.includes(href), lang + ' missing original course link ' + href);
    const primarySlides = all(section, node => attr(node, 'data-primary-ontology-slides') !== undefined);
    assert.equal(primarySlides.length, 1, lang + ' primary deck or technical brief ' + order);
    if (publicSlide) {
      assert.ok(publicDeck, 'missing source for ' + publicSlide.deck);
      assert.equal(attr(primarySlides[0], 'data-primary-ontology-slides'), publicSlide.deck);
      assert.ok(text(primarySlides[0]).includes(publicSlide.guide[lang]));
      const [viewer] = all(primarySlides[0], node => attr(node, 'data-original-media') !== undefined);
      const viewerSource = publicDeck.embed && publicDeck.format === 'pdf'
        ? publicDeck.embed + '#page=' + (publicSlide.page ?? 1) + '&toolbar=0&navpanes=0&view=Fit' : publicDeck.embed;
      assert.equal(attr(viewer, 'data-original-media-src'), viewerSource);
    } else {
      assert.ok(materials.decks[deck]?.previews[slide], 'a revised deck needs an original slide for lesson ' + order);
      const [preview] = all(primarySlides[0], node => attr(node, 'data-revised-ontology-slide') !== undefined);
      assert.equal(attr(preview, 'data-revised-ontology-slide'), deck + ':' + slide);
    }
    for (const {page, guide} of pdfSource?.pages ?? []) {
      const [link] = all(section, node => attr(node, 'href') === pdfSource.url + '#page=' + page && node.parentNode?.tagName === 'li');
      assert.equal(attr(link, 'target'), '_blank', 'PDF reading links preserve the blog article');
      assert.ok(text(link.parentNode).includes(guide[lang]), 'PDF page guide must render beside its link');
    }
    if (recording) {
      const [guide] = all(section, node => attr(node, 'data-material-video-guide') !== undefined);
      assert.equal(guide && text(guide).trim(), recording.guide[lang], lang + ' visible video guide ' + order);
      if (recording.readerPanel) {
        assert.ok(links.includes('#full-lecture-recording'));
        assert.equal(all(document, node => attr(node, 'id') === 'full-lecture-recording').length, 1);
      }
      if (recording.chapters) {
        assert.ok(links.includes(recording.chapters.source));
        const times = all(section, node => node.tagName === 'time');
        assert.deepEqual(times.map(node => attr(node, 'datetime')),
          recording.chapters.items.map(({seconds}) => 'PT' + seconds + 'S'));
        assert.deepEqual(times.map(node => text(node.parentNode).trim().replace(/^[\d:]+\s*/, '')),
          recording.chapters.items.map(({label}) => label[lang]));
      }
    }
    const relatedCards = all(section, node => attr(node, 'data-related-ontology-lecture') !== undefined);
    assert.equal(relatedCards.length, relatedLectures.length, lang + ' companion lectures ' + order);
    for (const [index, lecture] of relatedLectures.entries()) {
      const card = relatedCards[index];
      assert.ok(text(card).includes(lecture.guide[lang]), lang + ' companion lecture reading guide');
      const cardLinks = all(card, node => node.tagName === 'a');
      assert.deepEqual(cardLinks.map(node => attr(node, 'href')), lecture.links.map(link => link.href));
      assert.deepEqual(cardLinks.map(node => text(node).trim()), lecture.links.map(link => link.label[lang]));
      const [disclosure] = all(card, node => attr(node, 'data-original-media') === 'pdf');
      assert.equal(attr(disclosure, 'data-original-media-src'), lecture.pdfPreview);
    }
    const pdfViewers = all(section, node => attr(node, 'data-original-media') === 'pdf');
    const expectedViewers = Number(Boolean(pdfSource?.embed))
      + Number(publicDeck?.format === 'pdf' && Boolean(publicDeck.embed))
      + relatedLectures.filter(lecture => lecture.pdfPreview).length;
    assert.equal(pdfViewers.length, expectedViewers, 'only embeddable source PDFs get a viewer');
    assert.equal(all(section, node => ['iframe', 'video'].includes(node.tagName)).length, 0, 'remote media must be inert on entry');
  }
  for (const route of [lang === 'en' ? 'en/research' : 'research', prefix]) {
    const groups = all(readRoute(route), node => attr(node, 'data-series-group') === 'ontology');
    assert.equal(groups.length, 1, route + ' ontology group');
    const expected = orders.map(order => seriesHref(prefix, order).slice(0, -1));
    const links = all(groups[0], node => node.tagName === 'a')
      .map(link => (attr(link, 'href') || '').replace(/\/$/, ''));
    assert.deepEqual(links.filter(href => expected.includes(href)), expected, route + ' lesson order');
    const expectedModules = roadmap.modules.filter(module => module.lessons.some(lesson => published.has(lesson.order)));
    const moduleSections = all(groups[0], node => attr(node, 'data-ontology-archive-module') !== undefined);
    assert.deepEqual(moduleSections.map(section => attr(section, 'data-ontology-archive-module')),
      expectedModules.map(module => module.id), route + ' module order');
    for (const [index, module] of expectedModules.entries()) {
      const hrefs = module.lessons.filter(lesson => published.has(lesson.order))
        .map(lesson => seriesHref(prefix, lesson.order).slice(0, -1));
      const moduleLinks = all(moduleSections[index], node => node.tagName === 'a')
        .map(link => (attr(link, 'href') || '').replace(/\/$/, ''));
      assert.deepEqual(moduleLinks.filter(href => expected.includes(href)), hrefs,
        route + ' lessons in ' + module.id);
    }
  }
  for (const order of orders.filter(number => number >= 4)) {
    const slug = published.get(order);
    const pair = bySlug.get(slug);
    assert.ok(pair, slug + ' translation mapping');
    const source = fs.readFileSync(path.join(root, 'site/content', lang === 'en' ? 'english' : 'posts',
      lang === 'en' ? pair.enFile : pair.koFile), 'utf8');
    assert.equal(sha(source), lang === 'en' ? pair.englishSha256 : pair.sourceSha256, slug + ' source hash');
    const page = readRoute(prefix + '/' + slug);
    const [map] = all(page, node => attr(node, 'data-ontology-map') !== undefined);
    assert.ok(map, slug + ' roadmap');
    const steps = all(map, node => attr(node, 'data-ontology-episode') !== undefined);
    assert.deepEqual(steps.map(node => Number(attr(node, 'data-ontology-episode'))), orders, slug + ' roadmap order');
    assert.equal(attr(steps[order - 1], 'aria-current'), 'page', slug + ' roadmap current lesson');
    const [nav] = all(page, node => attr(node, 'data-series-reading-navigation') === 'ontology');
    assert.ok(nav, slug + ' series navigation');
    const [previous] = all(nav, node => attr(node, 'rel') === 'prev');
    const [next] = all(nav, node => attr(node, 'rel') === 'next');
    assert.equal(attr(previous, 'href'), seriesHref(prefix, order - 1), slug + ' previous lesson');
    assert.equal(attr(next, 'href'), published.has(order + 1) ? seriesHref(prefix, order + 1) : undefined,
      slug + ' next lesson');
  }
}
assert.equal(designPrograms[0], designPrograms[1]);
console.log('ontology-021 lecture: PASS (four original slides with narration, supplemental sources and bilingual lab)');
console.log('ontology-series: PASS (continuous order, bilingual hashes, roadmap, consecutive navigation and archive grouping through ' + orders.at(-1) + ')');
