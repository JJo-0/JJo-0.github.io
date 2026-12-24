import openDecks from '../../data/open-lecture-slides.json' with { type: 'json' };

// Group source-backed primary static slides and timestamped lecture recordings, retaining every original node.
const dedicatedSlides = new Set(['CommunicationSlide', 'LectureSlide', 'SegmentationLectureSlide', 'BenchmarkLecturePage']);
const headingDepth = node => node?.type === 'element' && /^h[1-6]$/.test(node.tagName) ? Number(node.tagName[1]) : 0;
const whitespace = node => node?.type === 'text' && !node.value.trim();
const attribute = (node, name) => node.attributes?.find(item => item.name === name)?.value;
const familyPath = /(?:^|\/)(?:en-)?(?:self-improving-ai-|graph-neural-networks-)[^/]+\.mdx?$/;
const informationTheoryPath = /(?:^|\/)(?:en-)?information-theory-\d{3}-[^/]+\.mdx$/;
const numericAttribute = value => {
  const raw = typeof value === 'string' ? value : value?.type === 'mdxJsxAttributeValueExpression' ? value.value : null;
  return typeof raw === 'string' && /^\d+$/.test(raw) ? Number(raw) : NaN;
};
const ontologyPath = /(?:^|\/)(?:en-)?ontology-\d{3}-[^/]+\.mdx$/;
const isOriginalLecturePdf = (node, filePath) => {
  if (node?.type !== 'mdxJsxFlowElement' || node.name !== 'OriginalLecturePdfPage') return false;
  const source = filePath.replaceAll('\\', '/');
  const page = numericAttribute(attribute(node, 'page'));
  const kind = attribute(node, 'kind');
  if (!Number.isInteger(page) || page < 1) return false;
  if (ontologyPath.test(source)) return kind === 'stanford-kg-2021' && page <= 66;
  const lecture = numericAttribute(attribute(node, 'lecture'));
  return informationTheoryPath.test(source) && kind === 'slides'
    && Number.isInteger(lecture) && lecture >= 2;
};

// Locally rendered lecture pages may be adjacent, with a single heading for the group.
const localLecture = /^(?:communication-\d{3}|information-theory-\d{3}|graph-neural-networks-\d{2})-/;
function isLecturePage(node, filePath) {
  if (node?.type !== 'mdxJsxFlowElement' || node.name !== 'figure') return false;
  const slug = filePath.replaceAll('\\', '/').split('/').pop().replace(/^(?:en-)|\.mdx$/g, '');
  if (!localLecture.test(slug)) return false;
  const image = node.children?.find(child => child.name === 'img');
  const src = attribute(image ?? {}, 'src');
  const base = '/assets/posts/' + slug + '/';
  return typeof src === 'string' && src.startsWith(base) && /^\d+\.webp$/.test(src.slice(base.length))
    && node.children.some(child => child.name === 'figcaption');
}
// Registered open-licence slides and figures are pinned like the original PDFs.
// Text excerpts are read in place: shrunk to panel height they would be illegible,
// so they stay in the normal flow and only close the preceding slide's section.
const openLectureNode = (node, filePath) => node?.type === 'mdxJsxFlowElement' && node.name === 'OpenLectureSlide'
  && informationTheoryPath.test(filePath.replaceAll('\\', '/'));
function isOpenLectureSlide(node, filePath) {
  if (!openLectureNode(node, filePath)) return false;
  const deck = openDecks[attribute(node, 'deck')];
  // Whole slides are written page={2}, figures and excerpts page="5.3".
  const page = attribute(node, 'page');
  const key = typeof page === 'string' ? page : String(numericAttribute(page));
  return Boolean(deck?.pages[key]) && ['slide', 'figure'].includes(deck.kind);
}
const independentPage = (node, path) => isOriginalLecturePdf(node, path) || isLecturePage(node, path) || isOpenLectureSlide(node, path);

export function primaryLectureSlide(node, filePath = '') {
  if (node?.type !== 'mdxJsxFlowElement') return false;
  if (dedicatedSlides.has(node.name)) return true;
  if (independentPage(node, filePath)) return true;
  if (node.name === 'OntologyLessonSlide') {
    return ontologyPath.test(filePath.replaceAll('\\', '/')) && numericAttribute(attribute(node, 'episode')) > 0;
  }
  if (node.name === 'OntologyRevisedSlide') {
    return ontologyPath.test(filePath.replaceAll('\\', '/')) && typeof attribute(node, 'deck') === 'string'
      && numericAttribute(attribute(node, 'page')) > 0;
  }
  if (['SourceFrame', 'LectureSourceFrame'].includes(node.name)) {
    const video = attribute(node, 'video');
    return typeof video === 'string' && /^[A-Za-z0-9_-]{11}$/.test(video) && attribute(node, 'time') != null;
  }
  if (node.name !== 'LearningFigure' || !familyPath.test(filePath.replaceAll('\\', '/'))) return false;
  if (node.attributes?.some(item => item.name === 'label')) return false;
  const src = attribute(node, 'src');
  const source = attribute(node, 'source');
  if (typeof src !== 'string' || typeof source !== 'string') return false;
  if (/(?:^|\/)(?:en-)?self-improving-ai-/.test(filePath.replaceAll('\\', '/'))) {
    return /^\/assets\/posts\/self-improving-ai-[^/]+\/ntu-[^/]+\.(?:png|webp|jpe?g)$/i.test(src)
      && /^https:\/\/speech\.ee\.ntu\.edu\.tw\/~hylee\/ml\/ml2026-course-data\/[^?#]+\.pdf#page=\d+$/i.test(source);
  }
  return /^\/assets\/posts\/graph-neural-networks-[^/]+\/cs224w-[^/]+\.(?:png|webp|jpe?g)$/i.test(src)
    && /^https:\/\/web\.stanford\.edu\/class\/cs224w\/slides\/[^?#]+\.pdf#page=\d+$/i.test(source);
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
    const headed = candidateAt(nodes, i, filePath);
    // The university's PDF page itself is a first-class primary slide. Some
    // lecture chapters contain several PDF pages beneath a single heading;
    // wrap each page with just its following explanation without reordering.
    const candidate = headed ?? (independentPage(nodes[i], filePath) ? { depth: 4, figure: i } : null);
    if (!candidate) { result.push(nodes[i++]); continue; }
    const page = nodes[candidate.figure];
    if (isLecturePage(page, filePath) && !attribute(page, 'id')) {
      const caption = page.children.find(child => child.name === 'figcaption');
      const label = caption.children?.find(child => child.name === 'a')?.children?.[0]?.value;
      const number = label?.match(/(?:슬라이드|Slide) (\d+-\d+)$/)?.[1];
      if (number) page.attributes.push({ type: 'mdxJsxAttribute', name: 'id', value: 'source-slide-' + number });
    }
    let end = candidate.figure + 1;
    for (; end < nodes.length; end++) {
      const depth = headingDepth(nodes[end]);
      if ((depth && depth <= candidate.depth) || candidateAt(nodes, end, filePath)
        || independentPage(nodes[end], filePath) || openLectureNode(nodes[end], filePath) || nodes[end].type === 'mdxjsEsm') break;
    }
    const body = nodes.slice(candidate.figure + 1, end);
    if (!body.some(node => !whitespace(node)) && !independentPage(nodes[candidate.figure], filePath)) {
      result.push(...nodes.slice(i, end));
    } else {
      result.push({
        type: 'element', tagName: 'div', properties: { 'data-lecture-section': '' },
        children: [{
          type: 'element', tagName: 'div', properties: { 'data-lecture-panel': '' },
          children: nodes.slice(i, candidate.figure + 1),
        }, ...body],
      });
    }
    i = end;
  }
  return result;
}

export function hasLectureCandidate(body, slug) {
  return typeof body === 'string' && (
    localLecture.test(slug) && body.includes('<figure><img src="/assets/posts/' + slug + '/') && body.includes('<figcaption>') ||
    /<(?:CommunicationSlide|LectureSlide|SegmentationLectureSlide|BenchmarkLecturePage|SourceFrame|LectureSourceFrame)\b/.test(body) ||
    /^information-theory-\d{3}-/.test(slug) && (/<OriginalLecturePdfPage\b[^>]*\bkind="slides"/.test(body)
      || [...body.matchAll(/<OpenLectureSlide\b[^>]*?\bdeck="([^"]+)"/g)].some(([, deck]) => ['slide', 'figure'].includes(openDecks[deck]?.kind))) ||
    /^ontology-\d{3}-/.test(slug) && /<(?:OntologyLessonSlide\b|OntologyRevisedSlide\b|OriginalLecturePdfPage\b[^>]*\bkind="stanford-kg-2021")/.test(body) ||
    /^(?:self-improving-ai-|graph-neural-networks-)/.test(slug) && /<LearningFigure\b/.test(body)
  );
}

export default function lectureReaderSections() {
  return (tree, file) => {
    const filePath = String(file.path ?? file.history?.[0] ?? '');
    if (!/\.mdx$/i.test(filePath)) return;
    tree.children = groupLectureSections(tree.children ?? [], filePath);
  };
}
