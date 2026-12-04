import type { APIRoute } from 'astro';
import { catalogue } from '@/lib/programs';

/** Public literature topics have no candidate programmes or personal assessment records. */
export const GET: APIRoute = () => {
  const allowed = new Set(catalogue.nodes
    .filter((node) => node.type === 'ImpactTopic' && node.status === 'literature_map')
    .map((node) => node.id));
  const vocabulary = new Set(['Concept', 'Publication', 'EvidenceSource']);
  const byId = new Map(catalogue.nodes.map((node) => [node.id, node]));
  const visit = (id: string) => {
    for (const edge of catalogue.edges) {
      if (edge.source !== id || edge.provenance !== 'declared' || allowed.has(edge.target)) continue;
      const target = byId.get(edge.target);
      if (!target || !vocabulary.has(target.type)) continue;
      allowed.add(target.id);
      visit(target.id);
    }
  };
  [...allowed].forEach(visit);
  return new Response(JSON.stringify({
    schemaVersion: catalogue.schemaVersion,
    scope: 'literature-impact-topics',
    nodes: catalogue.nodes.filter((node) => allowed.has(node.id)),
    edges: catalogue.edges.filter((edge) => edge.provenance === 'declared' &&
      allowed.has(edge.source) && allowed.has(edge.target)),
  }), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
