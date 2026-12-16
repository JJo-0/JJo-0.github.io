import snapshot from '@/data/programs.generated.json';

export interface ProgrammeNode {
  id: string;
  type: string;
  [key: string]: string;
}
export interface ProgrammeEdge {
  source: string;
  relation: string;
  target: string;
  provenance: string;
}
interface Catalogue {
  schemaVersion: number;
  publishedIds: string[];
  nodes: ProgrammeNode[];
  edges: ProgrammeEdge[];
}

export const catalogue = snapshot as unknown as Catalogue;
const byId = new Map(catalogue.nodes.map((node) => [node.id, node]));
const programmeTypes = new Set(['System', 'Framework', 'Model']);
const manifest = new Set(catalogue.publishedIds);
const outgoing = new Map<string, ProgrammeEdge[]>();
for (const edge of catalogue.edges) {
  const list = outgoing.get(edge.source) ?? [];
  list.push(edge);
  outgoing.set(edge.source, list);
}

export function programmeText(node: ProgrammeNode, field: string, en = false): string {
  return node[`${field}_${en ? 'en' : 'ko'}`] || '';
}

export function related(node: ProgrammeNode, relation: string): ProgrammeNode[] {
  return (outgoing.get(node.id) ?? [])
    .filter((edge) => edge.relation === relation && edge.provenance === 'declared')
    .map((edge) => byId.get(edge.target))
    .filter((target): target is ProgrammeNode => Boolean(target));
}

/** Publication is an explicit editorial decision, independent of source checks. */
export function isPublishedProgramme(node: ProgrammeNode): boolean {
  return programmeTypes.has(node.type) && manifest.has(node.id) &&
    node.curation_status === 'selected' && node.publication_status === 'published' &&
    node.reviewed_by === 'Jiho' && Boolean(node.reviewed_at && node.published_at &&
      node.selection_reason_ko && node.selection_reason_en) && related(node, 'described_by').length > 0;
}

export function getProgrammes(includeDrafts = false): ProgrammeNode[] {
  return catalogue.nodes.filter((node) => programmeTypes.has(node.type) &&
    (isPublishedProgramme(node) || (includeDrafts && node.curation_status !== 'rejected')))
    .sort((a, b) => (Number(a.year) || 9999) - (Number(b.year) || 9999) || a.id.localeCompare(b.id));
}

export function getConcepts(facet: string): ProgrammeNode[] {
  return catalogue.nodes.filter((node) => node.type === 'Concept' && node.facet === facet);
}

/** Selecting ML also finds records linked to a narrower method such as deep learning. */
export function facetIds(node: ProgrammeNode, relation: string): string[] {
  const ids = new Set<string>();
  const visit = (concept: ProgrammeNode) => {
    if (ids.has(concept.id)) return;
    ids.add(concept.id);
    related(concept, 'broader').forEach(visit);
  };
  related(node, relation).forEach(visit);
  return [...ids];
}

/** Only selected roots and their public vocabulary / bibliographic dependencies. */
export function getPublishedProgrammeGraph() {
  const allowed = new Set(getProgrammes().map((node) => node.id));
  const dependencyTypes = new Set(['Concept', 'Publication', 'EvidenceSource', 'Organization', 'ImpactTopic']);
  const visit = (id: string) => {
    for (const edge of outgoing.get(id) ?? []) {
      const target = byId.get(edge.target);
      if (edge.provenance !== 'declared' || !target || allowed.has(target.id)) continue;
      if (!dependencyTypes.has(target.type) && !isPublishedProgramme(target)) continue;
      allowed.add(target.id);
      visit(target.id);
    }
  };
  [...allowed].forEach(visit);
  return {
    schemaVersion: catalogue.schemaVersion,
    nodes: catalogue.nodes.filter((node) => allowed.has(node.id)),
    edges: catalogue.edges.filter((edge) => edge.provenance === 'declared' &&
      allowed.has(edge.source) && allowed.has(edge.target)),
  };
}

export const programmeTypeLabels: Record<string, { ko: string; en: string }> = {
  System: { ko: '시스템', en: 'System' },
  Framework: { ko: '프레임워크', en: 'Framework' },
  Model: { ko: '모델', en: 'Model' },
  Organization: { ko: '기관', en: 'Organization' },
};
