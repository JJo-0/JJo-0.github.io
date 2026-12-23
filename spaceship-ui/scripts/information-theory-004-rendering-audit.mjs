/** Verify Information Theory 004 KO/EN original UF L5 slides, 46 math formulas and examples. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';
const root=fileURLToPath(new URL('../',import.meta.url));
const dist=path.resolve(root,process.argv[2]||'dist');
const slug='information-theory-004-chain-rule-and-mutual-information';
const attr=(n,key)=>n.attrs?.find(x=>x.name===key)?.value;
const find=(n,p)=>[...(p(n)?[n]:[]),...(n.childNodes||[]).flatMap(x=>find(x,p))];
const text=n=>n.nodeName==='#text'?n.value:(n.childNodes||[]).map(text).join('');
const classed=(n,c)=>(attr(n,'class')||'').split(/\s+/).includes(c);
const norm=s=>s.replace(/^[ \t]+/gm,'');
const formulas=s=>[...s.matchAll(/<Math\b[^>]*tex=\{String\.raw(.)([\s\S]*?)\1\}/g)].map(x=>norm(x[2]));
const kaTex=n=>find(n,x=>x.tagName==='annotation'&&attr(x,'encoding')==='application/x-tex').map(x=>norm(text(x)));
const pagesExpected=[1,2,3,4,5,6,7],sources=[],codes=[],mathLists=[];
for(const lang of ['ko','en']){
  const source=fs.readFileSync(path.join(root,'site/content',lang==='ko'?'posts/'+slug+'.mdx':'english/en-'+slug+'.mdx'),'utf8');
  const file=path.join(dist,lang==='ko'?'posts':'en/posts',slug,'index.html');
  const article=find(parse(fs.readFileSync(file,'utf8')),n=>n.tagName==='article')[0];
  assert.ok(article,lang+' article missing');
  const authored=formulas(source);
  assert.equal(authored.length,46,lang+' expected 46 mathematical equations');
  assert.equal(find(article,n=>n.tagName==="details" && find(n,m=>m.tagName==="summary").length===1).length,34,lang+" formula walkthroughs");
  assert.deepEqual(kaTex(article),authored,lang+' rendered equations not equal to source');
  assert.equal(find(article,n=>classed(n,'katex-error')).length,0,lang+' KaTeX error');
  for(const required of ['H(X^n)', 'p(x_1,\\ldots,x_n)','I(X;Y)=','D_{\\mathrm{KL}}','0.531004','I(X_1;X_2)']){
    assert.ok(authored.some(x=>x.includes(required)),lang+' missing equation '+required);
  }
  const pdfs=find(article,n=>attr(n,'data-original-lecture-pdf')!==undefined);
  assert.equal(pdfs.length,7,lang+' original slide count');
  assert.deepEqual(pdfs.map(n=>Number(attr(n,'data-original-page'))),pagesExpected);
  for(const view of pdfs){
    assert.equal(attr(view,'data-original-lecture'),'5');
    assert.equal(attr(view,'data-original-document'),'slides');
    assert.equal(Number(attr(view,'data-original-total-pages')),7);
    const canvas=find(view,n=>n.tagName==='canvas');
    assert.equal(canvas.length,1);
    const holder=find(view,n=>n.tagName==='original-pdf-canvas');
    assert.equal(holder.length,1);
    assert.ok(attr(holder[0],'data-pdf-src')?.startsWith('https://dl.dropboxusercontent.com/'));
    assert.ok(attr(holder[0],'data-pdf-src')?.includes('EEL_6532_Lec_5_slides.pdf'));
    assert.equal(Number(attr(holder[0],'data-page')),Number(attr(view,'data-original-page')));
    const link=find(view,n=>n.tagName==='a'&&attr(n,'data-original-page-link')!==undefined);
    assert.equal(link.length,1);
  }
  assert.doesNotMatch(source,/<OriginalLecturePdfPage[^>]*kind="notes"/,lang+' handwritten pages forbidden');
  assert.doesNotMatch(source,/guide-page-\d+/,lang+' artificial slide replacements forbidden');
  const tables=find(article,n=>attr(n,'data-information-table')!==undefined);
  assert.equal(tables.length,2,lang+' math/numeric tables');
  tables.forEach(table=>{
    assert.equal(find(table,n=>n.tagName==='table').length,1);
    assert.equal(find(table,n=>classed(n,'table-scroll')).length,1);
  });
  const experiment=source.match(/~~~python\n([\s\S]*?)\n~~~/);
  assert.ok(experiment,lang+' Python experiment missing');
  codes.push(experiment[1]);
  mathLists.push(authored);
  sources.push(source);
  console.log('004 '+lang+': 7 original PDF pages, 46 formulas, 2 tables, Python PASS');
}
assert.deepEqual(mathLists[0].slice().sort(),mathLists[1].slice().sort(),'KO/EN math set mismatch');
assert.equal(codes[0],codes[1],'KO/EN Python experiment mismatch');
const urlList=s=>[...s.matchAll(/https?:\/\/[^\s"')]+/g)].map(x=>x[0]).sort();
assert.deepEqual(urlList(sources[0]),urlList(sources[1]),'KO/EN source URLs mismatch');
const h2=p=>-(p?p*Math.log2(p):0)-((1-p)?(1-p)*Math.log2(1-p):0);
const mi=1-h2(.1);
assert.ok(Math.abs(mi-.5310044064107188)<1e-12);
assert.ok(Math.abs(.9*Math.log2(1.8)+.1*Math.log2(.2)-mi)<1e-12);
assert.ok(Math.abs((1+h2(.1))-1.4689955935892813)<1e-12);
console.log('information-theory-004-rendering-audit: PASS');
