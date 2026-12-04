---
id: blog.system.shakey
type: System
label_ko: Shakey — 지각·계획·행동 로봇
label_en: Shakey — Perception, Planning, and Action
year: 1966
curation_status: candidate
publication_status: draft
verification_status: source_checked
source_checked_at: 2026-12-04
year_note_ko: SRI가 기록한 연구 기간은 1966–1972년이다. 확인한 종합 기술보고서는 1984년이다.
year_note_en: SRI records a research period of 1966–1972. The checked consolidated technical report was published in 1984.
summary_ko: 센서로 실내 환경을 인식하고 이동 경로와 물체 재배치 행동을 계획한 이동 로봇 시스템이다. STRIPS 같은 계획 구성요소와 별도 노드로 연결한다.
summary_en: A mobile robot system that perceived an indoor environment and planned routes and object-rearrangement actions. Planning components such as STRIPS are represented as separate linked records.
limitations_ko: 제한된 환경 지각·모델과 단순 물체를 대상으로 한 연구였다. 특정 실내 과업 실증을 일반적인 실세계 로봇 능력으로 확대하지 않는다.
limitations_en: The research used limited perception and environment models with simple objects. Demonstrations of particular indoor tasks do not establish unrestricted real-world robotic competence.
verification_question_ko: 센싱·세계 모델·계획·실행의 각 부분이 어떤 가정으로 연결되었으며 실행 실패를 어떻게 처리했는가?
verification_question_en: What assumptions connected sensing, the world model, planning, and execution, and how were execution failures handled?
relations:
  related_impact: [blog.impact.operational-agent-reliability]
  has_component: [blog.system.strips-1971]
  described_by: [blog.source.shakey-report-1984]
  applied_in: [blog.domain.robotics]
  performs: [blog.task.perception, blog.task.navigation, blog.task.task-planning, blog.task.object-manipulation]
  uses_method: [blog.method.classical-planning, blog.method.search, blog.method.symbolic-reasoning]
  has_architecture: [blog.architecture.hybrid-system, blog.architecture.robotic-system]
  has_role: [blog.role.agent]
---
# Shakey — 지각·계획·행동 로봇

센서로 실내 환경을 인식하고 이동 경로와 물체 재배치 행동을 계획한 이동 로봇 시스템이다. STRIPS 같은 계획 구성요소와 별도 노드로 연결한다.

## 관련 영향의 읽기 맥락

`related_impact`는 함께 검토할 문헌 주제를 가리킨다. 해당 출처가 이 역사적 프로그램·판본의 효과나 위험을 직접 평가했다는 뜻은 아니다. 적용 분야·시대·시스템 구조가 다른 근거를 구별하여 읽는다.
