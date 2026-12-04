import { catalogue, programmeText, related } from '@/lib/programs';
import type { ProgrammeNode } from '@/lib/programs';

/** Literature topics are public reading material, not personal program selections. */
export function getImpactTopics(): ProgrammeNode[] {
  return catalogue.nodes
    .filter((node) => node.type === 'ImpactTopic' && node.status === 'literature_map')
    .sort((a, b) => {
      const areaA = related(a, 'in_impact_area')[0]?.id || '';
      const areaB = related(b, 'in_impact_area')[0]?.id || '';
      return areaA.localeCompare(areaB) || a.id.localeCompare(b.id);
    });
}

export function impactAnchor(node: ProgrammeNode): string {
  return `impact-${node.id.replace(/^blog\.impact\./, '')}`;
}

export function impactHref(node: ProgrammeNode, en = false): string {
  return `${en ? '/en/programs/' : '/programs'}#${impactAnchor(node)}`;
}

export function impactSearchText(node: ProgrammeNode): string {
  const fields = ['label', 'summary', 'benefit', 'risk', 'conditions', 'verification_question'];
  const concepts = ['in_impact_area', 'has_potential_benefit', 'has_risk', 'affects', 'applied_in']
    .flatMap((relation) => related(node, relation));
  return [
    ...fields.flatMap((field) => [programmeText(node, field), programmeText(node, field, true)]),
    ...concepts.flatMap((concept) => [concept.label_ko, concept.label_en]),
  ].join(' ').toLocaleLowerCase();
}

const benefitLabels: Record<string, { ko: string; en: string }> = {
  potential: { ko: '잠재적 활용', en: 'Potential use' },
  reported: { ko: '보고된 활용', en: 'Reported use' },
  experimental: { ko: '실험 근거', en: 'Experimental evidence' },
  mixed: { ko: '여러 수준의 근거', en: 'Mixed evidence' },
  not_claimed: { ko: '혜택을 주장하지 않음', en: 'No benefit claim' },
};

const riskLabels: Record<string, { ko: string; en: string }> = {
  documented: { ko: '보고된 피해·실패', en: 'Documented harm or failure' },
  experimental: { ko: '실험에서 확인', en: 'Experimental evidence' },
  modelled: { ko: '모형·전망', en: 'Modelled or projected' },
  prospective: { ko: '잠재적 위험', en: 'Prospective risk' },
  mixed: { ko: '여러 수준의 근거', en: 'Mixed evidence' },
  policy_concern: { ko: '정책적 우려', en: 'Policy concern' },
};

export function impactEvidenceLabel(node: ProgrammeNode, side: 'benefit' | 'risk', en = false): string {
  const labels = side === 'benefit' ? benefitLabels : riskLabels;
  return labels[node[`${side}_evidence_status`]]?.[en ? 'en' : 'ko'] ||
    (en ? 'See evidence scope' : '근거 범위 참조');
}
