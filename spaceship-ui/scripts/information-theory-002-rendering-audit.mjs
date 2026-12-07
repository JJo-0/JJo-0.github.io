/** Check Lecture 3's five original slides, two MIT source pages, and 185 typeset equations.
 * Important handwritten proofs are LaTeX text, never scanned note images.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';
const root=fileURLToPath(new URL('../',import.meta.url));
const dist=path.resolve(root,process.argv[2]||'dist');
const slug='information-theory-002-entropy-from-axioms-to-average';
const mathRegex=/<Math\b[^>]*tex=\{String\.raw`([^`]+)`\}/g;
const tableRegex=/<InformationTable\b[^>]*>\s*([\s\S]*?)\s*<\/InformationTable>/g;
const expected={slides:[1,2,3,4,5],mit:[2,4]};
const filename={slides:'EEL_6532_Lec_3_slides.pdf',mit:'MIT6_441S16_chapter_1.pdf'};
const a=(node,key)=>node.attrs?.find(x=>x.name===key)?.value;
const cls=(n,c)=>(a(n,'class')||'').split(/\s+/).includes(c);
const find=(node,p)=>[...(p(node)?[node]:[]),...(node.childNodes||[]).flatMap(n=>find(n,p))];
const text=(node)=>node.nodeName==='#text'?node.value:(node.childNodes||[]).map(text).join('');
const normalizeIndent=(value)=>value.replace(/^[ \t]+/gm,'');
const tex=(node)=>find(node,n=>n.tagName==='annotation'&&a(n,'encoding')==='application/x-tex').map(n=>normalizeIndent(text(n)));
const formulas=(src)=>[...src.matchAll(mathRegex)].map(m=>normalizeIndent(m[1]));
const countExpected=[8,18,12], code=[];
for(const lang of ['ko','en']){
 const src=fs.readFileSync(path.join(root,'site/content',lang==='ko'?'posts/'+slug+'.mdx':'english/en-'+slug+'.mdx'),'utf8');
 const rendered=fs.readFileSync(path.join(dist,lang==='ko'?'posts':'en/posts',slug,'index.html'),'utf8');
 const dom=parse(rendered),article=find(dom,n=>n.tagName==='article')[0];
 assert.ok(article,lang+' article missing');
 const maths=formulas(src);
 assert.equal(maths.length,185,lang+' exact math inventory changed');
 assert.ok(maths.some(tex => tex.includes('h(nm)') && tex.includes('h(n)+h(m)')),lang+' uniform grouping lemma transcription missing');
 assert.ok(maths.some(tex => tex.includes('\\log_2N') && tex.includes('\\sum_')),lang+' rational refinement proof missing');
 assert.doesNotMatch(src, /<OriginalLecturePdfPage[^>]*kind="notes"/, lang+' handwritten photos must be absent');
 assert.deepEqual(tex(article),maths,lang+' rendered KaTeX differs from manuscript');
 assert.equal(find(article,n=>cls(n,'katex-error')).length,0);
 const sourceTables=[...src.matchAll(tableRegex)].map(m=>formulas(m[1]));
 const tables=find(article,n=>a(n,'data-information-table')!==undefined);
 assert.deepEqual(sourceTables.map(x=>x.length),countExpected);
 assert.equal(tables.length,3,lang+' missing math tables');
 tables.forEach((table,i)=>{
   assert.equal(find(table,n=>n.tagName==='table').length,1);
   assert.equal(find(table,n=>cls(n,'table-scroll')).length,1);
   assert.deepEqual(tex(table),sourceTables[i]);
 });
 const views=find(article,n=>a(n,'data-original-lecture-pdf')!==undefined);
 assert.equal(views.length,7,lang+' needs five UF review slides and two MIT PDF pages');
 assert.equal(views.filter(node=>a(node,'data-original-document')==='notes').length,0);
 for(const kind of ['slides','mit']){
   const matches=views.filter(n=>a(n,'data-original-document')===kind);
   assert.deepEqual(matches.map(n=>Number(a(n,'data-original-page'))),expected[kind]);
   for(const view of matches){
      const pg=Number(a(view,'data-original-page'));
      assert.equal(a(view,'data-original-lecture'),kind==='mit'?'MIT6.441':'3');
      const holder=find(view,n=>n.tagName==='original-pdf-canvas');
      assert.equal(holder.length,1);
      const url=a(holder[0],'data-pdf-src');
      assert.ok(url.includes(filename[kind]));
      assert.ok(url.startsWith(kind==='mit'?'https://ocw.mit.edu/':'https://dl.dropboxusercontent.com/'));
      assert.equal(Number(a(holder[0],'data-page')),pg);
      assert.equal(find(view,n=>n.tagName==='canvas').length,1);
      assert.equal(find(view,n=>n.tagName==='iframe').length,0);
      assert.equal(find(view,n=>cls(n,'page-annotation')).length,1);
      const sourceLink=find(view,n=>n.tagName==='a'&&a(n,'data-original-page-link')!==undefined);
      assert.equal(sourceLink.length,1);
      assert.equal(Number(a(sourceLink[0],'data-original-page-number')),pg);
   }
 }
 assert.ok(!/guide-page-\d/.test(src),'AI-redrawn originals are prohibited');
 const blocks=[...src.matchAll(/```python\n([\s\S]*?)\n```/g)];
 assert.equal(blocks.length,1);
 code.push(blocks[0][1]);
 console.log('002 '+lang+' source '+maths.length+' KaTeX; three tables; 5 UF slides + 2 MIT original pages; handwritten proofs typeset');
}
assert.equal(code[0],code[1],'Bilingual experiment mismatch');
const log2=Math.log2,h2=p=>-(p? p*log2(p):0)-((1-p)?(1-p)*log2(1-p):0);
assert.ok(Math.abs(h2(.25)-.8112781244591328)<1e-11);
assert.ok(Math.abs(h2(.01)-.08079313589591118)<1e-11);
assert.ok(Math.abs(h2(.01)-h2(.99))<1e-11);
assert.ok(Math.abs(h2(.5)-1)<1e-11);
assert.ok(Math.abs(h2(.25)/.25-3.2451124978365313)<1e-11);
console.log('002 original PDF and entropy audit PASSED');
