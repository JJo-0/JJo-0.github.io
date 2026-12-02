# GNN 강의·교재 검증 메모 (2026-12-02 KST)

목적: `JJo-0/JJo-0.github.io`의 GNN 연재 설계에 사용할 원본 출처를 고정한다. 이 문서는 실제 확인한 판본과 미확인 범위를 보존하는 조사 기록이다. 공개 검색 결과, 공식 페이지 열람, PDF 다운로드, 전체 시각 검토를 서로 다른 단계로 기록한다.

## 가장 중요한 판본·접근 정정

- **Stanford CS224W Fall 2026은 실제 공식 강좌**다. https://web.stanford.edu/class/cs224w/ 에 19회 일정이 있다. 2026-12-02 확인한 공개 디렉터리에는 17개 PDF가 있다. 18회·19회 schedule 링크는 각각 `18-deep-generation.pdf`, `19-conclusion.pdf`이지만 둘 다 현재 404이다. 수강생 영상은 Canvas이며 공개 YouTube 2021 영상과 다르다.
- **원본 PPTX 확보가 아니다.** 현재 검증한 슬라이드 형식은 PDF이다. PPTX URL이나 편집 가능한 파일 확보를 주장하지 않는다.
- **Télécom Paris Lecture 2의 웹노트는 '2025-01-21 원 강의 + 2026-09-05 개정'이라고 안내하지만, 실제 연결 PDF 표지는 2025-10-10**이다. 웹노트와 연결 PDF는 날짜가 다른 판본으로 각각 등록한다. 앞선 답변의 '2026 자료'는 개정 노트를 의미하며 강의 PDF 제작 연도와 혼동하지 않는다. 실제 PDF 표지일은 L1 2025-10-03, L2 2025-10-10, L3 2025-10-24, L4 2025-11-07, L5 2025-11-21, L6 2025-11-28이다.
- **Cambridge L65 2025–26 강좌는 실재하지만**, 공식 materials 페이지는 새 공개 자료가 없다고 하며 recordings 페이지에는 녹화가 없다고 적혀 있다. GDL 교재 사이트에서 별도로 배포하는 Cambridge Lecture4 PDF의 표지는 **Lent Term 2025**로 확인했다. 이를 2025–26 해당 강의의 최신판이라고 부르지 않는다.
- **Oxford Hilary 2026은 20강 강좌가 맞다.** 공식 course materials 링크는 Shibboleth 로그인을 요구한다. GDL 교재 사이트의 Oxford 공개 PDF와 현재 대학 내부 자료의 판본 동일성은 미검증이다.
- GDL 공개 교재는 **MIT Press 출간 준비용 draft chapters**로 안내되어 있다. 페이지에 2026 출간 예정이라고 적혀 있어도 최종 출간본을 읽었다고 하지 않는다. 현재 GDL 사이트 footer의 2026만으로 각 슬라이드 연도를 결정하지 않는다.
- Springer 2025 신간 및 Wiley 2026 두 신간은 공식 출판사 메타데이터에서 실재를 확인했다. **본문은 미열람이므로 내용의 우수성이나 필독 우선순위를 검증한 것으로 취급하지 않는다.**

## 1. 주 강의와 보충 강의

| ID | 확인된 원본 | 접근·형식 및 검증 범위 | 연재 역할 |
|---|---|---|---|
| L-STANFORD-2026 | [CS224W 공식 홈](https://web.stanford.edu/class/cs224w/), [PDF 디렉터리](https://web.stanford.edu/class/cs224w/slides/) | Fall 2026. 공식 일정/읽기자료/17개 PDF 목록 확인. L1은 다운로드·68p 텍스트 추출·전 페이지 contact sheet 검토. L2–L17은 목록만 확인. 영상 Canvas 수강생용. | 주 학습 순서, 현대 GNN 설계와 연구 방향 |
| V-STANFORD-2021 | [공식 공개 재생목록](https://www.youtube.com/playlist?list=PLoROMvodv4rPLKxIpqhjhPgdQy7imNkDn) | Stanford Online의 2021 영상. 영상 메타데이터·공식 설명 확인, 전 영상/자막 미열람. | 강의자의 설명·직관을 보충하는 별도 판본 |
| L-PARIS | [6강 허브](https://jhonygiraldo.github.io/teaching/machine-learning-with-graphs/), [L2 웹노트](https://jhonygiraldo.github.io/teaching/machine-learning-with-graphs/lecture-02.html) | 6개 PDF 다운로드·표지·page count·hash 확인. L1–L6 각각136/183/194/218/111/138p. L2 웹노트 본문 확인. 웹노트에 안내된 원강의날짜와 실제 PDF표지날짜 다름. PDF본문 전체 미검토. 영상·PPTX 확인 안 됨. | shift operator, graph filters, spectral derivation, scaling, spatiotemporal graph |
| L-GDL-OXFORD | [2025–26 공식 강좌](https://www.cs.ox.ac.uk/teaching/courses/2025-2026/geodl/index.html), [GDL 공개 PDF](https://geometricdeeplearning.com/book/) | Hilary 2026 20강. 대학 내부 course materials 로그인. 교재 사이트 공개 PDF는 별도 판본이며 강의 연도 미확정. | 순열 대칭, equivariance, 기하학적 GNN |
| L-GDL-CAMBRIDGE | [L65 2025–26](https://www.cl.cam.ac.uk/teaching/2526/L65/), [materials](https://www.cl.cam.ac.uk/teaching/2526/L65/materials.html), [recordings](https://www.cl.cam.ac.uk/teaching/2526/L65/video/) | 2025–26 공식 공개 자료/영상 없음. [교재 사이트 Lecture 4 PDF](https://geometricdeeplearning.com/slides/Cambridge_4_Graph_Neural_Networks.pdf)는 **Lent Term2025**,72p. 다운로드·표지/page count/hash확인, 전체 세부 미검토. | MPNN, 표현력, 대칭성 보충 |
| L-GDL-AMMI-2022 | [GDL 공개 강의 허브](https://geometricdeeplearning.com/lectures/), [2022 second edition 영상](https://www.youtube.com/playlist?list=PLn2-dEmQeTfSLXW8yXP4q_Ii58wFdxb3C) | 강의 12개, Colab 3개, seminar 5개 링크 확인. 개별 영상 본문/자막 미검토. PDF는 Dropbox에 링크됨. | 영상·슬라이드가 짝으로 있는 수학적 보충 강의 |
| L-PENN-AAAI-2025 | [공식 tutorial](https://gnn.engineering.upenn.edu/aaai-2025/) | 2025-02-26. Architecture/stability, applications, graphons, manifolds의 4개 PDF. Architecture PDF78p를 다운로드하고 표지2025-02-26확인(파일명2024는 판본일 아님). Ruiz84p/MNN63p 웹도구 확인. 본문 전체 미검토. | 신호처리, 안정성, 전이, 일반화와 물리/로봇 예시 |
| L-EDINBURGH-2526 | [ATML geometric learning](https://opencourse.inf.ed.ac.uk/atml/track-geometric-learning) | 2025–26 정보, slides/annotated slides/recording/exercises 링크 확인. SharePoint·Drive·Echo360 개별 접근 미검증. Lecture 2는 녹화 오디오 누락이며 강의 노트가 제공된다고 명시. | 군론, 합성곱, GNN 한계와 실습 보충 |
| L-CATHOLIC-2026 | [Fall 2026 허브](https://nslab-cuk.github.io/Graph-Neural-Networks-Fall-2026/), [schedule](https://nslab-cuk.github.io/Graph-Neural-Networks-Fall-2026/schedule/), [materials](https://nslab-cuk.github.io/Graph-Neural-Networks-Fall-2026/materials/) | 공식 연구실 강좌. ipynb 샘플·실습·과제 링크 확인. 강의 PDF/영상 제공 증거로 사용할 수 없음. | 구현 비교·독립 재현 과제 후보 |

### Stanford L1과 공개 영상의 관계

| 영상 | 확인된 정보 | 2026 슬라이드 대응에 관한 상태 |
|---|---|---|
| [2021 Lecture 1.1 – Why Graphs](https://www.youtube.com/watch?v=JAB_plj2rbA) | Stanford Online, 2021-04-13 공개. 공식 설명 챕터: 00:05 welcome, 03:29 natural graphs, 04:16 relational structure, 07:24 graph neural networks 문제, 10:06 traditional methods, 11:24 course outline. | 관련 내용은 2026 L1 p21–32이나, 해당 타임스탬프가 각 2026 페이지와 같다는 뜻이 아님. 자막/프레임 정밀 매핑 대기. |
| [2021 Lecture 1.2 – Applications of Graph ML](https://www.youtube.com/watch?v=aBHC6xzx9YI) | Stanford Online, 2021-04-13 공개. 노드/링크/그래프 예측 사례. | 2026 L1 p40–68과 주제 관련. AlphaFold Nobel, GraphCast, RelBench 등 2026 추가 예시를 2021 발언으로 서술하면 안 됨. |
| [2021 Lecture 1.3 – Choice of Graph Representation](https://www.youtube.com/watch?v=P-m1Qv6-8cI) | Stanford Online, 2021-04-13 공개. 그래프 표현 선택. | 2026 L1 p33–39와 주제 관련. 영상 순서와 최신 PDF 순서가 바뀌었음. |

영상 원문 스크립트는 이 조사에서 확보하지 않았다. 자막·실제 음성에 없는 문장을 '강연자가 말했다'로 생성하지 않는다. 웹 강의노트와 슬라이드 문구도 강의 영상 전사문과 구분한다.

## 2. 교재

| ID | 정확한 서지/공식 주소 | 확인 범위·접근 조건 | 사용 제안 |
|---|---|---|---|
| B-HAMILTON-2020 | William L. Hamilton, *Graph Representation Learning* (2020), [저자 페이지](https://www.cs.mcgill.ca/~wlh/grl_book/), [pre-publication PDF](https://www.cs.mcgill.ca/~wlh/grl_book/files/GRL_Book.pdf) | 저자 제공 초판 전 원고. 웹 PDF 141p, 출판된 Synthesis 서지는 1–159쪽이므로 혼용 금지. 목차9장과 권리 안내 확인, 본문 전체 미독. 저자·출판사 저작권 유지. | Ch1–2 기초, Ch5 GNN, Ch6 practice, Ch7 theory, Ch8–9 generation. |
| B-MA-TANG-2021 | Yao Ma, Jiliang Tang, *Deep Learning on Graphs*, Cambridge UP (2021), [저자 페이지](https://yaoma24.github.io/dlg_book/), [원고 PDF](https://yaoma24.github.io/dlg_book/dlg_book.pdf) | PDF326p, 목차15장. 개인 열람·다운로드만 허용, 재배포·재판매·파생물 사용 불가를 명시. 전체 원문 열람 완료 아님. | 필터링/pooling, robustness/scaling, complex graphs, CV 응용을 필요한 절에서 참고. |
| B-GDL-DRAFT | Bronstein, Bruna, Cohen, Veličković, *Geometric Deep Learning: Grids, Groups, Graphs, Geodesics, and Gauges*, [draft chapters](https://geometricdeeplearning.com/book/), [2021 proto-book](https://arxiv.org/abs/2104.13478) | 현재 사이트는 MIT Press 준비용 draft9장을 안내. CC-BY-NC-ND 명시. 공개 PDF/slides도 라이선스 적용 범위 개별 확인 필요. 본문 번역/수정 그림을 공개할 때 ND 조건과 혼동하지 말 것. | Ch3–5 대칭성·그래프, Ch8 geometric graphs. |
| B-MATH-GDL-2025 | Haitz Sáez de Ocáriz Borde, Michael Bronstein, *Mathematical Foundations of Geometric Deep Learning*, [arXiv:2508.02723v1](https://arxiv.org/abs/2508.02723v1) | 2025-08-01 v1, 78p. 메타데이터와 공식 추천 연결 확인. 본문 전체 미열람. | 선형대수·군론·해석학 보충 참조. |
| B-SPRINGER-2022 | Lingfei Wu, Peng Cui, Jian Pei, Liang Zhao (eds.), *Graph Neural Networks: Foundations, Frontiers, and Applications*, [DOI10.1007/978-981-16-6054-2](https://link.springer.com/book/10.1007/978-981-16-6054-2) | 2022-01-03 eBook, XXXVI+689p, 27챕터. 공식 목차/서지 열람, 본문 subscription. | 표현력63–98p, scalability99–119p, 해석121–147p, robustness149–176p 등 필요한 챕터 확보 후보. |
| B-SPRINGER-2025 | Pethuru Raj Chelliah et al. (eds.), *Graph Neural Networks: Essentials and Use Cases*, [DOI10.1007/978-3-031-88538-9](https://link.springer.com/book/10.1007/978-3-031-88538-9) | 2025-07-25 eBook, XIX+418p. 2026-07-26은 softcover 날짜. 공식 메타데이터 확인, 본문 subscription. | 응용 보충 후보. 최신성만으로 필독 지정하지 않음. |
| B-WILEY-GRL-2026 | E. Chandra Blessie, Pethuru Raj Chelliah, B. Sundaravadivazhagan, *A Complete Guide to Graph Representation Learning with Case Studies*, Wiley-IEEE Press, [공식 페이지](https://www.wiley.com/en-in/a-complete-guide-to-graph-representation-learning-with-case-studies-p-9781394314881) | July2026, ISBN9781394314881,448p. 공식 검색 색인에 서지/목차/Ch1 샘플 링크. 직접 페이지 open은403. 본문 미열람. | sampling/pooling/alignment/multimodal/KG 사례의 선택 후보. |
| B-WILEY-GNN-2026 | J. Ramkumar, Sridaran Rajagopal, B. Suchitra, S. Balamurugan (eds.), *Graph Neural Networks: Concepts and Applications*, [Wiley](https://www.wiley.com/en-fr/graph-neural-networks-concepts-and-applications-p-9781394422739), [DOI10.1002/9781394422791](https://doi.org/10.1002/9781394422791) | 온라인2026-09-04, printISBN9781394422739, Wiley 상품960p. 공식 검색 색인/서지 확인, 직접 open403. 본문 미열람. | 광범위 응용 백업. 공식 이전 사전 카탈로그의400p와 최신 상품960p 불일치가 있어 최신 실제 판본 확인 후 page locator 지정. |

## 3. 원본 사용 조건의 확인 사실

- Stanford L1 p1: 강의에 슬라이드를 그대로 쓰거나 수정해 사용할 수 있다는 저자 안내가 있으며 상당 분량 사용시 안내 문구 또는 강좌 웹링크를 포함하라고 적혀 있다. 이는 관찰한 사용 안내이지 제3자 그림까지 권리 소유자가 동일하다는 보장이 아니다. 그림 속 원 저자/이미지 크레딧을 보존한다.
- Hamilton: 공개 호스팅이 허용된 pre-publication draft이고 저자/출판사 저작권은 유지된다고 명시한다.
- Ma/Tang: 공개 다운로드 가능성과 재배포 가능성을 구분한다. 'personal use only'와 재배포/파생물 제한을 확인했다.
- GDL draft: CC-BY-NC-ND. 그대로 표시와 한국어 번역·변형 이미지 공개는 같은 행위가 아니다. 최종 공개 이미지 준비 시 각 원본 조건을 기록한다.
- 현재 작업은 설계/원본 목록을 저장하는 단계이므로 원문 책 전체, 전체 자막, 유료 PDF를 GitHub에 커밋할 필요가 없다. source ID, URL, 판본, locator, hash, 읽은 범위로 지속성을 확보한다.

## 4. 조사 증거 파일

- `course_exact_links.json`: 공식 허브에서 추출한 Télécom6개·UPenn4개·GDL PDF/HTML exact URLs.
- `course_pdf_receipts.json`: 직접 다운로드된 보충 PDF page count/hash/표지 메타데이터. 내용 전체 검토를 의미하지 않음.
- `cs224w_2026_l1_pages.json`: L1 68페이지별 제목/페이지 번호/검수 수준/집필 상태.
- `cs224w_2026_01_intro.pdf`: 원본 다운로드, 6,627,691bytes,68p,SHA256 `5f3301c34698547aae4b64a1ea51174e35078f2caabe9b45763a2456e3406068`.
- `cs224w_2026_intro_contact_1.png`, `_25.png`, `_49.png`: 내부 page inventory용 contact sheets. 원본 슬라이드 교체용 공개 이미지 아님.



## 01편 집필에서 추가로 확인한 범위 · 2026-12-02

이 파일의 초기 조사 이후, Stanford L1 PDF 1, 21–32쪽을 개별 원해상도로 검토했고 Hamilton 2020 draft PDF 9–14, 17–19쪽의 선택 본문을 읽었다. 2021 Lecture 1.1의 manual en-US 자막도 확보했다. 실제 범위·해시·원본 이미지·credit은 [01편 원본 메모](../episodes/01-source-notes.md), [manifest](../episodes/01-source-assets.json), [자막 확인](../episodes/01-transcript-verification.md)에 남겼다. 나머지 강의·책의 확인 수준은 기존 등록부 그대로다.
