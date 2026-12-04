---
id: blog.system.graphcast
type: Model
label_ko: GraphCast — 중기 전 지구 기상 예보
label_en: GraphCast — Medium-Range Global Weather Forecasting
year: 2022
curation_status: candidate
publication_status: draft
verification_status: source_checked
source_checked_at: 2026-12-04
year_note_ko: 사전공개 논문은 2022년 12월 24일 제출되었고 Science 논문은 2023년이다. 최초 운영 배포일을 의미하지 않는다.
year_note_en: The preprint was submitted on 24 December 2022 and the Science article appeared in 2023. This is not a first operational-deployment date.
summary_ko: 재분석 기상 자료로 학습한 그래프 신경망 기반 모델이며 전 지구의 중기 날씨를 예측한다. 10일 예보와 수십 년의 기후 전망은 서로 다른 과업으로 분류한다.
summary_en: A graph-neural-network model trained on weather reanalysis data for medium-range global forecasting. Ten-day weather forecasting and multi-decade climate projection are treated as different tasks.
limitations_ko: 원전의 특정 예보 과업과 비교 실험 결과를 모든 지역·변수·극한 현상 또는 장기 기후 전망의 성능으로 확대하지 않는다. 공개 코드의 현재 설치·실행은 확인하지 않았다.
limitations_en: Results on the source's forecast tasks and comparisons should not be generalized to every region, variable, extreme event, or long-term climate projection. Current installation and execution of the public code have not been checked.
verification_question_ko: 예보 기간·변수·기준 모델·평가 기간·입력 자료를 명시하고 동일 조건으로 예보 성능과 계산 비용을 비교할 수 있는가?
verification_question_en: Can forecast horizon, variables, baseline, evaluation period, and input data be specified to compare skill and computational cost under matching conditions?
relations:
  related_impact: [blog.impact.weather-disaster-resilience]
  described_by: [blog.source.graphcast-preprint-2022, blog.source.graphcast-official-description-2023]
  applied_in: [blog.domain.weather]
  performs: [blog.task.weather-forecasting]
  uses_method: [blog.method.deep-learning]
  has_architecture: [blog.architecture.graph-neural-network, blog.architecture.neural-network]
---
# GraphCast — 중기 전 지구 기상 예보

재분석 기상 자료로 학습한 그래프 신경망 기반 모델이며 전 지구의 중기 날씨를 예측한다. 10일 예보와 수십 년의 기후 전망은 서로 다른 과업으로 분류한다.

## 관련 영향의 읽기 맥락

`related_impact`는 함께 검토할 문헌 주제를 가리킨다. 해당 출처가 이 역사적 프로그램·판본의 효과나 위험을 직접 평가했다는 뜻은 아니다. 적용 분야·시대·시스템 구조가 다른 근거를 구별하여 읽는다.
