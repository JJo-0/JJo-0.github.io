# 10편 원본 대조와 검산

## 확인 범위

2026-12-12 한국 시간에 원본을 확보했다. Stanford의 PDF 뷰어 쪽수와 원논문의 PDF 뷰어 쪽수를 사용한다. CS329Z 강의 영상은 공식 페이지에서 연결하는 Lecture 12다. 이번 작업의 대조 근거는 PDF와 제작진 문서이며 영상의 발화와 화면 전환 시각은 대조 범위 밖이다.

| 자료 | 확인 위치와 판본 | 이 글에서 읽은 것 |
|---|---|---|
| John Yang, *Evaluation Fundamentals & Benchmark Design*, Stanford CS329Z, 2026-11-04 | [PDF 71쪽, 그중 51–62쪽](https://web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=51) · [공식 영상](https://www.youtube.com/watch?v=_iVIugwpiUI) | 일곱 조건, 채점 방법, 수명, 체크리스트 |
| François Chollet, *On the Measure of Intelligence*, 2019 | [arXiv v2 PDF 46–47쪽](https://arxiv.org/pdf/1911.01547v2#page=46) · [ARC-AGI 1 저장소의 고정 README](https://github.com/fchollet/ARC-AGI/blob/399030444e0ab0cc8b4e199870fb20b863846f34/README.md) | 초기 ARC 규격, 400·400·200 분할과 세 번 제출 규칙 |
| Chollet 외, *ARC Prize 2024: Technical Report* | [arXiv v1 PDF 1–2쪽](https://arxiv.org/pdf/2412.04604v1#page=1) | 400·400·100·100 분할과 시험 입력당 두 번 |
| Chollet 외, *ARC-AGI-2: A New Challenge for Frontier AI Reasoning Systems* | [arXiv v2 PDF 2–12쪽](https://arxiv.org/pdf/2505.11831v2#page=2) · [제작진 소개](https://arcprize.org/arc-agi/2) · [고정 README](https://github.com/arcprize/ARC-AGI-2/blob/f3283f727488ad98fe575ea6a5ac981e4a188e49/readme.md) | 문제 형식, 비용, 사람 난도 보정, 조합형 규칙, 분할과 대회 환경 |

ARC-AGI-2 README의 'Task success criterion' 절은 시험 입력당 두 번을 명시한다. 같은 파일의 형식 설명에는 v1에서 넘어온 세 번이라는 문장이 남아 있어, 성공 기준과 공식 설명의 pass@2를 채택했다. 사람 난도 측정의 초기 채택과 최종 타당화도 다르다. 논문 §5에서는 예비 문항을 고를 때 참가자 두 명이 처음 두 시도 안에 한 개 이상의 시험 쌍을 풀어야 한다고 적고, 최종 검증에서는 평가 문항 모두를 적어도 두 명의 참가자가 풀었다고 보고한다.

2025 대회 실행 조건은 논문 §8.1의 설정이다. 현재 대회나 API 순위표의 설정은 참가자가 결과와 함께 별도로 확인해야 한다. 논문 §5가 인용하는 66%는 사람 시험 쌍 시도를 모은 값으로, 모든 문항을 완전히 해결한 사람의 비율과 분모가 다르다.

| PDF | SHA-256 |
|---|---|
| Z13 | `d5c3b6da37e0651c2467d886fae68435d9f59b285e07ac6ae868c43f969fe114` |
| ARC 원논문 v2 | `773b9ecec3df33e664ab5a784f9e48818e7fd0d8e211b3243f4f4e0fdecb2fee` |
| ARC Prize 2024 보고서 v1 | `5a3d303aee50de96f2634cb05967ca27a10e8b4e398a9e7d3a091567e85f15b2` |
| ARC-AGI-2 논문 v2 | `98e5c4b9eda4da776d8e6160d280b30ace36d416d8af4c82b9a14f599bc0235d` |

ARC 공개 저장소는 Apache 2.0을 안내한다. 논문 및 강의 자료는 원본 페이지에 연결했다. 개정판은 Z13 52·55·56·57·58·59·60·62쪽을 본문 이미지로 싣고 61쪽은 09편의 발췌 이미지를 재사용한다. 각 출처에서 해당 PDF 쪽으로 이동할 수 있다. [추가 대조 기록](review-05-10.md) [v1 라이선스](https://github.com/fchollet/ARC-AGI/blob/399030444e0ab0cc8b4e199870fb20b863846f34/LICENSE) · [v2 라이선스](https://github.com/arcprize/ARC-AGI-2/blob/f3283f727488ad98fe575ea6a5ac981e4a188e49/LICENSE)

## 슬라이드 배정

| Z13 쪽 | 본문의 위치 |
|---|---|
| 51 | §1의 첫 질문 |
| 52 | §1의 일곱 조건과 원본 뷰어 |
| 53 | §1의 실행 가능성과 독자에게 전달하는 결과 |
| 54 | §2의 난도 |
| 55 | §2의 변환을 찾는 능력 |
| 56 | §2의 두 후보를 가르는 시험 입력 |
| 57 | §3의 실행 조건 |
| 58 | §3의 자동 격자 검사와 원본 뷰어 |
| 59 | §3의 후보·선정·실패 기록 |
| 60 | §4의 지속성과 시험 적응 |
| 61 | §4의 수명 그림 |
| 62 | §5의 평가 기록과 원본 뷰어 |

§4.3에서 이 범위 전체의 주 담당을 01편으로 정했다. 10편은 ARC에 해당되는 개념을 적용한 보충 해설이다.

## 검산

한영 MDX의 Python 3 예제는 같은 코드다. 시범 2개를 전치·시계 방향 회전이 모두 설명하며 두 시험 입력에서 규칙이 다른 결과를 낸다. 처음 한 시도씩의 `([1, 0], 0)`과 두 시도씩의 `([1, 1], 1)`을 코드에서 계산한다. 사용한 격자는 저자가 만든 합성 예제다. 제작진이 감춘 문항이나 실제 모델 결과를 포함하지 않는다.
