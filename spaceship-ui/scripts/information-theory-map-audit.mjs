/** Every published Information Theory episode must appear exactly once in the learning map. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';

const root=fileURLToPath(new URL('../',import.meta.url));
const dist=path.resolve(root,process.argv[2]||'dist');
const roadmap=JSON.parse(fs.readFileSync(path.join(root,'src/data/information-theory-series.json'),'utf8'));
const attr=(n,k)=>n.attrs?.find(a=>a.name===k)?.value;
const visit=(node,p)=>[...(p(node)?[node]:[]),...(node.childNodes||[]).flatMap(c=>visit(c,p))];
const published=new Map();
const sourceDir=path.join(root,'site/content/posts');
for(const name of fs.readdirSync(sourceDir).filter(x=>/^information-theory-\d{3}-.*\.mdx$/.test(x))){
  const src=fs.readFileSync(path.join(sourceDir,name),'utf8');
  const fm=src.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  assert.ok(fm,'missing frontmatter '+name);
  assert.match(fm[1],/^[ ]{2}id: information-theory$/m,name+' series id');
  if(!/^draft: false$/m.test(fm[1])) continue;
  const order=Number(fm[1].match(/^[ ]{2}order: (\d+)$/m)?.[1]);
  assert.ok(Number.isSafeInteger(order)&&order>=0,name+' invalid series order');
  assert.ok(!published.has(order),'duplicate published order '+order);
  const slug=fm[1].match(/^slug: (.*)$/m)?.[1];
  assert.equal(slug,name.slice(0,-4),name+' slug mismatch');
  const enPath=path.join(root,'site/content/english','en-'+name);
  assert.ok(fs.existsSync(enPath),name+' full English article not found');
  published.set(order,slug);
}
const assignments=new Map();
for(const module of roadmap.modules){
  for(const order of module.orders){
    assert.ok(Number.isInteger(order)&&order>=0,'invalid roadmap order '+order);
    assert.ok(!assignments.has(order),'duplicate roadmap registration '+order);
    assignments.set(order,module.id);
  }
}
for(const [order] of published) assert.ok(assignments.has(order),'published article '+order+' missing from roadmap');
assert.equal(roadmap.modules.length,26);
assert.equal(roadmap.modules.reduce((s,m)=>s+m.units,0),324);
const allOrders=[...published.keys()].sort((a,b)=>a-b);
for(const [order,slug] of [...published.entries()].sort((a,b)=>a[0]-b[0])){
  for(const language of ['ko','en']){
    const prefix=language==='en'?'en/posts':'posts';
    const file=path.join(dist,prefix,slug,'index.html');
    assert.ok(fs.existsSync(file),language+' missing published page '+slug);
    const authored=fs.readFileSync(path.join(root,'site/content',language==='en'?'english/en-'+slug+'.mdx':'posts/'+slug+'.mdx'),'utf8');
    const readerStatusBoilerplate=/(?:발언[^\r\n]{0,50}(?:미확인|미검증)|(?:자막|타임스탬프|타임코드)[^\r\n]{0,45}(?:미확인|미검증)|(?:transcript|captions|timecodes|timestamps)[^\r\n]{0,50}(?:unverified|not verified)|no unsupported transcript|video quotations or timecodes are not fabricated)/i;
    assert.doesNotMatch(authored,readerStatusBoilerplate,
      language+' publish actual lecture content, not transcript acquisition status: '+slug);
    const html=fs.readFileSync(file,'utf8'),doc=parse(html);
    const maps=visit(doc,n=>attr(n,'data-information-theory-map')!==undefined);
    assert.equal(maps.length,1,language+' study map missing for '+slug);
    const lists=visit(maps[0],n=>attr(n,'data-information-theory-published')!==undefined);
    assert.equal(lists.length,1,language+' published reading sequence missing');
    const steps=visit(lists[0],n=>attr(n,'data-information-theory-episode')!==undefined);
    assert.deepEqual(steps.map(n=>Number(attr(n,'data-information-theory-episode'))),
      allOrders,language+' incomplete learning sequence at '+slug);
    for(const step of steps){
      const number=Number(attr(step,'data-information-theory-episode'));
      const href=attr(step,'href');
      const expected='/' +(language==='en'?'en/':'')+'posts/'+published.get(number)+'/';
      assert.equal(href,expected,language+' bad learning-map link for '+number);
    }
    assert.equal(steps.filter(n=>attr(n,'aria-current')==='page').length,1,language+' current lecture marker');
    const modules=visit(maps[0],n=>attr(n,'data-information-theory-module')===assignments.get(order));
    assert.equal(modules.length,1,language+' wrong module map membership');
    assert.ok(visit(modules[0],n=>n.tagName==='a'&&attr(n,'href')?.includes('/'+slug+'/')).length>0
      || visit(modules[0],n=>n.tagName==='strong'&&attr(n,'aria-current')==='page').length>0,
      language+' module does not reference current lecture '+slug);
  }
}
console.log('information-theory-map-audit: PASS',JSON.stringify({
  published:allOrders,modules:roadmap.modules.length,units:324,
  coverage:[...published].map(([order,slug])=>({order,module:assignments.get(order),slug}))
}));
