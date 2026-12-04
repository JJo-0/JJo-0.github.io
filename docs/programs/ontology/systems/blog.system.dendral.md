---
id: blog.system.dendral
type: System
label_ko: Heuristic DENDRAL — 분자 구조 추론
label_en: Heuristic DENDRAL — Molecular Structure Inference
year: 1965
curation_status: candidate
publication_status: draft
verification_status: source_checked
source_checked_at: 2026-12-04
year_note_ko: 공동 연구자 회고의 1965년 협업 시작을 사용한다. Heuristic DENDRAL의 대표 기술보고서는 1970년이다.
year_note_en: The year marks the collaboration beginning in 1965, described by a co-investigator. The selected Heuristic DENDRAL technical report was published in 1970.
summary_ko: 화학 지식으로 후보 구조의 탐색을 안내하고 스펙트럼 자료를 설명하는 분자 구조 가설을 생성·검사한 시스템이다. 전문 지식과 일반 탐색의 결합을 보여준다.
summary_en: A system that uses chemical knowledge to guide the generation and testing of molecular-structure hypotheses against spectral data. It illustrates the combination of domain expertise and search.
limitations_ko: 1970년 원문은 일부 분자 계열에서는 전문가 수준이지만 다른 계열에서는 훨씬 약한 성능을 구분한다. 특정 화학 과업의 성과를 범용 과학 지능으로 확대하지 않는다.
limitations_en: The 1970 report distinguishes expert performance on some molecular families from much weaker performance on others. Success on particular chemistry tasks should not be generalized into universal scientific intelligence.
verification_question_ko: 어떤 분자 계열·관측·지식 규칙에서 성능이 나왔으며 그 범위를 벗어나면 무엇이 실패하는가?
verification_question_en: On which molecular families, observations, and knowledge rules was performance demonstrated, and what fails outside that scope?
relations:
  described_by: [blog.source.dendral-generality-1970, blog.source.dendral-origin-retrospective-2000]
  applied_in: [blog.domain.chemistry]
  performs: [blog.task.scientific-inference, blog.task.hypothesis-generation]
  uses_method: [blog.method.knowledge-representation, blog.method.search, blog.method.symbolic-reasoning]
  has_architecture: [blog.architecture.expert-system, blog.architecture.knowledge-based-system]
---
# Heuristic DENDRAL — 분자 구조 추론

화학 지식으로 후보 구조의 탐색을 안내하고 스펙트럼 자료를 설명하는 분자 구조 가설을 생성·검사한 시스템이다. 전문 지식과 일반 탐색의 결합을 보여준다.
