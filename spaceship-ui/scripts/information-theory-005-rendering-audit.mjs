/** Information Theory 005: bilingual source, official PDF and mathematical rendering contract. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';

const root=fileURLToPath(new URL('../',import.meta.url));
const dist=path.resolve(root,process.argv[2]||'dist');
const slug='information-theory-005-conditional-mutual-information-and-kl';
const attr=(n,key)=>n.attrs?.find(x=>x.name===key)?.value;
const nodes=(n,p)=>[...(p(n)?[n]:[]),...(n.childNodes||[]).flatMap(x=>nodes(x,p))];
const text=n=>n.nodeName==='#text'?n.value:(n.childNodes||[]).map(text).join('');
const hasClass=(n,c)=>(attr(n,'class')||'').split(/\s+/).includes(c);
const norm=s=>s.replace(/^[ \t]+/gm,'');
const maths=s=>[...s.matchAll(/<Math\b[^>]*tex=\{String\.raw(.)([\s\S]*?)\1\}/g)].map(x=>norm(x[2]));
const latex=n=>nodes(n,x=>x.tagName==='annotation'&&attr(x,'encoding')==='application/x-tex').map(x=>norm(text(x)));
const sourceTexts=[],pythonScripts=[],allMath=[];
for(const lang of ['ko','en']){
  const src=fs.readFileSync(path.join(root,'site/content',lang==='ko'?'posts/'+slug+'.mdx':'english/en-'+slug+'.mdx'),'utf8');
  const html=fs.readFileSync(path.join(dist,lang==='ko'?'posts':'en/posts',slug,'index.html'),'utf8');
  const article=nodes(parse(html),n=>n.tagName==='article')[0];
  assert.ok(article,lang+' article missing');
  const eq=maths(src);
  assert.equal(eq.length,32,lang+' must retain the 32 source formulas');
  assert.deepEqual(latex(article),eq,lang+' authored math differs from rendered KaTeX');
  assert.equal(nodes(article,n=>hasClass(n,'katex-error')).length,0);
  for(const item of ['I(X;Y\\mid Z)','D_{\\mathrm{KL}}','I(S;Y_2\\mid Y_1)','0.104818','0.736966']){
    assert.ok(eq.some(x=>x.includes(item)),lang+' missing expected formula '+item);
  }
  const tables=nodes(article,n=>attr(n,'data-information-table')!==undefined);
  assert.equal(tables.length,3,lang+' expected 3 tables');
  for(const table of tables){
    assert.equal(nodes(table,n=>n.tagName==='table').length,1);
    assert.equal(nodes(table,n=>hasClass(n,'table-scroll')).length,1);
  }
  const pdfs=nodes(article,n=>attr(n,'data-original-lecture-pdf')!==undefined);
  assert.equal(pdfs.length,6,lang+' expected 5 UF slides and MIT Ch2 reference');
  const slides=pdfs.filter(n=>attr(n,'data-original-document')==='slides');
  const mit=pdfs.filter(n=>attr(n,'data-original-document')==='mit2');
  assert.deepEqual(slides.map(n=>Number(attr(n,'data-original-page'))),[1,2,3,4,5]);
  assert.deepEqual(mit.map(n=>Number(attr(n,'data-original-page'))),[8]);
  assert.equal(nodes(article,n=>attr(n,'data-original-document')==='notes').length,0);
  for(const view of pdfs){
    const isMIT=attr(view,'data-original-document')==='mit2';
    const page=Number(attr(view,'data-original-page'));
    assert.equal(attr(view,'data-original-lecture'),isMIT?'MIT6.441':'6');
    assert.equal(Number(attr(view,'data-original-total-pages')),isMIT?12:5);
    const holder=nodes(view,n=>n.tagName==='original-pdf-canvas');
    assert.equal(holder.length,1);
    const url=attr(holder[0],'data-pdf-src');
    assert.ok(url.startsWith(isMIT?'https://ocw.mit.edu/':'https://dl.dropboxusercontent.com/'));
    assert.ok(url.includes(isMIT?'MIT6_441S16_chapter_2.pdf':'EEL_6532_Lec_6_slides.pdf'));
    assert.equal(Number(attr(holder[0],'data-page')),page);
    assert.equal(nodes(view,n=>n.tagName==='canvas').length,1);
    const sourceLink=nodes(view,n=>n.tagName==='a'&&attr(n,'data-original-page-link')!==undefined);
    assert.equal(sourceLink.length,1);
    assert.equal(Number(attr(sourceLink[0],'data-original-page-number')),page);
  }
  const panels=nodes(article,n=>attr(n,'data-lecture-panel')!==undefined);
  assert.equal(panels.length,5,lang+' each original UF slide must have its own lecture panel');
  assert.deepEqual(panels.map(n=>Number(attr(nodes(n,x=>attr(x,'data-original-document')==='slides')[0],'data-original-page'))),[1,2,3,4,5]);
  assert.doesNotMatch(src,/<OriginalLecturePdfPage[^>]*kind="notes"/);
  assert.doesNotMatch(src,/guide-page-\d+/);
  const block=src.match(/~~~python\n([\s\S]*?)\n~~~/);
  assert.ok(block,lang+' Python experiment missing');
  pythonScripts.push(block[1]);sourceTexts.push(src);allMath.push(eq.slice().sort());
  console.log('005 '+lang+': UF slides 1-5, MIT Ch2 p8, 5 lecture-reader panels, 32 equations, 3 tables PASS');
}
assert.equal(pythonScripts[0],pythonScripts[1],'KO/EN Python mismatch');
assert.deepEqual(allMath[0],allMath[1],'KO/EN equation mismatch');
const urls=s=>[...s.matchAll(/https?:\/\/[^\s"')]+/g)].map(m=>m[0]).sort();
assert.deepEqual(urls(sourceTexts[0]),urls(sourceTexts[1]),'KO/EN original-source URLs differ');

const h=p=>-(p>0?p*Math.log2(p):0)-((1-p)>0?(1-p)*Math.log2(1-p):0);
const increment=h(.26)-h(.2);
const klpq=.9*Math.log2(1.8)+.1*Math.log2(.2);
const klqp=.5*Math.log2(5/9)+.5*Math.log2(5);
assert.ok(Math.abs(increment-.10481827760525553)<1e-12);
assert.ok(Math.abs(1-h(.1)+increment-.6358226840159743)<1e-12);
assert.ok(Math.abs(klpq-.5310044064107188)<1e-12);
assert.ok(Math.abs(klqp-.7369655941662061)<1e-12);
console.log('information-theory-005-rendering-audit: PASS');
