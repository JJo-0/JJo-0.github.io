/** Information theory 011: original UF source, bilingual Math, reader, coding and numerical audit. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {parse} from 'parse5';

const root=fileURLToPath(new URL('../',import.meta.url));
const dist=path.resolve(root,process.argv[2]||'dist');
const slug='information-theory-011-hidden-markov-stationary-ergodic-aep';
const attr=(n,k)=>n.attrs?.find(x=>x.name===k)?.value;
const visit=(n,p)=>[...(p(n)?[n]:[]),...(n.childNodes||[]).flatMap(c=>visit(c,p))];
const text=n=>n.nodeName==='#text'?n.value:(n.childNodes||[]).map(text).join('');
const cls=(n,x)=>(attr(n,'class')||'').split(/\s+/).includes(x);
const norm=s=>s.replace(/^[ \t]+/gm,'');
const formulas=s=>[...s.matchAll(/<Math\b[^>]*tex=\{String\.raw(.)([\s\S]*?)\1\}/g)].map(m=>norm(m[2]));
const katex=d=>visit(d,n=>n.tagName==='annotation'&&attr(n,'encoding')==='application/x-tex').map(n=>norm(text(n)));
const originalPages=[...Array.from({length:6},(_,i)=>[16,i+1]),...Array.from({length:7},(_,i)=>[17,i+1])];
const mathList=[],pythonList=[],sourceList=[];
for(const lang of ['ko','en']){
  const mdx=fs.readFileSync(path.join(root,'site/content',lang==='ko'?'posts/'+slug+'.mdx':'english/en-'+slug+'.mdx'),'utf8');
  const html=fs.readFileSync(path.join(dist,lang==='ko'?'posts':'en/posts',slug,'index.html'),'utf8');
  const article=visit(parse(html),n=>n.tagName==='article')[0];
  assert.ok(article,lang+' 011 article did not render');
  const equations=formulas(mdx);
  assert.equal(equations.length,37,lang+' KaTeX inventory changed');
  assert.deepEqual(katex(article),equations,lang+' KaTeX rendering differs from authored equations');
  assert.equal(visit(article,n=>cls(n,'katex-error')).length,0,lang+' KaTeX errors');
  for(const needle of ['\\overline H(S)','\\alpha_t(s)','p_Y(y^n)',
     '\\mathcal A_\\delta^{(n)}','\\rho_n','\\ell(x^n)',
     '0.6840909091','0.8538834951','0.7199730940','\\ell_{\\rm typ}']){
     assert.ok(equations.some(x=>x.includes(needle)),lang+' essential mathematical teaching missing: '+needle);
  }
  const tables=visit(article,n=>attr(n,'data-information-table')!==undefined);
  assert.equal(tables.length,3,lang+' three quantitative tables required');
  for(const [i,t]of tables.entries()){
    assert.equal(visit(t,n=>n.tagName==='table').length,1,lang+' table '+(i+1)+' malformed');
    assert.equal(visit(t,n=>cls(n,'table-scroll')).length,1,lang+' table '+(i+1)+' missing scroll wrapper');
  }
  const originals=visit(article,n=>attr(n,'data-original-lecture-pdf')!==undefined);
  assert.equal(originals.length,13,lang+' must show all 13 original source PDF pages');
  assert.deepEqual(originals.map(n=>[Number(attr(n,'data-original-lecture')),Number(attr(n,'data-original-page'))]),originalPages,
    lang+' original UF lecture/page order is wrong');
  for(const original of originals){
    const lecture=Number(attr(original,'data-original-lecture'));
    const page=Number(attr(original,'data-original-page'));
    assert.equal(attr(original,'data-original-document'),'slides');
    assert.equal(Number(attr(original,'data-original-total-pages')),lecture===16?6:7);
    const holders=visit(original,n=>n.tagName==='original-pdf-canvas');
    assert.equal(holders.length,1);
    assert.equal(Number(attr(holders[0],'data-page')),page);
    assert.ok(attr(holders[0],'data-pdf-src')?.includes('/EEL_6532_Lec_'+lecture+'_slides.pdf?'),
      lang+' original PDF bytes URL mismatch');
    assert.equal(visit(original,n=>n.tagName==='canvas').length,1);
    assert.equal(visit(original,n=>n.tagName==='a'&&attr(n,'data-original-page-link')!==undefined).length,1);
  }
  const panels=visit(article,n=>attr(n,'data-lecture-panel')!==undefined);
  assert.equal(panels.length,13,lang+' one primary lecture panel per original slide required');
  assert.deepEqual(panels.map(panel=>{
    const source=visit(panel,n=>attr(n,'data-original-lecture-pdf')!==undefined)[0];
    return [Number(attr(source,'data-original-lecture')),Number(attr(source,'data-original-page'))];
  }),originalPages,lang+' sticky reader lost source order');
  for(const src of ['EEL_6532_Lec_16_slides.pdf','EEL_6532_Lec_17_slides.pdf',
                   'EEL6532_Lec_16.pdf','EEL6532_Lec_17.pdf',
                   'E2c7kKRqlJE','c1OPKbnKIRE']){
    assert.ok(mdx.includes(src),lang+' original lecture reference missing: '+src);
  }
  assert.doesNotMatch(mdx,/<OriginalLecturePdfPage[^>]*kind="notes"/,'handwritten pages should stay official links');
  assert.doesNotMatch(mdx,/발언.?(?:타임스탬프|타임코드).?(?:미확인|미검증)|transcript and timestamps unverified/i,
    lang+' public reader must not show source-acquisition status');
  const python=mdx.match(/~~~python\n([\s\S]*?)\n~~~/);
  assert.ok(python,lang+' reproducible source-coding Python is required');
  assert.ok(python[1].includes('forward_probability')&&python[1].includes('decode(code) == bits'),
    lang+' the experiment must independently verify HMP and exact zero-error decoding');
  pythonList.push(python[1]);mathList.push(equations);sourceList.push(mdx);
  console.log('011 '+lang+': 13 UF slides, 13 primary reader panels, 37 math, 3 quantitative tables PASS');
}
assert.deepEqual(mathList[0],mathList[1],'KO/EN equations or proof order differ');
assert.equal(pythonList[0],pythonList[1],'KO/EN reproducible code differs');
const urls=s=>[...s.matchAll(/https?:\/\/[^\s"')]+/g)].map(x=>x[0]).sort();
assert.deepEqual(urls(sourceList[0]),urls(sourceList[1]),'bilingual original university sources diverge');

const executed=spawnSync('python3',['-c',pythonList[0]],{
  timeout:35000,maxBuffer:1024*1024,encoding:'utf8'
});
if(executed.error||executed.status!==0){
  throw new Error('011 embedded Python failed: '+String(executed.error||executed.stderr).slice(-3000));
}
assert.match(executed.stdout,/zero-error prefix expected length 1\.5/);
assert.match(executed.stdout,/finite-block zero-error/);
console.log('011 reproducible Python executed successfully: HMP forward probabilities, exact block entropy, nonergodic mixture, prefix decoding');

function entropy(p){return -p.reduce((sum,x)=>sum+(x>0?x*Math.log2(x):0),0)}
const h2=x=>entropy([x,1-x]);
assert.ok(Math.abs(.5*(h2(.1)+h2(.4))-.7199730940219748)<1e-12);
assert.ok(Math.abs(h2(.05)-.28639695711595625)<1e-12);
assert.ok(Math.abs(h2(.1)+h2(.05)-.7553925507052375)<1e-12);
const P=[[.9,.1],[.1,.9]],eps=.05;
function forward(seq){
 let a=[.5*(seq[0]===0?1-eps:eps),.5*(seq[0]===1?1-eps:eps)];
 for(const y of seq.slice(1)){
  a=[0,1].map(next=>{
   const prediction=a[0]*P[0][next]+a[1]*P[1][next];
   return prediction*(next===y?1-eps:eps);
  });
 }
 return a[0]+a[1];
}
const left=forward([0,1,1])/forward([0,1]),right=forward([1,1,1])/forward([1,1]);
assert.ok(Math.abs(left-.6840909090909091)<1e-12);
assert.ok(Math.abs(right-.853883495145631)<1e-12);
assert.ok(Math.abs(left-right)>.1,'observations must provide a non-Markov counterexample');
function bits(n){
 const a=[];for(let mask=0;mask<2**n;mask++){let s=[];for(let k=n-1;k>=0;k--)s.push((mask>>>k)&1);a.push(s)}return a;
}
for(const [n,target] of [[1,1],[2,1.6712478854],[4,2.9742141741],[8,5.5739364809],[12,8.1736293276]]){
 const H=entropy(bits(n).map(forward));
 assert.ok(Math.abs(H-target)<1e-9,'independently calculated HMP block entropy mismatch at n='+n);
}
assert.ok(Math.abs(.5*1+.25*2+.25*2-1.5)<1e-12);
console.log('information-theory-011-rendering-audit: PASS');
