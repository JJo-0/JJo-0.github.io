---
id: blog.system.europa-planning
type: Framework
label_ko: EUROPA — 계획·스케줄링
label_en: EUROPA — Planning and Scheduling
year: unknown
curation_status: candidate
publication_status: draft
verification_status: source_checked
source_checked_at: 2026-12-04
year_note_ko: 확인한 2012년 논문은 EUROPA v2.6을 설명한다. 2012년을 최초 개발·배포 연도로 사용하지 않는다.
year_note_en: The checked 2012 paper describes EUROPA v2.6. Its publication year is not treated as the first development or release year.
summary_ko: 시간, 행동, 자원, 제약을 표현하고 계획을 생성·분석하는 라이브러리와 도구 모음이다. 응용 프로그램에 내장하는 계획·스케줄링 기반 구성요소다.
summary_en: A library and tool set for representing time, actions, resources, and constraints and for generating and analyzing plans. It is a planning and scheduling component embedded in host applications.
limitations_ko: 문제별 도메인 모델과 탐색 설정이 필요하다. 2012년 논문은 휴리스틱·추론·모델링 언어·디버깅 도구 개선을 향후 과제로 적었으며, 현행 버전에도 같은 한계가 남았다고 확인한 것은 아니다.
limitations_en: Domain models and search configuration remain application-specific. The 2012 paper lists improvements to heuristics, inference, modeling languages, and debugging; this is not a verification that every limitation persists in current versions.
verification_question_ko: 선택한 버전을 현재 환경에서 빌드할 수 있으며 시간·자원 제약을 표현한 작은 예제의 해를 검증할 수 있는가?
verification_question_en: Can the chosen version be built in the current environment, and can its solution to a small temporal and resource-constrained example be checked?
relations:
  described_by: [blog.source.europa-platform-2012, blog.source.europa-nasa-repository]
  applied_in: [blog.domain.aerospace, blog.domain.research-infrastructure]
  performs: [blog.task.planning, blog.task.scheduling, blog.task.constraint-validation]
  uses_method: [blog.method.constraint-planning, blog.method.search]
---
# EUROPA — 계획·스케줄링

시간, 행동, 자원, 제약을 표현하고 계획을 생성·분석하는 라이브러리와 도구 모음이다. 응용 프로그램에 내장하는 계획·스케줄링 기반 구성요소다.
