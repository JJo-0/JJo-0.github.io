/** 010 original UF lecture PDFs, teaching enrichment, numerical integrity, and bilingual rendered-Math audit. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.resolve(root, process.argv[2] || 'dist');
const slug = 'information-theory-010-markov-sources-entropy-rate';
const attr = (node, name) => node.attrs?.find(x => x.name === name)?.value;
const visit = (node, test) => [...(test(node) ? [node] : []), ...(node.childNodes || []).flatMap(c => visit(c, test))];
const text = node => node.nodeName === '#text' ? node.value : (node.childNodes || []).map(text).join('');
const cls = (node, name) => (attr(node, 'class') || '').split(/\s+/).includes(name);
const normal = s => s.replace(/^[ \t]+/gm, '');
const formulas = source => [...source.matchAll(/<Math\b[^>]*tex=\{String\.raw(.)([\s\S]*?)\1\}/g)].map(m => normal(m[2]));
const katex = rootNode => visit(rootNode, n => n.tagName === 'annotation' && attr(n,'encoding') === 'application/x-tex').map(n=>normal(text(n)));
const expectedOriginals = [...Array.from({length:7},(_,i)=>[14,i+1]), ...Array.from({length:8},(_,i)=>[15,i+1])];
const pairedMath = [],pairedPython=[],pairedSources=[];
for (const lang of ['ko','en']) {
  const sourcePath = path.join(root,'site/content',lang==='ko'?'posts/'+slug+'.mdx':'english/en-'+slug+'.mdx');
  const source = fs.readFileSync(sourcePath,'utf8');
  const document = fs.readFileSync(path.join(dist,lang==='ko'?'posts':'en/posts',slug,'index.html'),'utf8');
  const article = visit(parse(document),n=>n.tagName==='article')[0];
  assert.ok(article,lang+' 010 article not rendered');
  const expectedMath = formulas(source);
  assert.equal(expectedMath.length,28,lang+' all authored equations must be preserved');
  assert.deepEqual(katex(article),expectedMath,lang+' KaTeX and source equations differ');
  assert.equal(visit(article,n=>cls(n,'katex-error')).length,0,lang+' KaTeX render error');
  for(const topic of ['\\pi', 'P_{rs}', '\\overline H', 'H(X^n)', '\\mathrm{flip}', 'P_e^{(n)}',
                      'H(X_t\\mid X_{t-1})', '\\lim_{n\\to\\infty}', 'q_{n+1}', '0.5533064274']){
    assert.ok(expectedMath.some(x=>x.includes(topic)),lang+' missing theorem '+topic);
  }
  const tables = visit(article,n=>attr(n,'data-information-table')!==undefined);
  assert.equal(tables.length,3,lang+' three quantitative tables are required');
  tables.forEach((table,i)=>{
    assert.equal(visit(table,n=>n.tagName==='table').length,1,lang+' table '+(i+1)+' invalid Markdown');
    assert.equal(visit(table,n=>cls(n,'table-scroll')).length,1,lang+' table '+(i+1)+' lost scrolling');
  });
  const slides = visit(article,n=>attr(n,'data-original-lecture-pdf')!==undefined);
  assert.equal(slides.length,15,lang+' all 15 original UF slide pages required');
  assert.deepEqual(slides.map(n=>[Number(attr(n,'data-original-lecture')),Number(attr(n,'data-original-page'))]),
    expectedOriginals,lang+' wrong original source sequence');
  for (const slide of slides) {
    const lecture = Number(attr(slide,'data-original-lecture'));
    assert.equal(attr(slide,'data-original-document'),'slides');
    assert.equal(Number(attr(slide,'data-original-total-pages')),lecture===14?7:8);
    const holder=visit(slide,n=>n.tagName==='original-pdf-canvas');
    assert.equal(holder.length,1);
    assert.equal(Number(attr(holder[0],'data-page')),Number(attr(slide,'data-original-page')));
    assert.ok(attr(holder[0],'data-pdf-src')?.includes('/EEL_6532_Lec_'+lecture+'_slides.pdf?'),lang+' wrong remote original PDF');
    assert.equal(visit(slide,n=>n.tagName==='a'&&attr(n,'data-original-page-link')!==undefined).length,1);
    assert.equal(visit(slide,n=>n.tagName==='canvas').length,1);
  }
  const panels=visit(article,n=>attr(n,'data-lecture-panel')!==undefined);
  assert.equal(panels.length,15,lang+' must create one sticky lecture reader panel per original slide');
  assert.deepEqual(panels.map(panel=>{
    const slide=visit(panel,n=>attr(n,'data-original-lecture-pdf')!==undefined)[0];
    return [Number(attr(slide,'data-original-lecture')),Number(attr(slide,'data-original-page'))];
  }),expectedOriginals,lang+' reader order');
  for(const orig of ['EEL_6532_Lec_14_slides.pdf','EEL_6532_Lec_15_slides.pdf',
                     'EEL6532_Lec_14.pdf','EEL6532_Lec_15.pdf',
                     'Fu3qAF8UDAs','VFCxJedDOP8']){
    assert.ok(source.includes(orig),lang+' missing original university source '+orig);
  }
  assert.doesNotMatch(source,/<OriginalLecturePdfPage[^>]*kind="notes"/,'do not insert handwritten scan pages');
  assert.doesNotMatch(source,/발언.{0,30}미확인|transcript.{0,30}unverified/i,'no reader status boilerplate');
  const match=source.match(/~~~python\n([\s\S]*?)\n~~~/);
  assert.ok(match,lang+' standard-library reproducible Python example is required');
  assert.ok(match[1].includes('block_entropy')&&match[1].includes('advance(pi, P)'),lang+' numeric experiment incomplete');
  pairedMath.push(expectedMath);pairedPython.push(match[1]);pairedSources.push(source);
  console.log('010 '+lang+': UF L14=7 L15=8 original slides, 15 panels, 28 math, 3 tables PASS');
}
assert.deepEqual(pairedMath[0],pairedMath[1],'KO/EN authored math or order is not identical');
assert.equal(pairedPython[0],pairedPython[1],'KO/EN reproducible Python must be identical');
const urls=s=>[...s.matchAll(/https?:\/\/[^\s"')]+/g)].map(x=>x[0]).sort();
assert.deepEqual(urls(pairedSources[0]),urls(pairedSources[1]),'KO/EN original source links must match');

const H=values=>-values.reduce((sum,p)=>sum+(p?p*Math.log2(p):0),0);
const matrix=[[.9,.1],[.2,.8]],pi=[2/3,1/3];
assert.ok(Math.abs(pi[0]*matrix[0][0]+pi[1]*matrix[1][0]-pi[0])<1e-14);
assert.ok(Math.abs(pi[0]*matrix[0][1]+pi[1]*matrix[1][1]-pi[1])<1e-14);
const hpi=H(pi),hbar=pi[0]*H(matrix[0])+pi[1]*H(matrix[1]);
assert.ok(Math.abs(hpi-.9182958340544896)<1e-12);
assert.ok(Math.abs(hbar-.5533064273553082)<1e-12);
assert.ok(Math.abs(hpi-hbar-.36498940669918134)<1e-12);
for(const [n,rate] of [[1,.9182958340544896],[2,.7358011307048988],[3,.6749695629217021],
                       [5,.6263043086951445],[10,.5898053680252264],[50,.5606062154892918]]){
  assert.ok(Math.abs((hpi+(n-1)*hbar)/n-rate)<1e-10,'block entropy mismatch n='+n);
}
for(const [t,p1] of [[1,0],[2,.1],[3,.17],[5,.2533],[10,.31988213099999996],[20,.33295337016048754]]){
  assert.ok(Math.abs((1-Math.pow(.7,t-1))/3-p1)<1e-10,'transition propagation mismatch t='+t);
}
console.log('information-theory-010-rendering-audit: PASS (stationarity, entropy rate, finite-block and source-archive proofs)');

const retro=[
  '001-why-information-is-logarithmic',
  '002-entropy-from-axioms-to-average',
  '003-joint-and-conditional-entropy',
  '004-chain-rule-and-mutual-information',
  '005-conditional-mutual-information-and-kl',
  '006-cross-entropy-kl-chain-rule',
  '007-jensen-log-sum-data-processing',
  '008-fano-sufficient-statistics',
  '009-aep-typical-sets-source-coding',
];
for (const name of retro) {
  for (const lang of ['ko','en']) {
    const original=fs.readFileSync(path.join(root,'site/content',
      lang==='ko'?'posts/information-theory-'+name+'.mdx':'english/en-information-theory-'+name+'.mdx'),'utf8');
    // The introductory lessons teach the example immediately after slide 3.
    // Check the lesson itself instead of requiring the old editorial heading.
    const lesson=name.startsWith('001-') ? ['random experiments','How uncertain',lang==='ko'?'뒷면':'tails']
      : name.startsWith('002-') ? ['p(x) = Pr(X = x)','p(1)','p(0)','3/4'] : null;
    if (lesson) {
      const section=original.split('kind="slides" page={3} />')[1]?.split('kind="slides" page={4} />')[0];
      assert.ok(section && lesson.every(term=>section.includes(term)),lang+' '+name+' worked example missing under slide 3');
      continue;
    }
    const target=lang==='ko'?'<strong>강의식 보충':'<strong>Lecture-style supplement';
    assert.ok(original.includes(target),'missing source-aligned supplementary explanation in '+lang+' '+name);
    assert.ok(original.includes('<OriginalLecturePdfPage'),'supplement must accompany original slide');
  }
}
console.log('010 backward-coverage audit: 001–009 KO/EN all contain a pedagogical source-aligned supplement');
