/** Check all eight original UF Lecture 4 pages and accessible bilingual typesetting. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';

const root=fileURLToPath(new URL('../',import.meta.url));
const dist=path.resolve(root,process.argv[2]||'dist');
const slug='information-theory-003-joint-and-conditional-entropy';
const mathRegex=/<Math\b[^>]*tex=\{String\.raw(.)([\s\S]*?)\1\}/g;
const tableRegex=/<InformationTable\b[^>]*>\s*([\s\S]*?)\s*<\/InformationTable>/g;
const attr=(n,key)=>n.attrs?.find(x=>x.name===key)?.value;
const find=(n,p)=>[...(p(n)?[n]:[]),...(n.childNodes||[]).flatMap(x=>find(x,p))];
const txt=n=>n.nodeName==='#text'?n.value:(n.childNodes||[]).map(txt).join('');
const cls=(n,c)=>(attr(n,'class')||'').split(/\s+/).includes(c);
const norm=s=>s.replace(/^[ \t]+/gm,'');
const maths=s=>[...s.matchAll(mathRegex)].map(m=>norm(m[2]));
const renderedMath=n=>find(n,x=>x.tagName==='annotation'&&attr(x,'encoding')==='application/x-tex').map(x=>norm(txt(x)));
const sources=[],codes=[];
for(const lang of ['ko','en']){
  const source=fs.readFileSync(path.join(root,'site/content',lang==='ko'?'posts/'+slug+'.mdx':'english/en-'+slug+'.mdx'),'utf8');
  const html=fs.readFileSync(path.join(dist,lang==='ko'?'posts':'en/posts',slug,'index.html'),'utf8');
  const article=find(parse(html),n=>n.tagName==='article')[0];
  assert.ok(article,lang+' article not found');
  const eq=maths(source);
  assert.equal(eq.length,135,lang+' authored mathematical expressions');
  assert.deepEqual(renderedMath(article),eq,lang+' KaTeX source/output mismatch');
  assert.equal(find(article,n=>cls(n,'katex-error')).length,0);
  for(const needle of ['H(X,Y)=','p_{XY}(x,y)','H(X|Y)','p_{X|Y}','H(X,Y)=H(Y)+H(X|Y)']){
    assert.ok(eq.some(v=>v.includes(needle)),lang+' missing equation '+needle);
  }
  assert.doesNotMatch(source,/<OriginalLecturePdfPage[^>]*kind="notes"/);
  assert.doesNotMatch(source,/guide-page-\d+/);
  const tableEq=[...source.matchAll(tableRegex)].map(x=>maths(x[1]));
  assert.deepEqual(tableEq.map(x=>x.length),[4,6,8,8],lang+' table formula inventory');
  const tables=find(article,n=>attr(n,'data-information-table')!==undefined);
  assert.equal(tables.length,4,lang+' table count');
  tables.forEach((table,i)=>{
    assert.equal(find(table,n=>n.tagName==='table').length,1);
    assert.equal(find(table,n=>cls(n,'table-scroll')).length,1);
    assert.deepEqual(renderedMath(table),tableEq[i]);
  });
  const pages=find(article,n=>attr(n,'data-original-lecture-pdf')!==undefined);
  assert.equal(pages.length,9,lang+' source page count');
  const uf=pages.filter(x=>attr(x,'data-original-document')==='slides');
  const mit=pages.filter(x=>attr(x,'data-original-document')==='mit');
  assert.deepEqual(uf.map(x=>Number(attr(x,'data-original-page'))),[1,2,3,4,5,6,7,8]);
  assert.deepEqual(mit.map(x=>Number(attr(x,'data-original-page'))),[3]);
  for(const view of pages){
    const isMIT=attr(view,'data-original-document')==='mit',p=Number(attr(view,'data-original-page'));
    assert.equal(attr(view,'data-original-lecture'),isMIT?'MIT6.441':'4');
    assert.equal(Number(attr(view,'data-original-total-pages')),isMIT?13:8);
    const holder=find(view,n=>n.tagName==='original-pdf-canvas');
    assert.equal(holder.length,1);
    const url=attr(holder[0],'data-pdf-src');
    assert.ok(url.startsWith(isMIT?'https://ocw.mit.edu/':'https://dl.dropboxusercontent.com/'));
    assert.ok(url.includes(isMIT?'MIT6_441S16_chapter_1.pdf':'EEL_6532_Lec_4_slides.pdf'));
    assert.equal(Number(attr(holder[0],'data-page')),p);
    assert.equal(find(view,n=>n.tagName==='canvas').length,1);
    assert.equal(find(view,n=>cls(n,'page-annotation')).length,1);
    const links=find(view,n=>n.tagName==='a'&&attr(n,'data-original-page-link')!==undefined);
    assert.equal(links.length,1);
    assert.equal(Number(attr(links[0],'data-original-page-number')),p);
  }
  const experiment=source.match(/~~~python\n([\s\S]*?)\n~~~/);
  assert.ok(experiment,lang+' Python experiment');
  codes.push(experiment[1]);sources.push(source);
  console.log('003 '+lang+': 8 UF slides, MIT p3, 135 equations, 4 tables: PASS');
}
assert.equal(codes[0],codes[1],'bilingual Python source mismatch');
const links=s=>[...s.matchAll(/https?:\/\/[^\s"')]+/g)].map(x=>x[0]).sort();
assert.deepEqual(links(sources[0]),links(sources[1]),'bilingual original-source URLs differ');
const h2=p=>-(p?p*Math.log2(p):0)-((1-p)?(1-p)*Math.log2(1-p):0);
const hx=h2(.1),hy=h2(.2),hxy=-(.8*Math.log2(.8)+.2*Math.log2(.1));
assert.ok(Math.abs(hx-.4689955935892812)<1e-12);
assert.ok(Math.abs(hy-.7219280948873623)<1e-12);
assert.ok(Math.abs(hxy-.9219280948873623)<1e-12);
assert.ok(Math.abs(hy+.2-hxy)<1e-12);
console.log('information-theory-003-rendering-audit: PASS');
