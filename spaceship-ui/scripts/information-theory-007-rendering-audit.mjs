/** Verify Information Theory 007's full original UF lecture sequence, bilingual math and examples. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';

const root=fileURLToPath(new URL('../',import.meta.url));
const dist=path.resolve(root,process.argv[2]||'dist');
const slug='information-theory-007-jensen-log-sum-data-processing';
const attr=(n,k)=>n.attrs?.find(a=>a.name===k)?.value;
const all=(n,p)=>[...(p(n)?[n]:[]),...(n.childNodes||[]).flatMap(c=>all(c,p))];
const text=n=>n.nodeName==='#text'?n.value:(n.childNodes||[]).map(text).join('');
const cls=(n,c)=>(attr(n,'class')||'').split(/\s+/).includes(c);
const norm=s=>s.replace(/^[ \t]+/gm,'');
const formulas=s=>[...s.matchAll(/<Math\b[^>]*tex=\{String\.raw(.)([\s\S]*?)\1\}/g)].map(m=>norm(m[2]));
const rendered=n=>all(n,x=>x.tagName==='annotation'&&attr(x,'encoding')==='application/x-tex').map(n=>norm(text(n)));
const expected=[...Array.from({length:5},(_,i)=>[8,i+1]),...Array.from({length:9},(_,i)=>[9,i+1]),...Array.from({length:7},(_,i)=>[10,i+1])];
const sourceTexts=[],mathLists=[],programs=[];
for(const lang of ['ko','en']){
  const file=lang==='ko'?'posts/'+slug+'.mdx':'english/en-'+slug+'.mdx';
  const src=fs.readFileSync(path.join(root,'site/content',file),'utf8');
  const html=fs.readFileSync(path.join(dist,lang==='ko'?'posts':'en/posts',slug,'index.html'),'utf8');
  const article=all(parse(html),n=>n.tagName==='article')[0];
  assert.ok(article,lang+' study article not found');
  const math=formulas(src);
  assert.equal(math.length,38,lang+' authored source math count');
  assert.deepEqual(rendered(article),math,lang+' KaTeX must equal original source formulas');
  assert.equal(all(article,n=>cls(n,'katex-error')).length,0,'KaTeX rendering error');
  for(const needle of ['I(X;Z)','D_{\\rm KL}','\\mathbb E[f(T)]','0.173254','I(p,W)']){
    assert.ok(math.some(x=>x.includes(needle)),lang+' missing '+needle);
  }
  const tables=all(article,n=>attr(n,'data-information-table')!==undefined);
  assert.equal(tables.length,2,lang+' expected two numerical tables');
  for(const table of tables){
    assert.equal(all(table,n=>n.tagName==='table').length,1,lang+' malformed Markdown table');
    assert.equal(all(table,n=>cls(n,'table-scroll')).length,1,lang+' table must have accessible scroll wrapper');
  }
  const originals=all(article,n=>attr(n,'data-original-lecture-pdf')!==undefined);
  assert.equal(originals.length,21,lang+' should retain every original UF L8-L10 review-slide page');
  const tuples=originals.map(n=>[Number(attr(n,'data-original-lecture')),Number(attr(n,'data-original-page'))]);
  assert.deepEqual(tuples,expected,lang+' slide order changed');
  for(const view of originals){
    const lecture=Number(attr(view,'data-original-lecture')),page=Number(attr(view,'data-original-page'));
    assert.equal(attr(view,'data-original-document'),'slides');
    assert.equal(Number(attr(view,'data-original-total-pages')),{8:5,9:9,10:7}[lecture]);
    const holder=all(view,n=>n.tagName==='original-pdf-canvas');
    assert.equal(holder.length,1);
    assert.equal(Number(attr(holder[0],'data-page')),page);
    assert.ok(attr(holder[0],'data-pdf-src')?.includes('EEL_6532_Lec_'+lecture+'_slides.pdf'),lang+' bad original source');
    assert.equal(all(view,n=>n.tagName==='canvas').length,1);
    assert.equal(all(view,n=>n.tagName==='a'&&attr(n,'data-original-page-link')!==undefined).length,1);
  }
  const panels=all(article,n=>attr(n,'data-lecture-panel')!==undefined);
  assert.equal(panels.length,21,lang+' every original page must be a primary sticky lecture panel');
  assert.deepEqual(panels.map(p=>{
    const view=all(p,n=>attr(n,'data-original-lecture-pdf')!==undefined)[0];
    return [Number(attr(view,'data-original-lecture')),Number(attr(view,'data-original-page'))];
  }),expected,lang+' primary lecture panels reorder slides');
  assert.doesNotMatch(src,/<OriginalLecturePdfPage[^>]*kind="notes"/,'handwritten-note scans excluded');
  const program=src.match(/~~~python\n([\s\S]*?)\n~~~/);
  assert.ok(program,lang+' source Python experiment missing');
  mathLists.push(math.slice().sort());programs.push(program[1]);sourceTexts.push(src);
  console.log('007 '+lang+': UF L8=5 L9=9 L10=7 original slides, 21 sticky lecture panels, 38 math, 2 tables PASS');
}
assert.deepEqual(mathLists[0],mathLists[1],'KO/EN mathematical formulas differ');
assert.equal(programs[0],programs[1],'KO/EN reference experiment differs');
const urls=s=>[...s.matchAll(/https?:\/\/[^\s"')]+/g)].map(m=>m[0]).sort();
assert.deepEqual(urls(sourceTexts[0]),urls(sourceTexts[1]),'KO/EN official source URLs differ');
const H=p=>-p.reduce((s,x)=>s+(x>0?x*Math.log2(x):0),0);
const KL=(p,q)=>p.reduce((s,x,i)=>s+(x>0?x*Math.log2(x/q[i]):0),0);
const entropyGap=1-H([.9,.1]),initialKL=KL([.6,.3,.1],[.1,.3,.6]);
assert.ok(Math.abs(entropyGap-.5310044064107188)<1e-12);
assert.ok(Math.abs(initialKL-1.292481250360578)<1e-12);
assert.equal(KL([.7,.3],[.7,.3]),0);
assert.ok(Math.abs((1-H([.1,.9]))-.5310044064107188)<1e-12);
assert.ok(Math.abs((1-H([.26,.74]))-.17325362750738216)<1e-12);
console.log('information-theory-007-rendering-audit: PASS');
