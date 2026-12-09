/** Information Theory 009: source-faithful bilingual AEP and Shannon source-coding audit. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.resolve(root, process.argv[2] || 'dist');
const slug = 'information-theory-009-aep-typical-sets-source-coding';
const attr = (n,k) => n.attrs?.find(x=>x.name===k)?.value;
const all = (n,test) => [...(test(n)?[n]:[]),...(n.childNodes||[]).flatMap(c=>all(c,test))];
const text = n => n.nodeName==='#text'?n.value:(n.childNodes||[]).map(text).join('');
const cls = (n,c) => (attr(n,'class')||'').split(/\s+/).includes(c);
const norm = s => s.replace(/^[ \t]+/gm,'');
const formulas = s => [...s.matchAll(/<Math\b[^>]*tex=\{String\.raw(.)([\s\S]*?)\1\}/g)].map(m=>norm(m[2]));
const mathDOM = doc => all(doc,n=>n.tagName==='annotation'&&attr(n,'encoding')==='application/x-tex').map(n=>norm(text(n)));
const expected = [...Array.from({length:6},(_,i)=>[12,i+1]),...Array.from({length:6},(_,i)=>[13,i+1])];
const sourceTexts=[],mathLists=[],programs=[];
for(const lang of ['ko','en']){
  const sourcePath=lang==='ko'?'posts/'+slug+'.mdx':'english/en-'+slug+'.mdx';
  const source=fs.readFileSync(path.join(root,'site/content',sourcePath),'utf8');
  const html=fs.readFileSync(path.join(dist,lang==='ko'?'posts':'en/posts',slug,'index.html'),'utf8');
  const article=all(parse(html),n=>n.tagName==='article')[0];
  assert.ok(article,lang+' 009 article not built');
  const math=formulas(source);
  assert.equal(math.length,42,lang+' authored equations inventory changed');
  assert.deepEqual(mathDOM(article),math,lang+' displayed KaTeX differs from source');
  assert.equal(all(article,n=>cls(n,'katex-error')).length,0,lang+' KaTeX error');
  for(const needle of ['\\widehat p_{', '\\mathcal T_', '\\mathcal A_', '\\Pr\\{X^n', '\\binom{10}', 'R^\\star', 'P_e^{(n)}', '\\mathcal B_n', '\\operatorname{Var}', '\\mathcal C(q)']){
    assert.ok(math.some(s=>s.includes(needle)),lang+' required theorem missing: '+needle);
  }
  const tables=all(article,n=>attr(n,'data-information-table')!==undefined);
  assert.equal(tables.length,3,lang+' three quantitative tables required');
  tables.forEach((t,i)=>{
    assert.equal(all(t,n=>n.tagName==='table').length,1,lang+' table '+(i+1)+' must be valid Markdown');
    assert.equal(all(t,n=>cls(n,'table-scroll')).length,1,lang+' table '+(i+1)+' missing scrollable wrapper');
  });
  const originals=all(article,n=>attr(n,'data-original-lecture-pdf')!==undefined);
  assert.equal(originals.length,12,lang+' must preserve all 12 original PDF pages');
  assert.deepEqual(originals.map(n=>[Number(attr(n,'data-original-lecture')),Number(attr(n,'data-original-page'))]),expected,lang+' original source page ordering');
  for(const original of originals){
    const lecture=Number(attr(original,'data-original-lecture'));
    const page=Number(attr(original,'data-original-page'));
    assert.equal(attr(original,'data-original-document'),'slides');
    assert.equal(Number(attr(original,'data-original-total-pages')),6);
    const holder=all(original,n=>n.tagName==='original-pdf-canvas');
    assert.equal(holder.length,1);
    assert.equal(Number(attr(holder[0],'data-page')),page);
    assert.ok(attr(holder[0],'data-pdf-src')?.includes('/EEL_6532_Lec_'+lecture+'_slides.pdf?'),lang+' wrong real PDF URL');
    assert.equal(all(original,n=>n.tagName==='canvas').length,1);
    assert.equal(all(original,n=>n.tagName==='a'&&attr(n,'data-original-page-link')!==undefined).length,1);
  }
  const panels=all(article,n=>attr(n,'data-lecture-panel')!==undefined);
  assert.equal(panels.length,12,lang+' one reader panel per original page');
  assert.deepEqual(panels.map(panel=>{
    const original=all(panel,n=>attr(n,'data-original-lecture-pdf')!==undefined)[0];
    return [Number(attr(original,'data-original-lecture')),Number(attr(original,'data-original-page'))];
  }),expected,lang+' original pages missing from reader');
  assert.doesNotMatch(source,/<OriginalLecturePdfPage[^>]*kind="notes"/,'handwritten images excluded');
  for(const name of ['EEL_6532_Lec_12_slides.pdf','EEL_6532_Lec_13_slides.pdf','EEL6532_Lec_12.pdf','EEL6532_Lec_13.pdf']){
    assert.ok(source.includes(name),lang+' missing official source '+name);
  }
  assert.ok(source.includes('source-coding')&&source.includes('0.468996'),'source or numerical examples missing');
  const python=source.match(/~~~python\n([\s\S]*?)\n~~~/);
  assert.ok(python,lang+' exact reproducible Python experiment missing');
  sourceTexts.push(source);mathLists.push(math);programs.push(python[1]);
  console.log('009 '+lang+': 12 official UF slides, 12 reader panels, 42 Math, 3 tables PASS');
}
assert.deepEqual(mathLists[0],mathLists[1],'KO/EN math expressions/order differ');
assert.equal(programs[0],programs[1],'KO/EN Python experiments differ');
const urls=s=>[...s.matchAll(/https?:\/\/[^\s"')]+/g)].map(m=>m[0]).sort();
assert.deepEqual(urls(sourceTexts[0]),urls(sourceTexts[1]),'KO/EN external original-source links differ');
const H=p=>-p.reduce((a,x)=>a+(x?x*Math.log2(x):0),0);
const p=.1,delta=.15,h=H([p,1-p]);
assert.ok(Math.abs(h-.4689955935892812)<1e-12);
const choose=(n,k)=>{let res=1;for(let i=1;i<=k;i++)res=res*(n-k+i)/i;return res;};
function exact(n){let lo=Infinity,hi=-Infinity,mass=0,size=0;for(let k=0;k<=n;k++){
  const info=-(k*Math.log2(p)+(n-k)*Math.log2(1-p))/n;
  if(Math.abs(info-h)<=delta){
    const count=Math.round(choose(n,k));
    lo=Math.min(lo,k);hi=Math.max(hi,k);
    mass+=count*p**k*(1-p)**(n-k);size+=count;
  }
}return{lo,hi,mass,size};}
for(const[n,lo,hi,target]of [[10,1,1,.387420489],[50,3,7,.7661261600523757],[100,6,14,.8698501482480878],[400,22,58,.997847101021185]]){
  const x=exact(n);
  assert.equal(x.lo,lo);assert.equal(x.hi,hi);
  assert.ok(Math.abs(x.mass-target)<1e-9, 'binomial typical-set mass mismatch at n='+n);
  if(n>=50)assert.ok(Math.log2(x.size+1)<=Math.floor(n*.65),'index capacity must hold at n='+n);
}
assert.ok(Math.abs(10*p*(1-p)**9-.387420489)<1e-12);
console.log('information-theory-009-rendering-audit: PASS');
