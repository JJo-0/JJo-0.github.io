---
id: blog.system.sextant-mit-traverse
type: System
label_ko: SEXTANT — MIT 탐사 경로 계획
label_en: SEXTANT — MIT Traverse Planning
year: 2010
curation_status: candidate
publication_status: draft
verification_status: source_checked
source_checked_at: 2026-12-04
year_note_ko: 2010년 MIT 학위논문과 2011년 7월 평가 논문을 확인했다. 2010년은 확인된 연구 공개 시점이며 최초 구현일은 별도 확인이 필요하다.
year_note_en: Checked a 2010 MIT thesis and a July 2011 evaluation paper. The year marks a documented research disclosure, not a separately established first implementation date.
summary_ko: Surface Exploration Traverse Analysis and Navigation Tool은 우주인·로버가 행성 표면의 지정 지점을 이동할 경로를 계산하는 MATLAB 도구다. 거리·시간·에너지 비용과 열·전력 조건을 분석한다.
summary_en: The Surface Exploration Traverse Analysis and Navigation Tool is a MATLAB tool for planning travel between specified locations on planetary surfaces. It evaluates distance, time, energy, thermal, and power considerations for astronauts and rovers.
limitations_ko: 2011년 소규모 야외 평가에서 실제 시간과 에너지 소비가 예측보다 컸다. 지구 유사 환경의 시험과 미래 달·행성 임무를 구분해야 하며, 사용자 의도의 SEXTANT가 이 도구인지는 아직 확정하지 않았다.
limitations_en: In the small 2011 field study, actual traverse time and energy expenditure exceeded predictions. Earth analogue tests must be distinguished from future planetary missions. The user's intended SEXTANT has not yet been confirmed.
verification_question_ko: 사용자가 의도한 SEXTANT가 이 도구인가? 지형·인체·열 모델의 가정과 실제 시간·에너지 오차를 함께 설명할 수 있는가?
verification_question_en: Is this the SEXTANT the user intended? Can its terrain, human, and thermal assumptions be explained together with observed time and energy errors?
relations:
  described_by: [blog.source.sextant-mit-thesis-2010, blog.source.sextant-mit-evaluation-2011]
  applied_in: [blog.domain.aerospace, blog.domain.robotics]
  performs: [blog.task.path-planning, blog.task.mission-planning, blog.task.cost-estimation]
  uses_method: [blog.method.optimization, blog.method.search]
  has_role: [blog.role.decision-support]
---
# SEXTANT — MIT 탐사 경로 계획

Surface Exploration Traverse Analysis and Navigation Tool은 우주인·로버가 행성 표면의 지정 지점을 이동할 경로를 계산하는 MATLAB 도구다. 거리·시간·에너지 비용과 열·전력 조건을 분석한다.
