# 앞선 추천을 재확인한 결과

2026-12-02. 앞선 대화의 자료 목록을 잃지 않도록 `sources.json`에 보존했다. 아래는 다음 AI가 같은 실수를 반복하지 않도록 기록하는 판본·접근·확인 범위의 정정이다. 검증되지 않은 항목을 삭제하거나 실제로 없는 자료라고 단정하지 않는다.

## 강의·슬라이드

| 앞선 표현/해석 가능성 | 확인한 사실 | 집필에서 적용할 결정 |
|---|---|---|
| Stanford 2026 원본 PPT | 실제 Fall 2026 강좌이며 공개 PDF 17개 확인 | 형식은 PDF로 기록. PPTX를 확보했다고 쓰지 않음 |
| 최신 강의 영상도 공개 | 공식 2026 영상은 Canvas 수강생용 | 공개 2021 영상과 독립 판본으로 사용 |
| 18·19강도 자료 확보 | 공식 일정에는 링크가 있으나 현재 404 | source registry에 실패 상태 보존. 생성 모델은 Télécom L6 사용 |
| Télécom Paris 2026 강의 | 웹노트는 2026 개정; 내려받은 PDF 표지는 2025 | 웹노트와 PDF의 version 필드를 분리 |
| Télécom L2 웹노트의 강의일과 PDF가 동일 | 웹 표기 2025-01-21, PDF 표지 2025-10-10 | 실제 인용 파일의 날짜 사용; 정확한 판본 동일성 가정 금지 |
| Cambridge/Oxford 2025–26 자료가 모두 공개 | Cambridge 해당 학기 materials/recordings 없음; Oxford 내부 자료 로그인 | GDL 사이트 공개 PDF는 별도 원본으로 등록 |
| GDL 공개 Cambridge PDF 최신 학기 자료 | 실제 표지 Lent 2025, 72쪽 | 2025–26 슬라이드로 표기 금지 |
| 가톨릭대 2026 강좌는 PPT/영상 보충 | 연구실 강좌·notebook/과제 확인 | 구현 보충으로만 배정, 시각 강의 주자료로 세지 않음 |

공식 URL·원본 hash·관찰 범위: [강의·책 조사 기록](./research/courses-and-books.md), [PDF 기록](./research/pdf-receipts.json).

## 교재

| 자료 | 재확인 결과 | 우선순위 |
|---|---|---|
| Hamilton *Graph Representation Learning* | 저자 원고 141 PDF쪽, 출판 서지 1–159쪽 구분 | 주 참고서; 인용할 절 원문 검토 필요 |
| Ma–Tang *Deep Learning on Graphs* | 저자 원고 326쪽. 개인 열람과 재배포 조건 별도 | 보충 참고서; 본문 개별 절 검토 |
| *Geometric Deep Learning* | 공개판은 draft chapters; CC-BY-NC-ND | 대칭성·기하학 참고. 최종 출판본 읽음으로 표시 금지 |
| Springer *Foundations, Frontiers, and Applications* | 2022, 689쪽, 목차 검증 | 필요한 챕터만 확보할 선택 참고서 |
| Springer *Essentials and Use Cases* | eBook 2025-07-25, softcover 2026-07-26 | 신간 후보, 본문 미열람 |
| Wiley *A Complete Guide…* | 공식 색인 July 2026, 448쪽 | 후보, 직접 본문 미열람 |
| Wiley *Concepts and Applications* | 2026-09-04; 최신 상품 960쪽, 이전 카탈로그 400쪽과 차이 | 실제 파일 판본 확인 전 쪽수 인용 금지 |

실재 서지 확인과 교육적 우수성 평가는 별개다. 새 책이라는 이유로 이미 검증된 강의·공개 교재보다 먼저 읽도록 정하지 않는다.

## 논문

| 항목 | 정확히 구분할 것 |
|---|---|
| GCN | arXiv 최초 2016과 ICLR 2017 |
| GAT/GIN | 최초 preprint 연도와 정식 학회 연도 |
| Wu 종합 서베이 | arXiv 2019, TNNLS 권호 2021 |
| Zhou 리뷰 | arXiv 2018, AI Open 권호 2020, 온라인 2021 |
| Graph Transformers Survey | arXiv 2024, v2 2025-12-20, TNNLS 권호 2026-07 |
| Graph Foundation Models | KDD tutorial의 *Challenges, Methods, and Open Questions*와 arXiv 확장판 *A Comprehensive Survey*는 서로 다른 서지 |
| LLM–GNN 리뷰 DOI 135372 | 온라인 2026-10-10, 배정된 발행호 2027-01. 아직 미래호라는 사실과 이미 온라인 공개라는 사실 동시 기록 |
| Graph Structure Learning 리뷰 | 출판호는 2026이지만 공식 초록의 주 문헌 범위는 early 2025 |
| Billion-Scale GFM | arXiv v1 2026-02-04, v2 2026-05-21. 정식 학회 게재/독립 성능 검증 확인 안 됨 |
| TE-STGCN | skeleton action recognition 논문. 미래 관절 예측·로봇 안전 보장 논문으로 바꾸어 소개하지 않음 |

추가 확인한 2026 논문 9편은 [최신 논문 기록](./research/latest-papers.md)으로 연결했다. 이 9편의 서지는 확인했지만 전체 본문 읽음은 0편이다. 핵심 리뷰 12편과 원전 13편은 [LITERATURE.md](./LITERATURE.md)에서 실제 읽은 범위를 별도 표시했다.

앞선 추천의 나머지 추가 원전 20편은 `X-` ID로 보존했다. 아직 이번 조사에서 재검증하지 않은 것은 `candidate_not_rechecked`다. 구현 도구는 `T-` ID로 두고 실제 실습에서 버전과 코드 commit을 고정한다.

## 예시 글에서 가져올 것과 더 확인할 것

예시에는 본강의 5장·보충 강의 3장·논문 그림 1장이 실제로 있다. 원본을 바로 읽고 수식을 풀어 주는 구조를 따른다. 다만 NTU의 이미지는 영어 편집본이며, 영상 구간 링크가 있는 것이 원문 스크립트 전체를 새로 확인했다는 의미는 아니다. 새 GNN 연재는 `original_slide`와 `translated_or_edited`, 자막 확보와 타임스탬프 검증을 별도로 기록한다.
