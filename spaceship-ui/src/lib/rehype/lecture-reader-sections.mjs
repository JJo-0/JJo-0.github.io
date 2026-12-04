// Group source-backed primary static slides and timestamped lecture recordings, retaining every original node.
const dedicatedSlides = new Set(['CommunicationSlide', 'LectureSlide', 'SegmentationLectureSlide', 'BenchmarkLecturePage']);
const headingDepth = node => node?.type === 'element' && /^h[1-6]$/.test(node.tagName) ? Number(node.tagName[1]) : 0;
const whitespace = node => node?.type === 'text' && !node.value.trim();
const attribute = (node, name) => node.attributes?.find(item => item.name === name)?.value;
const familyPath = /(?:^|\/)(?:en-)?(?:self-improving-ai-|graph-neural-networks-)[^/]+\.mdx?$/;

export function primaryLectureSlide(node, filePath = '') {
  if (node?.type !== 'mdxJsxFlowElement') return false;
  if (dedicatedSlides.has(node.name)) return true;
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
    const candidate = candidateAt(nodes, i, filePath);
    if (!candidate) { result.push(nodes[i++]); continue; }
    let end = candidate.figure + 1;
    for (; end < nodes.length; end++) {
      const depth = headingDepth(nodes[end]);
      if ((depth && depth <= candidate.depth) || candidateAt(nodes, end, filePath) || nodes[end].type === 'mdxjsEsm') break;
    }
    const body = nodes.slice(candidate.figure + 1, end);
    if (!body.some(node => !whitespace(node))) {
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
    /<(?:CommunicationSlide|LectureSlide|SegmentationLectureSlide|BenchmarkLecturePage|SourceFrame|LectureSourceFrame)\b/.test(body) ||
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
