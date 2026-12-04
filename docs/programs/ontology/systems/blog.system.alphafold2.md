---
id: blog.system.alphafold2
type: Model
label_ko: AlphaFold2 — 단백질 구조 예측
label_en: AlphaFold2 — Protein Structure Prediction
year: 2020
curation_status: candidate
publication_status: draft
verification_status: source_checked
source_checked_at: 2026-12-04
year_note_ko: CASP14 참가·평가는 2020년 5–7월이며 대표 논문은 2021년 7월 15일 공개되었다. AlphaFold의 다른 버전과 분리한다.
year_note_en: CASP14 participation and assessment took place in May–July 2020. The principal paper was published on 15 July 2021. Other AlphaFold versions are separate.
summary_ko: 아미노산 서열과 다중서열정렬 등의 정보를 이용해 단백질 3차원 구조를 예측하는 신경망 모델이다. 구조생물학의 특정 예측 과업과 그 검증 사례로 다룬다.
summary_en: A neural model that predicts three-dimensional protein structures using amino-acid sequences, multiple-sequence alignments, and related information. It is treated as a model for a specific structural-biology prediction task.
limitations_ko: 2021년 원논문은 적은 MSA 정보와 이종 사슬 접촉에 크게 의존하는 구조의 약점을 명시한다. 이 결과를 단백질 동역학·기능·약물 효능 전체의 해결로 확대하지 않는다.
limitations_en: The 2021 paper identifies weaknesses with sparse MSA information and structures strongly dependent on heterotypic chain contacts. These results do not establish a solution to all protein dynamics, function, or drug-efficacy questions.
verification_question_ko: 대상 단백질의 입력 정보, 구조 신뢰도, 평가 분포와 실패 조건을 확인하고 정확한 모델 버전을 기록했는가?
verification_question_en: Have the target protein's input information, structural confidence, evaluation distribution, and failure conditions been checked, with the exact model version recorded?
relations:
  related_impact: [blog.impact.scientific-discovery-integrity]
  described_by: [blog.source.alphafold2-nature-2021]
  applied_in: [blog.domain.bioscience]
  performs: [blog.task.protein-structure-prediction]
  uses_method: [blog.method.deep-learning]
  has_architecture: [blog.architecture.neural-network]
---
# AlphaFold2 — 단백질 구조 예측

아미노산 서열과 다중서열정렬 등의 정보를 이용해 단백질 3차원 구조를 예측하는 신경망 모델이다. 구조생물학의 특정 예측 과업과 그 검증 사례로 다룬다.

## 관련 영향의 읽기 맥락

`related_impact`는 함께 검토할 문헌 주제를 가리킨다. 해당 출처가 이 역사적 프로그램·판본의 효과나 위험을 직접 평가했다는 뜻은 아니다. 적용 분야·시대·시스템 구조가 다른 근거를 구별하여 읽는다.
