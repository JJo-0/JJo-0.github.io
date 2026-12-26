---
id: blog.system.sextant-nasa-xnav
type: System
label_ko: SEXTANT — NASA X선 펄서 항법
label_en: SEXTANT — NASA X-ray Pulsar Navigation
year: 2017
curation_status: candidate
publication_status: draft
verification_status: source_checked
source_checked_at: 2026-12-04
year_note_ko: 우주 실증은 2017년 11월 9일 시작했으며 NASA 발표는 2018년 1월, 추가 결과 논문은 2018년 5월이다.
year_note_en: The space demonstration began on 9 November 2017. NASA announced the result in January 2018, with an additional-results paper in May 2018.
summary_ko: Station Explorer for X-ray Timing and Navigation Technology는 NICER의 펄서 관측을 이용해 위치·속도·시간을 추정한 항법 실증이다. MIT의 동명 탐사 경로 계획 도구와 별개다.
summary_en: The Station Explorer for X-ray Timing and Navigation Technology demonstrated navigation using NICER's pulsar observations to estimate position, velocity, and time. It is distinct from MIT's traverse planner with the same acronym.
limitations_ko: ISS에서 수행한 항법 실증을 태양계 전체의 운영 검증으로 확대하지 않는다. 항법의 자율성과 학습·계획 능력은 별도이며, 이 항목을 신경망 또는 계획기로 분류할 근거를 확인하지 않았다.
limitations_en: An ISS navigation demonstration does not establish operational validation across the solar system. Autonomous navigation is separate from learning or planning ability; no evidence was checked for classifying this entry as a neural network or planner.
verification_question_ko: 펄서 관측, 시간 모델, 항법 필터가 각각 어떤 오차를 처리하며 실증 궤도와 평가 조건은 무엇인가?
verification_question_en: What errors are handled by the pulsar measurements, clock model, and navigation filter, and what orbit and evaluation conditions were used?
relations:
  described_by: [blog.source.sextant-nasa-demonstration-2018, blog.source.sextant-nasa-results-2018, blog.source.geons-capability-2026]
  applied_in: [blog.domain.aerospace]
  performs: [blog.task.navigation, blog.task.localization, blog.task.state-estimation]
  uses_method: [blog.method.probabilistic-inference, blog.method.state-estimation]
---
# SEXTANT — NASA X선 펄서 항법

Station Explorer for X-ray Timing and Navigation Technology는 NICER의 펄서 관측을 이용해 위치·속도·시간을 추정한 항법 실증이다. MIT의 동명 탐사 경로 계획 도구와 별개다.
