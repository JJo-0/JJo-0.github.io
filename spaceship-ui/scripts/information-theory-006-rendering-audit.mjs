/** IT006 source-slide, bilingual formula, KL chain, cross-entropy and study-map checks. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';

const root=fileURLToPath(new URL('../',import.meta.url));
const dist=path.resolve(root,process.argv[2]||'dist');
const slug='information-theory-006-cross-entropy-kl-chain-rule';
const attr=(n,k)=>n.attrs?.find(x=>x.name===k)?.value;
const all=(n,p)=>[...(p(n)?[n]:[]),...(n.childNodes||[]).flatMap(x=>all(x,p))];
const txt=n=>n.nodeName==='#text'?n.value:(n.childNodes||[]).map(txt).join('');
const hasClass=(n,c)=>(attr(n,'class')||'').split(/\s+/).includes(c);
const normalize=s=>s.replace(/^[ \t]+/gm,'');
const math=s=>[...s.matchAll(/<Math\b[^>]*tex=\{String\.raw(.)([\s\S]*?)\1\}/g)].map(x=>normalize(x[2]));
const rendered=n=>all(n,x=>x.tagName==='annotation'&&attr(x,'encoding')==='application/x-tex').map(x=>normalize(txt(x)));
const sourceTexts=[],scripts=[],allEquations=[];
for(const lang of ['ko','en']){
  const src=fs.readFileSync(path.join(root,'site/content',lang==='ko'?'posts/'+slug+'.mdx':'english/en-'+slug+'.mdx'),'utf8');
  const html=fs.readFileSync(path.join(dist,lang==='ko'?'posts':'en/posts',slug,'index.html'),'utf8');
  const article=all(parse(html),x=>x.tagName==='article')[0];
  assert.ok(article,lang+' 006 article not rendered');
  const equations=math(src);
  assert.equal(equations.length,35,lang+' authored math count');
  assert.deepEqual(rendered(article),equations,lang+' KaTeX source/render parity');
  assert.equal(all(article,n=>hasClass(n,'katex-error')).length,0,lang+' KaTeX error');
  for(const needed of ['D(P_{X\\mid Y}','D(P_{XY}','H(P,Q)','0.132030','I(X^n;Y)']){
    assert.ok(equations.some(x=>x.includes(needed)),lang+' missing '+needed);
  }
  const tables=all(article,x=>attr(x,'data-information-table')!==undefined);
  assert.equal(tables.length,2,lang+' numeric tables');
  tables.forEach(t=>{
    assert.equal(all(t,x=>x.tagName==='table').length,1,lang+' malformed Markdown table');
    assert.equal(all(t,x=>hasClass(x,'table-scroll')).length,1,lang+' inaccessible table wrapper');
  });
  const pdfs=all(article,x=>attr(x,'data-original-lecture-pdf')!==undefined);
  assert.equal(pdfs.length,5,lang+' 006 source pages');
  assert.deepEqual(pdfs.map(x=>Number(attr(x,'data-original-page'))),[1,2,3,4,5]);
  for(const pdf of pdfs){
    assert.equal(attr(pdf,'data-original-document'),'slides');
    assert.equal(attr(pdf,'data-original-lecture'),'7');
    assert.equal(Number(attr(pdf,'data-original-total-pages')),5);
    const holder=all(pdf,x=>x.tagName==='original-pdf-canvas');
    assert.equal(holder.length,1);
    assert.ok(attr(holder[0],'data-pdf-src').includes('EEL_6532_Lec_7_slides.pdf'));
    assert.equal(Number(attr(holder[0],'data-page')),Number(attr(pdf,'data-original-page')));
    assert.equal(all(pdf,x=>x.tagName==='canvas').length,1);
    assert.equal(all(pdf,x=>x.tagName==='a'&&attr(x,'data-original-page-link')!==undefined).length,1);
  }
  const lecturePanels=all(article,x=>attr(x,'data-lecture-panel')!==undefined);
  assert.equal(lecturePanels.length,5,lang+' sticky 006 PDF lecture panels');
  const insidePages=lecturePanels.map(p=>Number(attr(all(p,x=>attr(x,'data-original-document')==='slides')[0],'data-original-page')));
  assert.deepEqual(insidePages,[1,2,3,4,5]);
  assert.doesNotMatch(src,/<OriginalLecturePdfPage[^>]*kind="notes"/);
  assert.doesNotMatch(src,/guide-page-\d+/);
  const program=src.match(/~~~python\n([\s\S]*?)\n~~~/);
  assert.ok(program,lang+' reproducible Python missing');
  sourceTexts.push(src);scripts.push(program[1]);allEquations.push(equations.slice().sort());
  console.log('006 '+lang+': 5 original UF slides and lecture panels, 35 math, 2 tables, Python PASS');
}
assert.equal(scripts[0],scripts[1],'006 translated code mismatch');
assert.deepEqual(allEquations[0],allEquations[1],'006 translated equations mismatch');
const urls=s=>[...s.matchAll(/https?:\/\/[^\s"')]+/g)].map(x=>x[0]).sort();
assert.deepEqual(urls(sourceTexts[0]),urls(sourceTexts[1]),'006 source URLs differ between languages');
const h=p=>-(p>0?p*Math.log2(p):0)-((1-p)>0?(1-p)*Math.log2(1-p):0);
const ce=-(.8*Math.log2(.6)+.2*Math.log2(.4));
assert.ok(Math.abs(h(.8)-.7219280948873623)<1e-12);
assert.ok(Math.abs(ce-.8539580943104375)<1e-12);
assert.ok(Math.abs(ce-h(.8)-.13202999942307514)<1e-12);
assert.ok(Math.abs((.8*1+.2*2)-1.2)<1e-12);
const KL=(p,q)=>Object.keys(p).reduce((s,k)=>s+p[k]*Math.log2(p[k]/q[k]),0);
const jp={'00':.54,'01':.12,'10':.06,'11':.28};
const jq={'00':.40,'01':.10,'10':.10,'11':.40};
assert.ok(Math.abs(KL(jp,jq)-.07706378458684801)<1e-12);
console.log('information-theory-006-rendering-audit: PASS');
