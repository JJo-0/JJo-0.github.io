// Run against real built HTML (not a sample or a browser mock) in both locales.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'parse5';
import { isPrimaryLearningFigure, isBenchmarkLectureFigure, primaryLectureSlide } from '../src/lib/rehype/lecture-reader-sections.mjs';

const attr=(node,name)=>node?.attrs?.find(a=>a.name===name)?.value;
const has=(node,name)=>attr(node,name)!==undefined;
function walk(node,predicate,result=[]) {
  if(predicate(node)) result.push(node);
  for(const child of node.childNodes??[]) walk(child,predicate,result);
  return result;
}
function closest(node,name) {
  for(let n=node.parentNode;n;n=n.parentNode) if(has(n,name)) return n;
  return null;
}
function htmlFiles(dir) {
  return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?htmlFiles(path.join(dir,e.name)):e.name==='index.html'?[path.join(dir,e.name)]:[]);
}
const lecun=JSON.parse(fs.readFileSync('src/data/lecun-ntu-slides.json','utf8'));
const hinton=Object.fromEntries(['ko','en'].map(lang=>[lang,JSON.parse(fs.readFileSync('src/data/hinton-lectures-2026-screens'+(lang==='en'?'.en':'')+'.json','utf8'))]));
const primaryTags='CommunicationSlide|LectureSlide|SegmentationLectureSlide|BenchmarkLecturePage|StanfordSlide|BenchmarkHleFigure|OriginalLecturePdfPage|OntologyLessonSlide|OntologyRevisedSlide|LearningFigure|SourceFrame|LectureSourceFrame|LectureFrame|LecunSourceFrame|LectureFigures|LectureScreenList';
function sourceCount(source,file,lang) {
  let count=0;
  for(const match of source.matchAll(new RegExp('<('+primaryTags+')\\b([\\s\\S]*?)\\/>','g'))) {
    const attrs=[...match[2].matchAll(/([\w-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|\{\s*(\d+)\s*\})/g)].map(a=>({name:a[1],value:a[2]??a[3]??a[4]}));
    const value=name=>attrs.find(a=>a.name===name)?.value;
    if(match[1]==='LectureFigures') count+=lecun.filter(s=>s.first>=Number(value('from'))&&s.first<Number(value('until'))).length;
    else if(match[1]==='LectureScreenList') count+=(hinton[lang][value('day')]??[]).length;
    else if(primaryLectureSlide({type:'mdxJsxFlowElement',name:match[1],attributes:attrs},file)) count++;
  }
  return count;
}
function sourceFile(slug,en) {
  for(const file of [en&&'site/content/english/en-'+slug+'.mdx', 'site/content/posts/'+slug+'.mdx'].filter(Boolean)) if(fs.existsSync(file)) return file;
  return 'site/content/posts/'+slug+'.mdx';
}
function isPrimary(n,file) {
  if(['lecture-source-frame','lecun-source-frame'].includes(n.tagName)) return has(n,'data-video')&&has(n,'data-time');
  if(n.tagName==='div'&&has(n,'data-stanford-slide')) return true;
  if(/ontology-\d{3}-/.test(file)&&!closest(n,'data-original-lecture-pdf')) {
    if(n.tagName==='div'&&(has(n,'data-revised-ontology-slide')||has(n,'data-ontology-slide-image'))) return true;
    if(n.tagName==='ontology-slide-frame'&&has(n,'data-ontology-slide-frame')) return true;
    if(n.tagName==='p'&&has(n,'data-ontology-slide-link')) return true;
  }
  if(n.tagName!=='figure') return false;
  if(['data-communication-slide','data-lecture-number','data-segmentation-slide','data-benchmark-lecture-page'].some(a=>has(n,a))) return true;
  if(has(n,'data-benchmark-hle-figure')) return isBenchmarkLectureFigure(attr(n,'data-benchmark-hle-figure'));
  if(has(n,'data-original-lecture-pdf')) return (attr(n,'data-original-document')==='slides'&&/information-theory-\d{3}-/.test(file))||(attr(n,'data-original-document')==='stanford-kg-2021'&&/ontology-\d{3}-/.test(file));
  if(has(n,'data-learning-figure')) {
    const img=walk(n,e=>e.tagName==='img')[0], caption=walk(n,e=>e.tagName==='figcaption')[0];
    const source=caption&&walk(caption,e=>e.tagName==='a')[0];
    return isPrimaryLearningFigure({src:attr(img,'src'),source:attr(source,'href'),labelled:has(n,'data-supplementary-figure')},file);
  }
  return false;
}
let pages=0,media=0;
const byFamily={};
for(const dir of ['dist/posts','dist/en/posts']) {
  const en=dir.includes('/en/'),lang=en?'en':'ko';
  for(const filename of htmlFiles(dir)) {
    const slug=path.relative(dir,path.dirname(filename)).split(path.sep).join('/');
    const file=sourceFile(slug,en);
    const doc=parse(fs.readFileSync(filename,'utf8'));
    const article=walk(doc,n=>has(n,'data-reading-content'))[0];
    if(!article) continue;
    const primary=walk(article,n=>isPrimary(n,file));
    const panels=walk(article,n=>has(n,'data-lecture-panel'));
    // Compare the source component inventory independently of DOM panel count.
    // Exclude ordinary posts' fenced examples and non-course illustrations.
    if(fs.existsSync(file)&&/^(?:ai-benchmark-\d|information-theory-\d|ontology-\d|communication-\d|self-improving-ai-\d|graph-neural-networks-\d|rl-robot-learning-ch|segmentation-from-|lecun-ntu-world-models|hinton-lectures-|bengio-berlin-)/.test(slug)) {
      const expected=sourceCount(fs.readFileSync(file,'utf8'),file,en&&file.includes('/english/')?'en':'ko');
      assert.equal(primary.length,expected,filename+': original source media count');
    }
    if(!primary.length&&!panels.length) continue;
    assert(walk(doc,n=>has(n,'data-lecture-reader-controls')).length===1,filename+': one reader control');
    const owners=new Map();
    for(const n of primary) {
      const panel=closest(n,'data-lecture-panel');
      assert(panel&&has(panel.parentNode,'data-lecture-section'),filename+': source media without a lecture panel');
      assert(!closest(panel,'data-lecture-panel'),filename+': nested lecture panels');
      owners.set(panel,(owners.get(panel)??0)+1);
    }
    assert.equal(panels.length,primary.length,filename+': one panel per source medium');
    for(const panel of panels) assert.equal(owners.get(panel),1,filename+': empty or combined panel');
    pages++;media+=primary.length;
    const family=slug.match(/^(?:self-improving-ai|graph-neural-networks|ai-benchmark|information-theory|ontology|communication|rl-robot-learning|segmentation|lecun|hinton|bengio)/)?.[0]??'other';
    byFamily[family]=(byFamily[family]??0)+1;
  }
}
for(const family of ['ai-benchmark','information-theory','ontology','communication','self-improving-ai','graph-neural-networks','rl-robot-learning','segmentation','lecun','hinton','bengio']) assert(byFamily[family]>0,'missing lecture family '+family);
console.log('lecture-reader-coverage: PASS '+JSON.stringify({pages,media,byFamily}));
