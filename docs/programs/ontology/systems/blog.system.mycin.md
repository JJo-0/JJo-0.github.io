---
id: blog.system.mycin
type: System
label_ko: MYCIN — 의료 전문가 시스템
label_en: MYCIN — Medical Expert System
year: unknown
curation_status: candidate
publication_status: draft
verification_status: source_checked
source_checked_at: 2026-12-04
year_note_ko: 1970년대 연구 시스템이며 확인한 원전은 Shortliffe의 1976년 저서다. 최초 구현 연도는 이번 자료 범위에서 단일값으로 확정하지 않았다.
year_note_en: A research system from the 1970s; the checked primary reference is Shortliffe's 1976 book. A single first-implementation year was not established from the reviewed material.
summary_ko: 의료 자문을 위해 규칙 기반 추론, 확신도(certainty factors), 추론 설명을 연구한 전문가 시스템이다. 신경망과 구별되는 역사적 접근이다.
summary_en: An expert system studying rule-based reasoning, certainty factors, and explanations for medical consultation. It represents a historical approach distinct from neural networks.
limitations_ko: 확신도를 곧바로 보정된 확률과 동일시하지 않는다. 역사적 연구 시스템의 결과를 현재 진료의 유효성으로 사용할 수 없으며 원전의 전체 평가 자료는 아직 검토하지 않았다.
limitations_en: Certainty factors should not be equated directly with calibrated probabilities. Results from a historical research system do not validate present-day clinical use; the complete original evaluation has not yet been reviewed.
verification_question_ko: 원전의 규칙·확신도·설명 방식과 평가 조건을 함께 확인하고 연구 실험과 실제 임상 운영을 구분할 수 있는가?
verification_question_en: Can the original rules, certainty factors, explanations, and evaluation conditions be checked together, while distinguishing research experiments from clinical operation?
relations:
  related_impact: [blog.impact.clinical-health]
  described_by: [blog.source.mycin-book-1976]
  applied_in: [blog.domain.healthcare]
  performs: [blog.task.medical-consultation, blog.task.explanation]
  uses_method: [blog.method.certainty-factors, blog.method.symbolic-reasoning]
  has_architecture: [blog.architecture.expert-system, blog.architecture.knowledge-based-system]
---
# MYCIN — 의료 전문가 시스템

의료 자문을 위해 규칙 기반 추론, 확신도(certainty factors), 추론 설명을 연구한 전문가 시스템이다. 신경망과 구별되는 역사적 접근이다.

## 관련 영향의 읽기 맥락

`related_impact`는 함께 검토할 문헌 주제를 가리킨다. 해당 출처가 이 역사적 프로그램·판본의 효과나 위험을 직접 평가했다는 뜻은 아니다. 적용 분야·시대·시스템 구조가 다른 근거를 구별하여 읽는다.
