---
id: blog.system.dart-logistics
type: System
label_ko: DART — 동적 분석·재계획 도구
label_en: DART — Dynamic Analysis and Replanning Tool
year: 1990
curation_status: candidate
publication_status: draft
verification_status: source_checked
source_checked_at: 2026-12-04
year_note_ko: 1996년 논문은 1990년 11월 시연 직후 현장 배치를 명시한다. 흔히 언급되는 1991년 걸프전 사용과 최초 배치 시점을 구분한다.
year_note_en: The 1996 paper records fielding immediately after a November 1990 demonstration. This is distinguished from its commonly cited use during the 1991 Gulf War.
summary_ko: 운송·배치 계획의 대안을 만들고 수정·분석하도록 사람 계획자를 지원한 대화형 시스템이다. 제약 기반 탐색, 데이터베이스, 시뮬레이션과 시각화를 통합했다.
summary_en: An interactive system that supported human planners in modifying and analyzing transportation and deployment alternatives. It integrated constraint-directed search, a database, simulation, and visualization.
limitations_ko: 운송·배치 계획 지원의 성과를 자율적인 전략 결정 전체의 성과로 확대하지 않는다. 비용 절감에 관한 유명한 일화의 정확한 금액과 인과관계는 이번 원전 확인으로 입증하지 않았다.
limitations_en: Transportation and deployment decision support should not be generalized into autonomous strategic decision-making. This source check did not establish the amounts or causal attribution behind frequently repeated cost-saving anecdotes.
verification_question_ko: 사람이 결정한 부분과 시스템이 자동화한 부분을 구분할 수 있으며, 비교 기준과 원전의 운영 범위를 명확히 제시할 수 있는가?
verification_question_en: Can human decisions be separated from the automated functions, with explicit comparison baselines and the operational scope documented by the original source?
relations:
  described_by: [blog.source.dart-arpi-1996]
  applied_in: [blog.domain.logistics, blog.domain.defense]
  performs: [blog.task.planning, blog.task.replanning, blog.task.feasibility-analysis]
  uses_method: [blog.method.constraint-planning, blog.method.search]
  has_architecture: [blog.architecture.hybrid-system]
  has_role: [blog.role.decision-support]
---
# DART — 동적 분석·재계획 도구

운송·배치 계획의 대안을 만들고 수정·분석하도록 사람 계획자를 지원한 대화형 시스템이다. 제약 기반 탐색, 데이터베이스, 시뮬레이션과 시각화를 통합했다.
