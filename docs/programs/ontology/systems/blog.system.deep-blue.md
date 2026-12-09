---
id: blog.system.deep-blue
type: System
label_ko: Deep Blue — 체스 탐색 시스템
label_en: Deep Blue — Chess Search System
year: 1997
curation_status: candidate
publication_status: draft
verification_status: source_checked
source_checked_at: 2026-12-04
year_note_ko: 1997년 Kasparov와의 6경기 대국 결과를 사건으로 기록한다. 대표 시스템 논문은 2002년에 출판되었다.
year_note_en: The milestone is the six-game match against Kasparov in 1997. The selected system paper was published in 2002.
summary_ko: 탐색 확장, 평가함수, 기보 데이터와 여러 수준의 병렬 하드웨어를 결합한 체스 시스템이다. 이름의 Deep을 심층학습으로 해석하지 않는다.
summary_en: A chess system combining search extensions, an evaluation function, game data, and multiple levels of parallel hardware. The word Deep in its name does not mean deep learning.
limitations_ko: 보고된 성과는 체스 대국이라는 정해진 규칙의 과업에 관한 것이다. 다른 과업으로의 일반화나 현재 공개 코드로의 재현 가능성을 입증하지 않는다.
limitations_en: The reported achievement concerns chess under specified rules. It does not establish transfer to other tasks or reproducibility using currently available public code.
verification_question_ko: 탐색·평가함수·하드웨어·기보가 각각 기여한 부분과 대국 조건을 원문으로 구분해 설명할 수 있는가?
verification_question_en: Can the contributions of search, evaluation, hardware, and game data be distinguished from the match conditions using the original source?
relations:
  described_by: [blog.source.deep-blue-paper-2002]
  applied_in: [blog.domain.games]
  performs: [blog.task.game-playing, blog.task.move-selection]
  uses_method: [blog.method.heuristic-evaluation, blog.method.search]
  has_architecture: [blog.architecture.hybrid-system, blog.architecture.search-system]
---
# Deep Blue — 체스 탐색 시스템

탐색 확장, 평가함수, 기보 데이터와 여러 수준의 병렬 하드웨어를 결합한 체스 시스템이다. 이름의 Deep을 심층학습으로 해석하지 않는다.
