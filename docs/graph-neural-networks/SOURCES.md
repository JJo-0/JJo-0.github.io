# 원본 자료 등록부

확인 기준: 2026-12-02. **124개 자료 기록**. 상세 필드는 [sources.json](./sources.json), 강의의 직접 링크는 [course-links.json](./research/course-links.json), 다운로드한 PDF의 해시는 [pdf-receipts.json](./research/pdf-receipts.json)에 있다.

## 확인 수준을 읽는 방법

| 상태 | 의미 |
|---|---|
| `official_page_read` | 공식 허브·목차·설명 확인 |
| `official_listing_verified` | 공식 목록에 링크가 있음. PDF 본문·쪽수는 미검토 |
| `downloaded_title_and_metadata` | 실제 PDF 표지·쪽수·해시 확인. 전체 내용 정독과 다름 |
| `downloaded_all_pages_inventory` | 모든 페이지의 텍스트·contact sheet를 확인. 개별 원해상도/본문 반영은 별도 |
| `inventory_and_selected_pages_visual_reviewed` | 전 페이지 인벤토리에 더해 명시한 일부 페이지만 개별 시각 검수 |
| `selected_text_and_pages_visual_reviewed` / `selected_text_and_figure_visual_reviewed` | 명시한 본문·페이지·그림만 읽고 시각 검수. 전체 정독 아님 |
| `manual_caption_text_and_timestamps_reviewed` | 제공된 수동 자막의 텍스트·시간 경계 확인. 독립 청취/프레임 대조와 구분 |
| `metadata_verified` / `official_metadata_verified` | 서지·초록·판본 확인 |
| `metadata_and_selected_text` | 서지와 특정 절·그림·식 주변을 확인. 전체 검수 아님 |
| `metadata_verified_fulltext_pending` | 서지 확인, 본문은 아직 확보/정독 전 |
| `candidate_not_rechecked` | 앞선 추천을 보존한 후보. 이번 조사에서 재검증하지 않음 |
| `candidate_version_pending` | 공식 구현 참고주소. 버전/API/실행 검증 전 |
| `access_failed_404` | 공식 링크 열기 실패. 사용 가능한 원본으로 배정하지 않음 |

PPT라는 통칭 대신 실제 형식인 **PDF 슬라이드**를 기록했다. 편집 가능한 PPTX는 확보하지 않았다. `public_pdf`/`pdf_available`는 접근 정보이며 읽음 상태나 그림 사용 허락을 뜻하지 않는다.

01편의 실제 읽은 범위·원본 그림·credit·구간 대응은 [원본 메모](./episodes/01-source-notes.md), [자산 manifest](./episodes/01-source-assets.json), [자막 확인](./episodes/01-transcript-verification.md)에서 이어 읽는다.

자료 원문이 갱신되면 기존 판본과 locator를 보존하고 새 판본으로 추가한다. 영상과 PDF 연도가 다를 때는 독립 출처로 등록한다.

## 강의 허브

| ID · 자료 | 확인 수준 | 실제 확인 범위 |
|---|---|---|
| `L-STANFORD-2026` · [Stanford CS224W: Machine Learning with Graphs — Fall 2026](https://web.stanford.edu/class/cs224w/) | `official_page_read` | 공식 일정·교재·접근 정책 확인. 개별 PDF는 별도 항목. |
| `L-PARIS` · [Télécom Paris — Machine Learning with Graphs](https://jhonygiraldo.github.io/teaching/machine-learning-with-graphs/) | `official_page_read` | 6개 슬라이드 링크와 웹노트 확인. PDF와 웹노트 날짜 분리. |
| `L-GDL-OXFORD` · [Oxford Geometric Deep Learning 2025–26](https://www.cs.ox.ac.uk/teaching/courses/2025-2026/geodl/index.html) | `official_page_read` | Hilary2026 20강. 대학 자료 Shibboleth 로그인; GDL 공개PDF와 동일판 여부 미검증. |
| `L-GDL-CAMBRIDGE` · [Cambridge L65 2025–26](https://www.cl.cam.ac.uk/teaching/2526/L65/) | `official_page_read` | 공식 materials 새자료 없음·recordings 없음. GDL에서 배포하는 Cambridge PDF는2025 별도판. |
| `L-GDL-AMMI-2022` · [Geometric Deep Learning public lectures](https://geometricdeeplearning.com/lectures/) | `official_page_read` | 2022 second-edition 영상12개·Colab3개·seminar5개 연결 확인. 개별자막 미확보. |
| `L-PENN-AAAI-2025` · [UPenn AAAI2025 GNN tutorial](https://gnn.engineering.upenn.edu/aaai-2025/) | `official_page_read` | 2025-02-26. 4개PDF 링크와 강의주제 확인. |
| `L-EDINBURGH-2526` · [Edinburgh ATML Geometric Learning](https://opencourse.inf.ed.ac.uk/atml/track-geometric-learning) | `official_page_read` | 2025–26 허브·슬라이드·녹화·실습 링크. 개별외부접근 미검증. Lecture2 오디오누락 안내. |
| `L-CATHOLIC-2026` · [Catholic University GNN Fall2026](https://nslab-cuk.github.io/Graph-Neural-Networks-Fall-2026/) | `official_page_read` | 공식 연구실 강좌·notebook 과제 링크 확인. PDF/영상 확보 증거 없음. |

## 원본 슬라이드

| ID · 자료 | 확인 수준 | 실제 확인 범위 |
|---|---|---|
| `L-STANFORD-2026-01` · [CS224W 2026 L1: Introduction](https://web.stanford.edu/class/cs224w/slides/01-intro.pdf) | `inventory_and_selected_pages_visual_reviewed` | 68쪽 텍스트·contact sheet 인벤토리 유지. PDF 1, 21–32쪽만 개별 원해상도 시각 검수 완료; 21–32쪽 원본 12장과 한국어 원고 대응 완료. 전체 68쪽 정독/개별 검수 완료 아님. |
| `L-STANFORD-2026-02` · [CS224W 2026 L2: Node embeddings](https://web.stanford.edu/class/cs224w/slides/02-nodeemb.pdf) | `official_listing_verified` | 공식 일정과 PDF 디렉터리에 존재. 파일 본문·쪽수·판본 해시 미검토. |
| `L-STANFORD-2026-03` · [CS224W 2026 L3: Graph neural networks](https://web.stanford.edu/class/cs224w/slides/03-GNN1.pdf) | `official_listing_verified` | 공식 일정과 PDF 디렉터리에 존재. 파일 본문·쪽수·판본 해시 미검토. |
| `L-STANFORD-2026-04` · [CS224W 2026 L4: A general perspective on GNNs](https://web.stanford.edu/class/cs224w/slides/04-GNN2.pdf) | `official_listing_verified` | 공식 일정과 PDF 디렉터리에 존재. 파일 본문·쪽수·판본 해시 미검토. |
| `L-STANFORD-2026-05` · [CS224W 2026 L5: GNN augmentation and training](https://web.stanford.edu/class/cs224w/slides/05-GNN3.pdf) | `official_listing_verified` | 공식 일정과 PDF 디렉터리에 존재. 파일 본문·쪽수·판본 해시 미검토. |
| `L-STANFORD-2026-06` · [CS224W 2026 L6: Theory of GNNs](https://web.stanford.edu/class/cs224w/slides/06-theory.pdf) | `official_listing_verified` | 공식 일정과 PDF 디렉터리에 존재. 파일 본문·쪽수·판본 해시 미검토. |
| `L-STANFORD-2026-07` · [CS224W 2026 L7: Designing Powerful Graph Encoders](https://web.stanford.edu/class/cs224w/slides/07-theory2.pdf) | `official_listing_verified` | 공식 일정과 PDF 디렉터리에 존재. 파일 본문·쪽수·판본 해시 미검토. |
| `L-STANFORD-2026-08` · [CS224W 2026 L8: Graph Transformers](https://web.stanford.edu/class/cs224w/slides/08-graph-transformer1.pdf) | `official_listing_verified` | 공식 일정과 PDF 디렉터리에 존재. 파일 본문·쪽수·판본 해시 미검토. |
| `L-STANFORD-2026-09` · [CS224W 2026 L9: Heterogeneous graphs](https://web.stanford.edu/class/cs224w/slides/09-hetero.pdf) | `official_listing_verified` | 공식 일정과 PDF 디렉터리에 존재. 파일 본문·쪽수·판본 해시 미검토. |
| `L-STANFORD-2026-10` · [CS224W 2026 L10: Knowledge graphs](https://web.stanford.edu/class/cs224w/slides/10-kg.pdf) | `official_listing_verified` | 공식 일정과 PDF 디렉터리에 존재. 파일 본문·쪽수·판본 해시 미검토. |
| `L-STANFORD-2026-11` · [CS224W 2026 L11: GNNs for recommender systems](https://web.stanford.edu/class/cs224w/slides/11-recsys.pdf) | `official_listing_verified` | 공식 일정과 PDF 디렉터리에 존재. 파일 본문·쪽수·판본 해시 미검토. |
| `L-STANFORD-2026-12` · [CS224W 2026 L12: Relational Deep Learning](https://web.stanford.edu/class/cs224w/slides/12-RDL.pdf) | `official_listing_verified` | 공식 일정과 PDF 디렉터리에 존재. 파일 본문·쪽수·판본 해시 미검토. |
| `L-STANFORD-2026-13` · [CS224W 2026 L13: Advanced architectures in RDL](https://web.stanford.edu/class/cs224w/slides/13-Advanced_topics_RDL.pdf) | `official_listing_verified` | 공식 일정과 PDF 디렉터리에 존재. 파일 본문·쪽수·판본 해시 미검토. |
| `L-STANFORD-2026-14` · [CS224W 2026 L14: Advanced topics in GNNs / PRODIGY](https://web.stanford.edu/class/cs224w/slides/14-advanced_gnns_PRODIGY_combined.pdf) | `official_listing_verified` | 공식 일정과 PDF 디렉터리에 존재. 파일 본문·쪽수·판본 해시 미검토. |
| `L-STANFORD-2026-15` · [CS224W 2026 L15: Knowledge Graph Foundation Models](https://web.stanford.edu/class/cs224w/slides/15-KGFoundationModels.pdf) | `official_listing_verified` | 공식 일정과 PDF 디렉터리에 존재. 파일 본문·쪽수·판본 해시 미검토. |
| `L-STANFORD-2026-16` · [CS224W 2026 L16: Latest Graph AI / PluRel](https://web.stanford.edu/class/cs224w/slides/16-PluRel.pdf) | `official_listing_verified` | 공식 일정과 PDF 디렉터리에 존재. 파일 본문·쪽수·판본 해시 미검토. |
| `L-STANFORD-2026-17` · [CS224W 2026 L17: GraphRAG](https://web.stanford.edu/class/cs224w/slides/GraphRAG.pdf) | `official_listing_verified` | 공식 일정과 PDF 디렉터리에 존재. 파일 본문·쪽수·판본 해시 미검토. |
| `L-STANFORD-2026-18` · [CS224W 2026 L18: Deep generative models for graphs](https://web.stanford.edu/class/cs224w/slides/18-deep-generation.pdf) | `access_failed_404` | 공식 일정의 링크를 열었으나 2026-12-02 기준404. 확보된 원본으로 취급하지 않음. |
| `L-STANFORD-2026-19` · [CS224W 2026 L19: Conclusion](https://web.stanford.edu/class/cs224w/slides/19-conclusion.pdf) | `access_failed_404` | 공식 일정의 링크를 열었으나 2026-12-02 기준404. 확보된 원본으로 취급하지 않음. |
| `L-PARIS-01` · [Introduction to Machine Learning on Graphs - APM_5DS30_TP, Machine Learning with Graphs](https://jhonygiraldo.github.io/assets/pdf/Lecture-01-Introduction-to-Machine-Learning-on-Graphs.pdf) | `downloaded_title_and_metadata` | 표지·page count·hash 확인. 본문 전체 미검토. · 136 PDF쪽; 2025-10-03 |
| `L-PARIS-02` · [Graph (convolutional) Neural Networks (GNNs) - APM_5DS30_TP, Machine Learning with Graphs](https://jhonygiraldo.github.io/assets/pdf/Lecture-02-Graph-Neural-Networks.pdf) | `downloaded_title_and_metadata` | 표지·page count·hash 확인. 본문 전체 미검토. · 183 PDF쪽; 2025-10-10 |
| `L-PARIS-03` · [Scaling Up Graph Neural Networks - APM_5DS30_TP, Machine Learning with Graphs](https://jhonygiraldo.github.io/assets/pdf/Lecture-03-Scaling-Up-Graph-Neural-Networks.pdf) | `downloaded_title_and_metadata` | 표지·page count·hash 확인. 본문 전체 미검토. · 194 PDF쪽; 2025-10-24 |
| `L-PARIS-04` · [Spatiotemporal Analysis with Graphs - APM_5DS30_TP, Machine Learning with Graphs](https://jhonygiraldo.github.io/assets/pdf/Lecture-04-Spatiotemporal-Analysis-with-Graphs.pdf) | `downloaded_title_and_metadata` | 표지·page count·hash 확인. 본문 전체 미검토. · 218 PDF쪽; 2025-11-07 |
| `L-PARIS-05` · [Recommender Systems - APM_5DS30_TP, Machine Learning with Graphs](https://jhonygiraldo.github.io/assets/pdf/Lecture-05-Recommender-Systems.pdf) | `downloaded_title_and_metadata` | 표지·page count·hash 확인. 본문 전체 미검토. · 111 PDF쪽; 2025-11-21 |
| `L-PARIS-06` · [Graph Generation - APM_5DS30_TP, Machine Learning with Graphs](https://jhonygiraldo.github.io/assets/pdf/Lecture-06-Graph-Generation.pdf) | `downloaded_title_and_metadata` | 표지·page count·hash 확인. 본문 전체 미검토. · 138 PDF쪽; 2025-11-28 |
| `S-GDL-OX-INTRO` · [Oxford GDL Lectures1–2](https://geometricdeeplearning.com/slides/Oxford_1_2_Introduction.pdf) | `official_listing_verified` | GDL 공식 공개 목록에서 연결 확인. 개별 본문 전체는 미정독. 현재 대학 내부 2025–26 자료와 같은 판본인지 미확인. |
| `S-GDL-OX-GRAPHS` · [Oxford GDL Lectures7–8: Graphs](https://geometricdeeplearning.com/slides/Oxford_7_8_Graphs.pdf) | `official_listing_verified` | GDL 공식 공개 목록에서 연결 확인. 개별 본문 전체는 미정독. 현재 대학 내부 2025–26 자료와 같은 판본인지 미확인. |
| `S-GDL-OX-GEOMETRIC` · [Oxford GDL Lecture12: Geometric Graphs](https://geometricdeeplearning.com/slides/Oxford_12_Geometric_Graphs_Geometric_GNNs.pdf) | `official_listing_verified` | GDL 공식 공개 목록에서 연결 확인. 개별 본문 전체는 미정독. 현재 대학 내부 2025–26 자료와 같은 판본인지 미확인. |
| `S-GDL-CAM-GNN` · [Cambridge GDL Lecture4: GNN](https://geometricdeeplearning.com/slides/Cambridge_4_Graph_Neural_Networks.pdf) | `downloaded_title_and_metadata` | GDL 공식 공개 목록에서 연결 확인. 개별 본문 전체는 미정독. 현재 대학 내부 2025–26 자료와 같은 판본인지 미확인. 다운로드한 표지는 Lent Term 2025, 72쪽이며 해시를 기록했다. · 72 PDF쪽; Lent Term2025 |
| `S-GDL-CAM-GROUPS` · [Cambridge GDL Lecture1: Groups and Representations](https://geometricdeeplearning.com/slides/Cambridge_1_Introduction_to_Groups_and_Representations.pdf) | `official_listing_verified` | GDL 공식 공개 목록에서 연결 확인. 개별 본문 전체는 미정독. 현재 대학 내부 2025–26 자료와 같은 판본인지 미확인. |
| `S-GDL-CAM-BUILD` · [Cambridge GDL Lecture3: How To Build Geometric Neural Networks](https://geometricdeeplearning.com/slides/Cambridge_3_How_To_Build_Geometric_Neural_Networks.pdf) | `official_listing_verified` | GDL 공식 공개 목록에서 연결 확인. 개별 본문 전체는 미정독. 현재 대학 내부 2025–26 자료와 같은 판본인지 미확인. |
| `S-PENN-ARCH25` · [UPenn AAAI2025: Architectures, stability](https://gnn.engineering.upenn.edu/wp-content/uploads/2025/02/2024_02_15_AAAI_GNN_Tutorial.pdf) | `downloaded_title_and_metadata` | 공식 tutorial 링크 확인. architecture 표지는 2025-02-26이며 파일명의 2024는 판본연도와 다르다. 본문 전체 미정독. · 78 PDF쪽 |
| `S-PENN-APP25` · [UPenn AAAI2025: Applications](https://gnn.engineering.upenn.edu/wp-content/uploads/2025/02/AAAI_2025_GNN_Tutorial_Applications.pdf) | `official_listing_verified` | 공식 tutorial 링크 확인. architecture 표지는 2025-02-26이며 파일명의 2024는 판본연도와 다르다. 본문 전체 미정독. |
| `S-PENN-TRANSFER25` · [UPenn AAAI2025: Transferability and graphons](https://gnn.engineering.upenn.edu/wp-content/uploads/2025/02/aaai_tutorial_ruiz-1.pdf) | `official_listing_verified` | 공식 tutorial 링크 확인. architecture 표지는 2025-02-26이며 파일명의 2024는 판본연도와 다르다. 본문 전체 미정독. |
| `S-PENN-MANIFOLD25` · [UPenn AAAI2025: Manifold neural networks](https://gnn.engineering.upenn.edu/wp-content/uploads/2025/02/AAAI_Tutorial_MNN-1.pdf) | `official_listing_verified` | 공식 tutorial 링크 확인. architecture 표지는 2025-02-26이며 파일명의 2024는 판본연도와 다르다. 본문 전체 미정독. |

## 강의 영상과 웹노트

| ID · 자료 | 확인 수준 | 실제 확인 범위 |
|---|---|---|
| `V-STANFORD-2021` · [Stanford Online CS224W 2021 public lectures](https://www.youtube.com/playlist?list=PLoROMvodv4rPLKxIpqhjhPgdQy7imNkDn) | `official_metadata_verified` | 공식 재생목록·개별1.1–1.3메타 확인. 전체 영상·자막 미열람. |
| `V-STANFORD-2021-1.1` · [CS224W 2021 Lecture 1.1: Why Graphs](https://www.youtube.com/watch?v=JAB_plj2rbA) | `manual_caption_text_and_timestamps_reviewed` | Stanford Online 2021-04-13 영상. manual en-US 자막 212개 segment 전체 반환 범위 5.358–709.650초를 읽고 네 구간의 2026 PDF 개념 대응을 기록. 독립 음성/프레임 검수는 미실시. |
| `V-STANFORD-2021-1.2` · [CS224W 2021 Lecture 1.2: Applications of Graph ML](https://www.youtube.com/watch?v=aBHC6xzx9YI) | `official_metadata_verified` | Stanford Online, 2021-04-13공개 확인. 자막·음성·2026PDF 정밀 정렬 미완료. |
| `V-STANFORD-2021-1.3` · [CS224W 2021 Lecture 1.3: Choice of Graph Representation](https://www.youtube.com/watch?v=P-m1Qv6-8cI) | `official_metadata_verified` | Stanford Online, 2021-04-13공개 확인. 자막·음성·2026PDF 정밀 정렬 미완료. |
| `N-PARIS-02` · [Télécom Paris Lecture 2 GNN — revised web notes](https://jhonygiraldo.github.io/teaching/machine-learning-with-graphs/lecture-02.html) | `official_page_read` | 웹노트 본문과 날짜 안내 확인. 연결된 PDF의 표지는2025-10-10으로 별도 판본. |

## 교재·수학 참고서

| ID · 자료 | 확인 수준 | 실제 확인 범위 |
|---|---|---|
| `B-HAMILTON-2020` · [Graph Representation Learning](https://www.cs.mcgill.ca/~wlh/grl_book/) | `selected_text_and_pages_visual_reviewed` | 2020 저자 pre-publication draft 141 PDF쪽. PDF 9–14(인쇄 1–6), 17–19(인쇄 9–11) 텍스트 읽음; PDF 10, 11, 18, 19 개별 시각 검수. §1.1 그래프/인접행렬, §1.1.2 특징, §2.1.1 차수 사용. 책 전체 미독, 그림 재게시 없음. |
| `B-MA-TANG-2021` · [Deep Learning on Graphs](https://yaoma24.github.io/dlg_book/) | `official_metadata_verified` | 저자 원고326p·목차 확인. 본문 전체 미독. |
| `B-GDL-DRAFT` · [Geometric Deep Learning — draft chapters](https://geometricdeeplearning.com/book/) | `official_metadata_verified` | 공개 draft9장·슬라이드 링크·권리 안내 확인. 최종 출판본과 구분. |
| `B-MATH-GDL-2025` · [Mathematical Foundations of Geometric Deep Learning](https://arxiv.org/abs/2508.02723v1) | `official_metadata_verified` | 2025-08-01v1·78p 서지 확인. 본문 미독. |
| `B-SPRINGER-2022` · [Graph Neural Networks: Foundations, Frontiers, and Applications](https://link.springer.com/book/10.1007/978-981-16-6054-2) | `official_metadata_verified` | 2022-01-03eBook·XXXVI+689p·27장 목차. 본문 구독 필요. |
| `B-SPRINGER-2025` · [Graph Neural Networks: Essentials and Use Cases](https://link.springer.com/book/10.1007/978-3-031-88538-9) | `official_metadata_verified` | 2025-07-25eBook·XIX+418p. 2026-07-26은 softcover. 본문 미독, 선택후보. |
| `B-WILEY-GRL-2026` · [A Complete Guide to Graph Representation Learning with Case Studies](https://www.wiley.com/en-in/a-complete-guide-to-graph-representation-learning-with-case-studies-p-9781394314881) | `official_metadata_verified` | 공식 출판사 검색색인 July2026·448p. 직접open403, 본문 미독, 선택후보. |
| `B-WILEY-GNN-2026` · [Graph Neural Networks: Concepts and Applications](https://doi.org/10.1002/9781394422791) | `official_metadata_verified` | 2026-09-04·상품960p 공식색인. 이전400p카탈로그와 차이 있어 페이지인용은 실제파일확인 후. 본문 미독. |

## 핵심 리뷰

| ID · 자료 | 확인 수준 | 실제 확인 범위 |
|---|---|---|
| `R01` · [The Emerging Field of Signal Processing on Graphs: Extending High-Dimensional Data Analysis to Networks and Other Irregular Domains](https://doi.org/10.1109/MSP.2012.2235192) | `metadata_verified` | Undermind metadata + abstract; full-text derivation pending |
| `R02` · [A Comprehensive Survey on Graph Neural Networks](https://doi.org/10.1109/TNNLS.2020.2978386) | `metadata_and_selected_text` | Undermind metadata + abstract; official arXiv PDF selected text, §V.A PDF p7; not full-paper audit · arXiv v4, 2019-12-04; opened PDF 22 pages |
| `R03` · [Graph Neural Networks: A Review of Methods and Applications](https://doi.org/10.1016/j.aiopen.2021.01.001) | `metadata_verified` | Undermind metadata + abstract; publisher search metadata, publisher open returned 403; full text pending |
| `R04` · [Graph Neural Networks: Architectures, Stability, and Transferability](https://doi.org/10.1109/JPROC.2021.3055400) | `metadata_and_selected_text` | Undermind metadata + abstract; official arXiv PDF selected text, PDF p11 Theorems 1–2 / Eqs.(38)–(39); 20-page preprint not fully audited |
| `R05` · [Weisfeiler and Leman go Machine Learning: The Story so far](https://jmlr.org/papers/v24/22-0240.html) | `metadata_verified` | Official JMLR publication metadata; full text pending; added through official web after Undermind search quota |
| `R06` · [A Survey on Oversmoothing in Graph Neural Networks](https://arxiv.org/abs/2303.10993) | `metadata_and_selected_text` | Undermind metadata + abstract; official arXiv PDF selected text, pp2–3 Definition1 and Eqs.(2)–(4) · v1, 2023-03-20; 10-page PDF |
| `R07` · [A Survey on Graph Neural Networks for Time Series: Forecasting, Classification, Imputation, and Anomaly Detection](https://doi.org/10.1109/TPAMI.2024.3443141) | `metadata_verified` | IEEE publisher abstract/metadata and official institution PDF location; full text pending |
| `R08` · [Trustworthy Graph Neural Networks: Aspects, Methods, and Trends](https://doi.org/10.1109/JPROC.2024.3369017) | `metadata_verified` | Official institutional publication metadata and author page; full text pending |
| `R09` · [Graph Artificial Intelligence in Medicine](https://doi.org/10.1146/annurev-biodatasci-110723-024625) | `selected_text_and_figure_visual_reviewed` | 출판사 서지/초록/CC BY 4.0와 PDF 1쪽 라이선스, PDF 4–6(인쇄 348–350)의 GNN/표현 절을 읽음. Figure 1(PDF 5/인쇄 349) 전체 패널·캡션 개별 시각 검수. 전체 24쪽 정독은 아님. |
| `R10` · [Graph Transformers: A Survey](https://doi.org/10.1109/TNNLS.2025.3646122) | `metadata_and_selected_text` | Undermind metadata + abstract; official arXiv version record and HTML §III/TOC selected text · arXiv v2, 2025-12-20; 21 pages; TNNLS journal reference 2026 |
| `R11` · [Graph Learning](https://doi.org/10.1561/2000000137) | `metadata_and_selected_text` | Undermind metadata + abstract; official arXiv v2 TOC and §3.2 selected text; author/task-force publication notice · arXiv v2, 2025-11-07 |
| `R12` · [Graph Foundation Models: A Comprehensive Survey](https://arxiv.org/abs/2505.15116) | `metadata_and_selected_text` | Undermind metadata + abstract; official arXiv HTML §3 and §4.4 selected text, Fig3/Fig6 captions; not entire survey · v1, 2025-05-21 |

## 원 논문 및 리뷰 보조

| ID · 자료 | 확인 수준 | 실제 확인 범위 |
|---|---|---|
| `P01` · [Convolutional Neural Networks on Graphs with Fast Localized Spectral Filtering](https://arxiv.org/abs/1606.09375) | `metadata_verified` | Undermind metadata verified; body and figures not audited this turn |
| `P02` · [Semi-Supervised Classification with Graph Convolutional Networks](https://arxiv.org/abs/1609.02907) | `metadata_verified` | Undermind metadata verified; body and figures not audited this turn |
| `P03` · [Inductive Representation Learning on Large Graphs](https://arxiv.org/abs/1706.02216) | `metadata_verified` | Undermind metadata verified; body and figures not audited this turn |
| `P04` · [Graph Attention Networks](https://arxiv.org/abs/1710.10903) | `metadata_verified` | Undermind metadata verified; body and figures not audited this turn |
| `P05` · [Neural Message Passing for Quantum Chemistry](https://arxiv.org/abs/1704.01212) | `metadata_verified` | Undermind metadata verified; body and figures not audited this turn |
| `P06` · [Relational inductive biases, deep learning, and graph networks](https://arxiv.org/abs/1806.01261) | `metadata_verified` | Undermind metadata verified; body and figures not audited this turn |
| `P07` · [How Powerful are Graph Neural Networks?](https://arxiv.org/abs/1810.00826) | `metadata_verified` | Undermind metadata verified; body and figures not audited this turn |
| `P08` · [On the Bottleneck of Graph Neural Networks and its Practical Implications](https://arxiv.org/abs/2006.05205) | `metadata_verified` | Undermind metadata verified; body and figures not audited this turn |
| `P09` · [Recipe for a General, Powerful, Scalable Graph Transformer](https://arxiv.org/abs/2205.12454) | `metadata_verified` | Undermind metadata verified; body and figures not audited this turn |
| `P10` · [E(n) Equivariant Graph Neural Networks](https://arxiv.org/abs/2102.09844) | `metadata_verified` | Undermind metadata verified; body and figures not audited this turn |
| `P11` · [Spatial Temporal Graph Convolutional Networks for Skeleton-Based Action Recognition](https://arxiv.org/abs/1801.07455) | `metadata_verified` | Undermind metadata verified; body and figures not audited this turn |
| `P12` · [Learning to Simulate Complex Physics with Graph Networks](https://arxiv.org/abs/2002.09405) | `metadata_verified` | Undermind metadata verified; body and figures not audited this turn |
| `P13` · [Geometric Deep Learning: Grids, Groups, Graphs, Geodesics, and Gauges](https://arxiv.org/abs/2104.13478) | `metadata_verified` | Undermind metadata verified; body and figures not audited this turn |
| `S01` · [Graph Foundation Models: Challenges, Methods, and Open Questions](https://doi.org/10.1145/3711896.3736568) | `metadata_verified` | Publisher metadata + Undermind abstract |
| `S02` · [Oversmoothing, "Oversquashing", Heterophily, Long-Range, and more: Demystifying Common Beliefs in Graph Machine Learning](https://arxiv.org/abs/2505.15547) | `metadata_verified` | Undermind metadata + abstract; body pending |
| `S03` · [Over-Squashing in Graph Neural Networks: A Comprehensive survey](https://arxiv.org/abs/2308.15568) | `metadata_verified` | Undermind metadata + abstract |

## 이전 추천에서 유지한 추가 원전

| ID · 자료 | 확인 수준 | 실제 확인 범위 |
|---|---|---|
| `X-EARLY-GNN` · [The Graph Neural Network Model](https://doi.org/10.1109/TNN.2008.2005605) | `candidate_not_rechecked` | 앞선 추천에서 보존. 이번 작업에서 본문·서지 전체 재검증하지 않음; 집필 전 공식원문 확인. |
| `X-BRUNA` · [Spectral Networks and Locally Connected Networks on Graphs](https://arxiv.org/abs/1312.6203) | `candidate_not_rechecked` | 앞선 추천에서 보존. 이번 작업에서 본문·서지 전체 재검증하지 않음; 집필 전 공식원문 확인. |
| `X-GSP-OUTLOOK` · [Graph Signal Processing: History, Development, Impact, and Outlook](https://arxiv.org/abs/2303.12211) | `candidate_not_rechecked` | 앞선 추천에서 보존. 이번 작업에서 본문·서지 전체 재검증하지 않음; 집필 전 공식원문 확인. |
| `X-DIFFPOOL` · [Hierarchical Graph Representation Learning with Differentiable Pooling](https://arxiv.org/abs/1806.08804) | `candidate_not_rechecked` | 앞선 추천에서 보존. 이번 작업에서 본문·서지 전체 재검증하지 않음; 집필 전 공식원문 확인. |
| `X-SGC` · [Simplifying Graph Convolutional Networks](https://arxiv.org/abs/1902.07153) | `candidate_not_rechecked` | 앞선 추천에서 보존. 이번 작업에서 본문·서지 전체 재검증하지 않음; 집필 전 공식원문 확인. |
| `X-GCNII` · [Simple and Deep Graph Convolutional Networks](https://arxiv.org/abs/2007.02133) | `candidate_not_rechecked` | 앞선 추천에서 보존. 이번 작업에서 본문·서지 전체 재검증하지 않음; 집필 전 공식원문 확인. |
| `X-LI-SMOOTH` · [Deeper Insights into Graph Convolutional Networks for Semi-Supervised Learning](https://arxiv.org/abs/1801.07606) | `candidate_not_rechecked` | 앞선 추천에서 보존. 이번 작업에서 본문·서지 전체 재검증하지 않음; 집필 전 공식원문 확인. |
| `X-OONO` · [Graph Neural Networks Exponentially Lose Expressive Power for Node Classification](https://arxiv.org/abs/1905.10947) | `candidate_not_rechecked` | 앞선 추천에서 보존. 이번 작업에서 본문·서지 전체 재검증하지 않음; 집필 전 공식원문 확인. |
| `X-CURVATURE` · [Understanding over-squashing and bottlenecks on graphs via curvature](https://arxiv.org/abs/2111.14522) | `candidate_not_rechecked` | 앞선 추천에서 보존. 이번 작업에서 본문·서지 전체 재검증하지 않음; 집필 전 공식원문 확인. |
| `X-HETEROPHILY` · [Beyond Homophily in Graph Neural Networks: Current Limitations and Effective Designs](https://arxiv.org/abs/2006.11468) | `candidate_not_rechecked` | 앞선 추천에서 보존. 이번 작업에서 본문·서지 전체 재검증하지 않음; 집필 전 공식원문 확인. |
| `X-DESIGNSPACE` · [Design Space for Graph Neural Networks](https://arxiv.org/abs/2011.08843) | `candidate_not_rechecked` | 앞선 추천에서 보존. 이번 작업에서 본문·서지 전체 재검증하지 않음; 집필 전 공식원문 확인. |
| `X-BENCHMARK` · [Benchmarking Graph Neural Networks](https://arxiv.org/abs/2003.00982) | `candidate_not_rechecked` | 앞선 추천에서 보존. 이번 작업에서 본문·서지 전체 재검증하지 않음; 집필 전 공식원문 확인. |
| `X-GRAPHORMER` · [Do Transformers Really Perform Bad for Graph Representation?](https://arxiv.org/abs/2106.05234) | `candidate_not_rechecked` | 앞선 추천에서 보존. 이번 작업에서 본문·서지 전체 재검증하지 않음; 집필 전 공식원문 확인. |
| `X-SAN` · [Rethinking Graph Transformers with Spectral Attention](https://arxiv.org/abs/2106.03893) | `candidate_not_rechecked` | 앞선 추천에서 보존. 이번 작업에서 본문·서지 전체 재검증하지 않음; 집필 전 공식원문 확인. |
| `X-SAT` · [Structure-Aware Transformer for Graph Representation Learning](https://arxiv.org/abs/2202.03036) | `candidate_not_rechecked` | 앞선 추천에서 보존. 이번 작업에서 본문·서지 전체 재검증하지 않음; 집필 전 공식원문 확인. |
| `X-TOKENGT` · [Pure Transformers are Powerful Graph Learners](https://arxiv.org/abs/2207.02505) | `candidate_not_rechecked` | 앞선 추천에서 보존. 이번 작업에서 본문·서지 전체 재검증하지 않음; 집필 전 공식원문 확인. |
| `X-ATTENDING` · [Attending to Graph Transformers](https://arxiv.org/abs/2302.04181) | `metadata_verified` | Undermind get_paper_info로 서지·초록 확인. 본문·그림·실험 검수는 미완료. |
| `X-2SAGCN` · [Two-Stream Adaptive Graph Convolutional Networks for Skeleton-Based Action Recognition](https://arxiv.org/abs/1805.07694) | `candidate_not_rechecked` | 앞선 추천에서 보존. 이번 작업에서 본문·서지 전체 재검증하지 않음; 집필 전 공식원문 확인. |
| `X-MESHGRAPHNETS` · [Learning Mesh-Based Simulation with Graph Networks](https://arxiv.org/abs/2010.03409) | `candidate_not_rechecked` | 앞선 추천에서 보존. 이번 작업에서 본문·서지 전체 재검증하지 않음; 집필 전 공식원문 확인. |
| `X-NRI` · [Neural Relational Inference for Interacting Systems](https://arxiv.org/abs/1802.04687) | `candidate_not_rechecked` | 앞선 추천에서 보존. 이번 작업에서 본문·서지 전체 재검증하지 않음; 집필 전 공식원문 확인. |

## 2026 논문 추가 후보

| ID · 자료 | 확인 수준 | 실제 확인 범위 |
|---|---|---|
| `P-LLM-GNN-SURVEY-2026-ONLINE` · [Large language models meet graph neural networks: A survey](https://www.sciencedirect.com/science/article/pii/S0925231226027700) | `metadata_verified_fulltext_pending` | not_retrieved; publisher direct access403 or not inspected · issue 2027-01; online 2026-10-10 |
| `P-GSL-SURVEY-2026` · [A survey on graph structure learning](https://www.sciencedirect.com/science/article/abs/pii/S0925231226015122) | `metadata_verified_fulltext_pending` | not_retrieved; publisher direct access403 or not inspected · issue 2026-10-01 |
| `P-GRAPH-ATTENTION-SURVEY-2026` · [How attention is applied to graph neural networks: A comprehensive survey](https://www.sciencedirect.com/science/article/abs/pii/S1574013726000742) | `metadata_verified_fulltext_pending` | not_retrieved; publisher direct access403 or not inspected · issue 2026-08 |
| `P-UNFOLDING-GCN-2026` · [Unfolding graph convolutional networks: Architectures, use cases, and trends](https://www.sciencedirect.com/science/article/pii/S1568494626005703) | `metadata_verified_fulltext_pending` | not_retrieved; publisher direct access403 or not inspected · issue 2026-06 |
| `P-TE-STGCN-2026` · [TE-STGCN: Topology enhanced spatio-temporal graph convolutional network for skeleton-based action recognition](https://www.sciencedirect.com/science/article/pii/S1568494626002838) | `metadata_verified_fulltext_pending` | not_retrieved; publisher direct access403 or not inspected · issue 2026-05 |
| `P-REWIRING-SURVEY-2026` · [Graph Rewiring in GNNs to Mitigate Over-Squashing and Over-Smoothing: A Survey](https://ijcai.org/proceedings/2026/861) | `metadata_verified_fulltext_pending` | publisher PDF opens; metadata/page-count only inspected · issue 2026-08 |
| `P-S3GNN-2026` · [S³GNN: Efficient Global Mixing and Local Message Passing for Long-Range Graph Learning](https://proceedings.mlr.press/v306/shi26t.html) | `metadata_verified_fulltext_pending` | publisher PDF link confirmed; fetch timed out · issue 2026-07-06/2026-07-11 |
| `P-SCGFM-2026` · [Structure-Centric Graph Foundation Model via Geometric Bases](https://proceedings.mlr.press/v306/he26l.html) | `metadata_verified_fulltext_pending` | publisher PDF link confirmed; full text not retrieved · issue 2026-07-06/2026-07-11 |
| `P-GRAPHBFF-2026` · [Billion-Scale Graph Foundation Models](https://arxiv.org/abs/2602.04768v2) | `metadata_verified_fulltext_pending` | open PDF/HTML links listed; fulltext not inspected · v2 |

## 구현 및 벤치마크

| ID · 자료 | 확인 수준 | 실제 확인 범위 |
|---|---|---|
| `T-PYG` · [PyTorch Geometric](https://pytorch-geometric.readthedocs.io/) | `candidate_version_pending` | 공식 프로젝트 참고주소 보존. 설치버전·commit·API·실험은 해당 회차에서 재확인. 논문결론 근거를 대체하지 않음. |
| `T-PYG-MESSAGE` · [PyG Message Passing Tutorial](https://pytorch-geometric.readthedocs.io/en/latest/tutorial/create_gnn.html) | `candidate_version_pending` | 공식 프로젝트 참고주소 보존. 설치버전·commit·API·실험은 해당 회차에서 재확인. 논문결론 근거를 대체하지 않음. |
| `T-DGL` · [Deep Graph Library](https://www.dgl.ai/) | `candidate_version_pending` | 공식 프로젝트 참고주소 보존. 설치버전·commit·API·실험은 해당 회차에서 재확인. 논문결론 근거를 대체하지 않음. |
| `T-OGB` · [Open Graph Benchmark](https://ogb.stanford.edu/) | `candidate_version_pending` | 공식 프로젝트 참고주소 보존. 설치버전·commit·API·실험은 해당 회차에서 재확인. 논문결론 근거를 대체하지 않음. |
| `T-GRAPHGYM` · [GraphGym](https://github.com/snap-stanford/GraphGym) | `candidate_version_pending` | 공식 프로젝트 참고주소 보존. 설치버전·commit·API·실험은 해당 회차에서 재확인. 논문결론 근거를 대체하지 않음. |
| `T-GRAPHGPS` · [GraphGPS official implementation](https://github.com/rampasek/GraphGPS) | `candidate_version_pending` | 공식 프로젝트 참고주소 보존. 설치버전·commit·API·실험은 해당 회차에서 재확인. 논문결론 근거를 대체하지 않음. |
| `T-GFM-LIST` · [Awesome Foundation Models on Graphs](https://github.com/Zehong-Wang/Awesome-Foundation-Models-on-Graphs) | `candidate_version_pending` | 공식 프로젝트 참고주소 보존. 설치버전·commit·API·실험은 해당 회차에서 재확인. 논문결론 근거를 대체하지 않음. |

## 페이지·본문 위치의 기준

Stanford L1은 [68쪽 지도](./coverage/cs224w-2026-01.json)에 뷰어 쪽수와 인쇄 번호를 구분했다. 책과 논문은 출판본/저자 원고/arXiv 버전에 따라 페이지가 달라지므로 원문을 받을 때 범위를 새로 확인한다. 리뷰의 실제 읽은 locator는 [LITERATURE.md](./LITERATURE.md)를 따른다.

Hamilton 저자 PDF141쪽, Ma–Tang 저자 PDF326쪽, GDL draft는 출판된 책과 같은 페이지 체계라고 가정하지 않는다. 타이틀·목차만 확인한 신간의 내용 우수성은 아직 판단하지 않았다.

## 완료된 심층검색에서 추가한 후보

서지·초록만 확인한 네 편이다. [후속 조사 기록](./research/undermind-followup.json)에 선정 이유·주의점이 있다.

| ID | 논문 | 연결 Part | 확인 범위 |
|---|---|---|---|
| `D01` | [Interaction Networks for Learning about Objects, Relations and Physics](https://arxiv.org/abs/1612.00222) | 4, 6 | 서지·초록 확인, 원문·실험 미검수 |
| `D02` | [Weisfeiler and Leman Go Neural: Higher-order Graph Neural Networks](https://arxiv.org/abs/1810.02244) | 5 | 서지·초록 확인, 원문·실험 미검수 |
| `D03` | [GSTBench: A Benchmark Study on the Transferability of Graph Self-Supervised Learning](https://doi.org/10.1145/3746252.3761422) | 8, 9 | 서지·초록 확인, 원문·실험 미검수 |
| `D04` | [Classic GNNs are Strong Baselines: Reassessing GNNs for Node Classification](https://arxiv.org/abs/2406.08993) | 5, 7 | 서지·초록 확인, 원문·실험 미검수 |
