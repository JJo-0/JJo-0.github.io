---
id: blog.system.strips-1971
type: System
label_ko: STRIPS — 1971년 계획 프로그램
label_en: STRIPS — The 1971 Planning Program
year: 1971
curation_status: candidate
publication_status: draft
verification_status: source_checked
source_checked_at: 2026-12-04
year_note_ko: 1971년 IJCAI 발표와 Artificial Intelligence 논문에서 설명한 원래 계획 프로그램을 가리킨다. 이후 STRIPS식 표현 일반과 구분한다.
year_note_en: This entry concerns the original planner described in the 1971 IJCAI presentation and Artificial Intelligence paper, separately from the broader later use of STRIPS-style representations.
summary_ko: 초기 세계 모델을 목표를 만족하는 모델로 바꾸는 연산자 순서를 찾는 계획 프로그램이다. 논리 질의와 세계 모델 공간의 탐색을 분리하고 수단목표 분석을 사용했다.
summary_en: A planner that searches for an operator sequence transforming an initial world model into one satisfying a goal. It separates logical queries from search through world models and uses means–ends analysis.
limitations_ko: 정의된 세계 모델과 행동 연산자를 입력으로 전제한다. 계획 단계의 연산자 적용과 실제 로봇의 행동 실행은 같은 작업이 아니며 원문도 둘을 구분한다.
limitations_en: It presupposes specified world models and action operators. Applying an operator during planning is different from executing a robot action, a distinction made explicitly in the original paper.
verification_question_ko: 상태·전제조건·효과·목표를 명시한 작은 예제로 계획을 재구성하고 실제 행동과의 차이를 설명할 수 있는가?
verification_question_en: Can a plan be reconstructed from a small example with explicit states, preconditions, effects, and goals, while distinguishing it from physical execution?
relations:
  described_by: [blog.source.strips-paper-1971]
  applied_in: [blog.domain.robotics, blog.domain.research-infrastructure]
  performs: [blog.task.task-planning, blog.task.goal-directed-search]
  uses_method: [blog.method.classical-planning, blog.method.search, blog.method.symbolic-reasoning]
  has_role: [blog.role.planner]
---
# STRIPS — 1971년 계획 프로그램

초기 세계 모델을 목표를 만족하는 모델로 바꾸는 연산자 순서를 찾는 계획 프로그램이다. 논리 질의와 세계 모델 공간의 탐색을 분리하고 수단목표 분석을 사용했다.
