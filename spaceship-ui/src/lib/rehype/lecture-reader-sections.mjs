// Group source-backed primary slides and recording scenes without deleting or
// rearranging authored nodes. Composite lists emit their own per-scene panels.
const dedicatedSlides = new Set(['CommunicationSlide', 'LectureSlide', 'SegmentationLectureSlide', 'BenchmarkLecturePage']);
const headingDepth = node => node?.type === 'element' && /^h[1-6]$/.test(node.tagName) ? Number(node.tagName[1]) : 0;
const whitespace = node => node?.type === 'text' && !node.value.trim();
const attribute = (node, name) => node.attributes?.find(item => item.name === name)?.value;
const normalized = value => String(value ?? '').replaceAll('\\', '/');
const familyPath = /(?:^|\/)(?:en-)?(?:self-improving-ai-|graph-neural-networks-)[^/]+\.mdx?$/;
const informationTheoryPath = /(?:^|\/)(?:en-)?information-theory-\d{3}-[^/]+\.mdx$/;
const benchmarkPath = /(?:^|\/)(?:en-)?ai-benchmark-\d{2}-[^/]+\.mdx$/;
const lecunPath = /(?:^|\/)(?:en-)?lecun-ntu-world-models\.mdx$/;
const hintonPath = /(?:^|\/)(?:en-)?hinton-lectures-2026-paul-christiano\.mdx$/;
const numericAttribute = value => {
  const raw = typeof value === 'string' ? value : value?.type === 'mdxJsxAttributeValueExpression' ? value.value : null;
  return typeof raw === 'string' && /^\d+$/.test(raw) ? Number(raw) : NaN;
};
const lectureNumber = node => numericAttribute(attribute(node,'lecture') ?? '2');
const ontologyPath = /(?:^|\/)(?:en-)?ontology-\d{3}-[^/]+\.mdx$/;
export function isBenchmarkLectureFigure(id) {
  // Only the course slides, not the HLE paper crops in the same component.
  return typeof id === 'string' && /^(?:z13|cme7)-p\d+$/.test(id);
}
const isOriginalLecturePdf = (node, filePath) => {
  if (node?.type !== 'mdxJsxFlowElement' || node.name !== 'OriginalLecturePdfPage') return false;
  const source = normalized(filePath);
  const page = numericAttribute(attribute(node, 'page'));
  const kind = attribute(node, 'kind');
  if (!Number.isInteger(page) || page < 1) return false;
  if (ontologyPath.test(source)) return kind === 'stanford-kg-2021' && page <= 66;
  // The source component validates its own supported lecture/page numbers.
  // Do not duplicate a maximum that would silently exclude future lectures.
  return informationTheoryPath.test(source) && kind === 'slides'
    && Number.isInteger(lectureNumber(node)) && lectureNumber(node) >= 2;
};

export function isPrimaryLearningFigure({src, source, labelled}, filePath = '') {
  const path = normalized(filePath);
  if (typeof src !== 'string' || typeof source !== 'string' || !familyPath.test(path)) return false;
  if (/(?:^|\/)(?:en-)?self-improving-ai-/.test(path)) {
    const ntu = /^\/assets\/posts\/self-improving-ai-[^/]+\/ntu-[^/]+\.(?:png|webp|jpe?g)$/i.test(src);
    if (!ntu) return false;
    // Authored stills from the same recorded NTU course are source media,
    // even if a visible "Lecture recording" label was supplied.
    if (/\/ntu-(?:video|recording)-[^/]+\.(?:png|webp|jpe?g)$/i.test(src)
      && /^https:\/\/www\.youtube\.com\/watch\?v=[A-Za-z0-9_-]{11}&t=\d+s$/i.test(source)) return true;
    return !labelled && /^https:\/\/speech\.ee\.ntu\.edu\.tw\/~hylee\/ml\/ml2026-course-data\/[^?#]+\.pdf#page=\d+$/i.test(source);
  }
  return !labelled && /^\/assets\/posts\/graph-neural-networks-[^/]+\/cs224w-[^/]+\.(?:png|webp|jpe?g)$/i.test(src)
    && /^https:\/\/web\.stanford\.edu\/class\/cs224w\/slides\/[^?#]+\.pdf#page=\d+$/i.test(source);
}

export function primaryLectureSlide(node, filePath = '') {
  if (node?.type !== 'mdxJsxFlowElement') return false;
  const path = normalized(filePath);
  if (dedicatedSlides.has(node.name)) return true;
  if (node.name === 'StanfordSlide') return benchmarkPath.test(path) && typeof attribute(node,'deck') === 'string' && numericAttribute(attribute(node,'page')) >= 1;
  if (node.name === 'BenchmarkHleFigure') return benchmarkPath.test(path) && isBenchmarkLectureFigure(attribute(node,'figure'));
  if (isOriginalLecturePdf(node, path)) return true;
  if (node.name === 'OntologyLessonSlide') return ontologyPath.test(path) && numericAttribute(attribute(node, 'episode')) > 0;
  if (node.name === 'OntologyRevisedSlide') {
    return ontologyPath.test(path) && typeof attribute(node, 'deck') === 'string'
      && numericAttribute(attribute(node, 'page')) > 0;
  }
  if (['SourceFrame','LectureSourceFrame'].includes(node.name)) {
    const video = attribute(node,'video');
    return typeof video === 'string' && /^[A-Za-z0-9_-]{11}$/.test(video) && numericAttribute(attribute(node,'time')) >= 0;
  }
  if (['LectureFrame','LecunSourceFrame'].includes(node.name)) return lecunPath.test(path) && numericAttribute(attribute(node,'time')) >= 0;
  return node.name === 'LearningFigure' && isPrimaryLearningFigure({
    src: attribute(node,'src'), source: attribute(node,'source'),
    labelled: node.attributes?.some(item => item.name === 'label'),
  }, path);
}

function compositeBoundary(node, filePath) {
  return node?.type === 'mdxJsxFlowElement' &&
    (node.name === 'LectureFigures' && lecunPath.test(normalized(filePath)) ||
     node.name === 'LectureScreenList' && hintonPath.test(normalized(filePath)));
}
function candidateAt(nodes, index, filePath) {
  const depth = headingDepth(nodes[index]);
  if (depth < 2 || depth > 4) return null;
  let figure = index + 1;
  while (whitespace(nodes[figure])) figure++;
  return primaryLectureSlide(nodes[figure], filePath) ? { depth, figure } : null;
}

export function groupLectureSections(nodes, filePath = '') {
  const result = [];
  for (let i = 0; i < nodes.length;) {
    const candidate = candidateAt(nodes, i, filePath)
      ?? (primaryLectureSlide(nodes[i], filePath) ? { depth: 6, figure: i } : null);
    if (!candidate) { result.push(nodes[i++]); continue; }
    let end = candidate.figure + 1;
    for (; end < nodes.length; end++) {
      const depth = headingDepth(nodes[end]);
      if ((depth && depth <= candidate.depth) || candidateAt(nodes, end, filePath)
        || primaryLectureSlide(nodes[end], filePath) || compositeBoundary(nodes[end], filePath)
        || nodes[end].type === 'mdxjsEsm') break;
    }
    const body = nodes.slice(candidate.figure + 1, end);
    // Register even a caption-only slide. Native sticky cannot travel when
    // its section has no following explanation; no content is hidden.
    result.push({
      type: 'element', tagName: 'div', properties: { 'data-lecture-section': '' },
      children: [{
        type: 'element', tagName: 'div', properties: { 'data-lecture-panel': '' },
        children: nodes.slice(i, candidate.figure + 1),
      }, ...body],
    });
    i = end;
  }
  return result;
}

export function hasLectureCandidate(body, slug) {
  if (typeof body !== 'string') return false;
  const key = String(slug ?? '').replace(/^en-/, '');
  return /<(?:CommunicationSlide|LectureSlide|SegmentationLectureSlide|BenchmarkLecturePage|SourceFrame|LectureSourceFrame)\b/.test(body)
    || /^ai-benchmark-\d{2}-/.test(key) && /<(?:StanfordSlide|BenchmarkHleFigure)\b/.test(body)
    || key === 'lecun-ntu-world-models' && /<(?:LectureFigures|LectureFrame|LecunSourceFrame)\b/.test(body)
    || key === 'hinton-lectures-2026-paul-christiano' && /<LectureScreenList\b/.test(body)
    || /^information-theory-\d{3}-/.test(key) && /<OriginalLecturePdfPage\b[^>]*\bkind=["']slides["']/.test(body)
    || /^ontology-\d{3}-/.test(key) && /<(?:OntologyLessonSlide\b|OntologyRevisedSlide\b|OriginalLecturePdfPage\b[^>]*\bkind=["']stanford-kg-2021["'])/.test(body)
    || /^(?:self-improving-ai-|graph-neural-networks-)/.test(key) && /<LearningFigure\b/.test(body);
}

export default function lectureReaderSections() {
  return (tree, file) => {
    const filePath = String(file.path ?? file.history?.[0] ?? '');
    if (!/\.mdx$/i.test(filePath)) return;
    tree.children = groupLectureSections(tree.children ?? [], filePath);
  };
}
