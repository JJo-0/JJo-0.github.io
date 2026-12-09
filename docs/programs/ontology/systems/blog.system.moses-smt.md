---
id: blog.system.moses-smt
type: Framework
label_ko: Moses — 통계적 기계번역 도구
label_en: Moses — Statistical Machine Translation Toolkit
year: 2007
curation_status: candidate
publication_status: draft
verification_status: source_checked
source_checked_at: 2026-12-04
year_note_ko: 2007년 6월 ACL의 도구 공개·소개 논문을 확인했다. 2007년을 모든 구성요소의 발명 연도로 해석하지 않는다.
year_note_en: The checked public toolkit description is the June 2007 ACL paper. The year is not interpreted as the invention date of every component.
summary_ko: 통계적 기계번역의 훈련·튜닝·디코딩을 지원하는 공개 도구 모음이다. 구문구 기반 번역, 언어모델과 다양한 입력 표현을 통합한다.
summary_en: An open toolkit supporting training, tuning, and decoding for statistical machine translation. It combines phrase-based translation, language models, and support for different input representations.
limitations_ko: 도구 자체와 특정 데이터·언어쌍으로 학습한 번역 모델을 구분해야 한다. 2007년 도구 설명은 현행 환경에서의 설치 성공이나 최신 번역 모델 대비 우수성을 보장하지 않는다.
limitations_en: The toolkit must be distinguished from a translation model trained on particular data and language pairs. Its 2007 description does not guarantee a successful current installation or superiority to current translation models.
verification_question_ko: 선택한 언어쌍·학습 데이터·튜닝 설정과 디코딩 비용을 명시하고 작은 번역 예제를 재현할 수 있는가?
verification_question_en: Can a small translation example be reproduced with an explicit language pair, training data, tuning configuration, and decoding cost?
relations:
  related_impact: [blog.impact.accessibility-digital-inclusion]
  described_by: [blog.source.moses-acl-2007]
  applied_in: [blog.domain.language]
  performs: [blog.task.machine-translation]
  uses_method: [blog.method.machine-learning, blog.method.probabilistic-inference, blog.method.search]
---
# Moses — 통계적 기계번역 도구

통계적 기계번역의 훈련·튜닝·디코딩을 지원하는 공개 도구 모음이다. 구문구 기반 번역, 언어모델과 다양한 입력 표현을 통합한다.

## 관련 영향의 읽기 맥락

`related_impact`는 함께 검토할 문헌 주제를 가리킨다. 해당 출처가 이 역사적 프로그램·판본의 효과나 위험을 직접 평가했다는 뜻은 아니다. 적용 분야·시대·시스템 구조가 다른 근거를 구별하여 읽는다.
