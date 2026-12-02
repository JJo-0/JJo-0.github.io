# GCN / GNN 연재 문헌 보강 조사

확인일: 2026-12-02 (Asia/Seoul). 이 문서는 연재에 필요한 문헌을 선정한 조사 기록이다. 전체 체계적 문헌고찰(Systematic Review) 완료를 뜻하지 않는다.

## 1. 핵심 판단

주강의의 진행 순서를 유지하고, 각 회차에서 **정의/관점은 리뷰 → 수학적 주장과 성능은 해당 원논문 → 재현은 공식 코드** 순으로 증거를 연결한다. GCN의 유도는 Shuman + ChebNet + Kipf/Welling, 모델 설계는 Wu/Zhou + MPNN/Graph Networks, 이론은 Ruiz/Morris/Rusch, 시간·공간 응용은 TPAMI 시계열 리뷰와 ST-GCN/EGNN/물리 시뮬레이션 원논문, 최신 분야는 Graph Transformer/GFM 리뷰로 보충한다.

실제 Annual Reviews 논문인 **Graph Artificial Intelligence in Medicine**도 확인했다. 출판사 원문은 2024년 5월15일 Review in Advance, 2024년8월 권호, 7:345–368이며 CC BY 4.0이다. 이는 의학 그래프 AI 리뷰이므로 도입 그림과 응용 관점의 보충으로 사용한다. GCN의 수학 이론이나 로봇 안전성의 직접 근거로 쓰지 않는다. Figure별 제3자 저작물 credit line은 별도 확인한다.

## 2. 읽기 수준과 날짜 원칙

- **metadata/abstract**: 제목·저자·DOI·초록 확인. 본문 검수 완료가 아니다.
- **selected full-text**: 특정 절/그림/식 주변 문맥만 확인. 논문 전체를 읽었다고 쓰지 않는다.
- **PDF available**: Undermind 또는 공식 원문 경로가 존재한다. PDF를 읽었다는 뜻이 아니다.
- arXiv 최초연도, 최종 개정일, online publication, 정식 권호연도를 별도 필드로 남긴다.
- 이 조사에서 Undermind `read_pdfs` 호출은 **0회**다. quota 안내 뒤 공식 arXiv/출판사/저자 사이트로 본문 일부를 확인했다.

## 3. 핵심 리뷰 12편

| ID | 자료 / 출판 | 연결 Part | 선정 이유 | 확인 수준 |
|---|---|---|---|---|
| R01 | [The Emerging Field of Signal Processing on Graphs: Extending High-Dimensional Data Analysis to Networks and Other Irregular Domains](https://doi.org/10.1109/MSP.2012.2235192) — IEEE Signal Processing Magazine 30(3):83–98; 2013 | 2, 3 | 그래프 Fourier 변환과 필터링의 개념적·수학적 기초 | Undermind metadata + abstract; full-text derivation pending |
| R02 | [A Comprehensive Survey on Graph Neural Networks](https://doi.org/10.1109/TNNLS.2020.2978386) — IEEE Transactions on Neural Networks and Learning Systems 32(1):4–24; 2021 | 1, 3, 4, 6, 8 | 기존 아키텍처 분류의 기준점: recurrent, convolutional, autoencoder, spatial-temporal | Undermind metadata + abstract; official arXiv PDF selected text, §V.A PDF p7; not full-paper audit |
| R03 | [Graph Neural Networks: A Review of Methods and Applications](https://doi.org/10.1016/j.aiopen.2021.01.001) — AI Open 1:57–81 (volume 2020; online 2021); 2020 | 1, 4, 8 | 모델 설계 과정과 응용을 함께 볼 수 있어 Wu의 분류와 보완 관계 | Undermind metadata + abstract; publisher search metadata, publisher open returned 403; full text pending |
| R04 | [Graph Neural Networks: Architectures, Stability, and Transferability](https://doi.org/10.1109/JPROC.2021.3055400) — Proceedings of the IEEE 109(5):660–682; 2021 | 2, 3, 5, 6 | 필터 구조에서 순열 등변성, 그래프 섭동 안정성, graphon 전이 가능성까지 연결 | Undermind metadata + abstract; official arXiv PDF selected text, PDF p11 Theorems 1–2 / Eqs.(38)–(39); 20-page preprint not fully audited |
| R05 | [Weisfeiler and Leman go Machine Learning: The Story so far](https://jmlr.org/papers/v24/22-0240.html) — Journal of Machine Learning Research 24(333):1–59; 2023 | 4, 5, 7 | WL 알고리즘과 GNN 표현력 연구를 종합적으로 정리 | Official JMLR publication metadata; full text pending; added through official web after Undermind search quota |
| R06 | [A Survey on Oversmoothing in Graph Neural Networks](https://arxiv.org/abs/2303.10993) — arXiv preprint; preprint 2023 | 5 | 단순 '깊어지면 모두 같아진다' 설명을 넘어서 측정 가능한 정의·지표·완화 방법을 제공 | Undermind metadata + abstract; official arXiv PDF selected text, pp2–3 Definition1 and Eqs.(2)–(4) |
| R07 | [A Survey on Graph Neural Networks for Time Series: Forecasting, Classification, Imputation, and Anomaly Detection](https://doi.org/10.1109/TPAMI.2024.3443141) — IEEE Transactions on Pattern Analysis and Machine Intelligence 46(12):10466–10485; 2024 | 6 | 시계열 예측·분류·결측치 보간·이상 탐지를 구분하여 시공간 GNN 회차를 설계 | IEEE publisher abstract/metadata and official institution PDF location; full text pending |
| R08 | [Trustworthy Graph Neural Networks: Aspects, Methods, and Trends](https://doi.org/10.1109/JPROC.2024.3369017) — Proceedings of the IEEE 112(2):97–139; 2024 | 5, 8, 9 | 강건성·설명 가능성·프라이버시·공정성 등의 평가 질문을 확장 | Official institutional publication metadata and author page; full text pending |
| R09 | [Graph Artificial Intelligence in Medicine](https://doi.org/10.1146/annurev-biodatasci-110723-024625) — Annual Review of Biomedical Data Science 7:345–368; 2024 | 1, 4, 7, 8 | 실제 Annual Reviews 논문. 그래프/메시지패싱/Transformer/다양한 그래프 형태를 응용 맥락에서 묶는 시각자료 보충 | 출판사 서지/초록/CC BY 4.0와 PDF 1쪽 라이선스, PDF 4–6(인쇄 348–350)의 GNN/표현 절을 읽음. Figure 1(PDF 5/인쇄 349) 전체 패널·캡션 개별 시각 검수. 전체 24쪽 정독은 아님. |
| R10 | [Graph Transformers: A Survey](https://doi.org/10.1109/TNNLS.2025.3646122) — IEEE Transactions on Neural Networks and Learning Systems 37(7):3052–3071, July 2026; 2026 | 7 | 위치·구조·메시지패싱·attention bias를 기준으로 Transformer 설계 차이를 정리 | Undermind metadata + abstract; official arXiv version record and HTML §III/TOC selected text |
| R11 | [Graph Learning](https://doi.org/10.1561/2000000137) — Foundations and Trends in Signal Processing; 2025 | 4, 6, 8, 9 | 확장성·시간·다중모달·생성·설명·책임성까지 연결하는 장문 종합 참고 | Undermind metadata + abstract; official arXiv v2 TOC and §3.2 selected text; author/task-force publication notice |
| R12 | [Graph Foundation Models: A Comprehensive Survey](https://arxiv.org/abs/2505.15116) — arXiv preprint (extended survey related to KDD 2025 tutorial); preprint 2025 | 9 | 특징·구조·태스크 이질성 및 backbone/pretraining/adaptation 세 축으로 최신 GFM 정리 | Undermind metadata + abstract; official arXiv HTML §3 and §4.4 selected text, Fig3/Fig6 captions; not entire survey |

### 자료별 다음 읽기와 오해 방지

#### R01 — The Emerging Field of Signal Processing on Graphs: Extending High-Dimensional Data Analysis to Networks and Other Irregular Domains

- 공개 경로: https://arxiv.org/abs/1211.0053
- Undermind cite key: Shu12
- 다음 확인 범위: Graph spectral domain, filtering, translation; exact section and equation locations must be pinned during the episode.
- 집필 주의: L=D-A와 정규화 Laplacian을 구분한다. 특정 그래프 푸리에 정의를 모든 GNN의 유일한 유도로 쓰지 않는다.
- 그림 사용: 원문 접근 가능성과 그림 재게시 권한은 별도 확인

#### R02 — A Comprehensive Survey on Graph Neural Networks

- 공개 경로: https://arxiv.org/abs/1901.00596
- Undermind cite key: Wu19
- 다음 확인 범위: §V.A Spectral-based ConvGNNs, PDF p7, Eqs.(4)–(5); ChebNet/GCN continuation must be read and mapped before use.
- 집필 주의: arXiv 날짜·DOI 등록연도·저널 권호연도를 혼동하지 않는다. 2019 범위의 분류표를 2026 최신 전체 지도로 소개하지 않는다.
- 그림 사용: 그림별 재사용 조건 확인 필요

#### R03 — Graph Neural Networks: A Review of Methods and Applications

- 공개 경로: https://arxiv.org/abs/1812.08434
- Undermind cite key: Zho18
- 다음 확인 범위: 모델 설계 pipeline, propagation, sampling, pooling, training; exact section numbers pending.
- 집필 주의: 저널 권호는 2020, 온라인 공개는 2021, 초기 preprint는 2018. 서로 다른 연도를 하나로 덮어쓰지 않는다.
- 그림 사용: 공개 preprint와 publisher version의 라이선스를 각각 확인

#### R04 — Graph Neural Networks: Architectures, Stability, and Transferability

- 공개 경로: https://arxiv.org/abs/2008.01767
- Undermind cite key: Rui20
- 다음 확인 범위: §III graph perceptron/layers; stability assumptions Definition3–4 and Theorems1–2; transferability assumptions.
- 집필 주의: graph-perturbation stability는 사람-로봇 충돌 안전성 보장과 다르다. Integral Lipschitz/relative perturbation 등 정리 가정을 생략하지 않는다.
- 그림 사용: 그림별 재사용 조건 확인 필요

#### R05 — Weisfeiler and Leman go Machine Learning: The Story so far

- 공개 경로: https://jmlr.org/papers/v24/22-0240.html
- Undermind cite key: 미등록 — quota 이후 공식 웹으로 추가
- 다음 확인 범위: 1-WL, higher-order WL, invariant/equivariant networks의 관계; figure/section pages pending.
- 집필 주의: 1-WL 표현력 한계는 비교 대상 모델/특징/그래프 설정을 명시한다. 모든 GNN의 한계로 일반화하지 않는다.
- 그림 사용: JMLR 원문 라이선스/attribution 확인 후 그림 사용

#### R06 — A Survey on Oversmoothing in Graph Neural Networks

- 공개 경로: https://arxiv.org/pdf/2303.10993
- Undermind cite key: Rus23
- 다음 확인 범위: §2 Definition1; Dirichlet-energy construction; normalized-feature version; MAD counterexample; later experiments pending.
- 집필 주의: 정규화와 연결요소, 어떤 유사도 지표를 썼는지 명시한다. oversmoothing 완화가 깊은 GNN의 성공을 충분히 보장하지 않는다.
- 그림 사용: preprint license 확인 필요

#### R07 — A Survey on Graph Neural Networks for Time Series: Forecasting, Classification, Imputation, and Anomaly Detection

- 공개 경로: https://research-repository.griffith.edu.au/server/api/core/bitstreams/54712f51-49ad-450b-8227-dba412dfdac5/content
- Undermind cite key: 미등록 — quota 이후 공식 웹으로 추가
- 다음 확인 범위: Task-oriented taxonomy; graph construction; static vs dynamic topology; full-text section locations pending.
- 집필 주의: 행동 인식과 미래 3D 관절 예측을 같은 태스크로 쓰지 않는다. subject/time split과 관측 가능성을 별도 검증한다.
- 그림 사용: 기관저장소판과 출판판의 사용 조건 확인

#### R08 — Trustworthy Graph Neural Networks: Aspects, Methods, and Trends

- 공개 경로: https://trust-agi.github.io/publication/pieee-24-zhang/
- Undermind cite key: 미등록 — quota 이후 공식 웹으로 추가
- 다음 확인 범위: Choose task-specific robustness and explanation sections; exact locations pending.
- 집필 주의: Trustworthiness의 여러 축을 로봇의 기능 안전 인증과 동치로 쓰지 않는다.
- 그림 사용: 저자 PDF의 라이선스 확인

#### R09 — Graph Artificial Intelligence in Medicine

01편에 사용한 원본 Figure 1과 읽은 범위의 후속 증거: [원본 메모](./episodes/01-source-notes.md#annual-reviews-figure-1), [자산 manifest](./episodes/01-source-assets.json).

- 공개 경로: https://www.annualreviews.org/content/journals/10.1146/annurev-biodatasci-110723-024625
- Undermind cite key: Joh24
- 다음 확인 범위: 01편에 사용한 Figure 1과 주변 설명은 확인 완료. 이후 회차에서 다른 절·그림·실험을 인용할 때 해당 원문과 개별 credit을 새로 확인한다.
- 집필 주의: 의학 응용 리뷰이므로 GCN 수학 주교재나 로봇/HRI 실험 근거로 대체하지 않는다. Undermind title alias is 'Graph AI in Medicine'; canonical publisher title used here.
- 그림 사용: CC BY 4.0 confirmed on official publisher page and PDF1. Figure 1 caption has no separate third-party credit/reuse restriction; retain attribution and note the PDF-region crop.

#### R10 — Graph Transformers: A Survey

- 공개 경로: https://arxiv.org/abs/2407.09777
- Undermind cite key: She24
- 다음 확인 범위: §III-A graph inductive biases; §III-B global/local attention; §IV taxonomy; §VI design guide; figure credit lines.
- 집필 주의: arXiv 최초 2024·개정 2025·저널 2026은 같은 계보의 다른 날짜다. Transformer가 모든 병목을 자동 해결한다고 쓰지 않는다.
- 그림 사용: arXiv v2 HTML shows CC BY 4.0; figure-level third-party sources may differ

#### R11 — Graph Learning

- 공개 경로: https://arxiv.org/abs/2507.05636
- Undermind cite key: Xia25
- 다음 확인 범위: §2 sampling/distribution; §3.1 dynamic vs §3.2 spatiotemporal; Fig3.2; §5 generation; §6 explanations; §7 responsible learning.
- 집필 주의: 긴 survey 전체를 읽었다고 표시하지 않는다. 각 회차에서 필요한 절과 인용된 원논문을 다시 확인한다.
- 그림 사용: arXiv판 라이선스·출판판 라이선스 별도 기록

#### R12 — Graph Foundation Models: A Comprehensive Survey

- 공개 경로: https://arxiv.org/html/2505.15116v1
- Undermind cite key: Wan25
- 다음 확인 범위: §3 Fig3 heterogeneity; §4.1 framework; §4.4 Fig6 adaptation; §5–7 universal/task/domain-specific; specific model claims return to original papers.
- 집필 주의: KDD 논문 'Challenges, Methods, and Open Questions'와 제목·저자·페이지가 다른 확장판이다. GFM의 범용성/zero-shot/ICL 주장은 평가 도메인을 명시한다.
- 그림 사용: arXiv license and figure credits must be verified before reproduction


## 4. 원논문 연결 13편

아래는 서지 확인과 PDF 가용성 확인을 마친 보충 논문이다. 이번 턴에서 본문 전체·실험 재현을 마친 목록이 아니다. 개별 회차 집필 시 해당 절·식·그림·부록까지 읽고 evidence map을 채운다.

| ID | 논문 | 학회 / 최초 preprint | Part | 담당 개념 |
|---|---|---|---|---|
| P01 | [Convolutional Neural Networks on Graphs with Fast Localized Spectral Filtering](https://arxiv.org/abs/1606.09375) | NeurIPS 2016; preprint 2016 | 2, 3 | Chebyshev 다항식 근사와 K-hop locality |
| P02 | [Semi-Supervised Classification with Graph Convolutional Networks](https://arxiv.org/abs/1609.02907) | ICLR 2017; preprint 2016 | 3 | 1차 근사, self-loop, 대칭 정규화, transductive 설정 |
| P03 | [Inductive Representation Learning on Large Graphs](https://arxiv.org/abs/1706.02216) | NeurIPS 2017; preprint 2017 | 4 | GraphSAGE 이웃 표본추출과 inductive 학습 |
| P04 | [Graph Attention Networks](https://arxiv.org/abs/1710.10903) | ICLR 2018; preprint 2017 | 4 | 이웃 attention과 multihead |
| P05 | [Neural Message Passing for Quantum Chemistry](https://arxiv.org/abs/1704.01212) | ICML 2017; preprint 2017 | 4 | 메시지·업데이트·readout 통합 |
| P06 | [Relational inductive biases, deep learning, and graph networks](https://arxiv.org/abs/1806.01261) | arXiv technical report; preprint 2018 | 1, 4, 6 | edge/node/global 상태와 관계적 귀납 편향 |
| P07 | [How Powerful are Graph Neural Networks?](https://arxiv.org/abs/1810.00826) | ICLR 2019; preprint 2018 | 4, 5 | GIN과 1-WL 비교, multiset aggregator |
| P08 | [On the Bottleneck of Graph Neural Networks and its Practical Implications](https://arxiv.org/abs/2006.05205) | ICLR 2021; preprint 2020 | 5 | over-squashing 원전과 task-specific 정보 병목 |
| P09 | [Recipe for a General, Powerful, Scalable Graph Transformer](https://arxiv.org/abs/2205.12454) | NeurIPS 2022; preprint 2022 | 7 | GraphGPS: local MPNN + global attention + encodings |
| P10 | [E(n) Equivariant Graph Neural Networks](https://arxiv.org/abs/2102.09844) | ICML 2021; preprint 2021 | 6 | EGNN 좌표/특징 업데이트의 등변성 가정 |
| P11 | [Spatial Temporal Graph Convolutional Networks for Skeleton-Based Action Recognition](https://arxiv.org/abs/1801.07455) | AAAI 2018; preprint 2018 | 6 | skeleton action recognition의 시공간 그래프; 미래 예측과 구분 |
| P12 | [Learning to Simulate Complex Physics with Graph Networks](https://arxiv.org/abs/2002.09405) | ICML 2020; preprint 2020 | 6 | 물리 시뮬레이션 학습과 rollout 평가 |
| P13 | [Geometric Deep Learning: Grids, Groups, Graphs, Geodesics, and Gauges](https://arxiv.org/abs/2104.13478) | arXiv monograph; preprint 2021 | 2, 5, 6, 7 | 대칭성·등변성·기하학을 묶는 종합 원고 |

## 5. 추가 후보와 PDF 요청

- **S01 [Graph Foundation Models: Challenges, Methods, and Open Questions](https://doi.org/10.1145/3711896.3736568)**: 확장 arXiv 원고(R12)는 이미 공개. 출판판과 문단/그림/페이지 비교가 필요할 때만 요청. 확인 수준: Publisher metadata + Undermind abstract.
- **S02 [Oversmoothing, "Oversquashing", Heterophily, Long-Range, and more: Demystifying Common Beliefs in Graph Machine Learning](https://arxiv.org/abs/2505.15547)**: 널리 쓰이는 보편 명제에 반례를 제시하는 비판적 읽기 후보. 실제 반례 원문 확인 전 결론 채택 금지. 확인 수준: Undermind metadata + abstract; body pending.
- **S03 [Over-Squashing in Graph Neural Networks: A Comprehensive survey](https://arxiv.org/abs/2308.15568)**: rewiring/curvature/normalization taxonomy 보조; 잘못된 arXiv 번호 2308.15523을 사용하지 않는다. 확인 수준: Undermind metadata + abstract.

**지금 사용자에게 꼭 받아야 하는 PDF는 없다.** 핵심 설계와 초반 회차는 공개 자료로 진행할 수 있다. KDD 2025 tutorial 출판판(S01)은 Undermind PDF 미확보지만, 연관 확장판 R12가 공개되어 있다. 출판판 고유 그림/페이지 비교가 필요해질 때에만 S01을 요청한다. 사용자가 PDF를 제공하더라도 공개 저장소 재배포 허가는 별도다.

## 6. Undermind 재개 정보

- Workspace: [Graph neural networks Korean research series](https://app.undermind.ai/projects/a5e94235-90bc-461a-8b86-0472d61f83f4)
- Workspace ID: `a5e94235-90bc-461a-8b86-0472d61f83f4`
- Deep search: [Graph neural networks learning foundations and frontiers](https://app.undermind.ai/projects/a5e94235-90bc-461a-8b86-0472d61f83f4?path=/Graph%20neural%20networks%20learning%20foundations%20and%20frontiers)
- Search path: `/Graph neural networks learning foundations and frontiers`
- 마지막 확인 상태: **completed**, 관련 문헌 347편. 검색은 완료됐지만 초록·서지 기반 결과이며, 347편의 원문 정독을 완료했다는 뜻은 아니다.
- 제한: root가 사용자 카드 조회에서 free usage limit을 확인했다. 신규 검색/read_pdfs가 2026-12-02 07:00 UTC(16:00 KST)까지 paused라고 안내되었다. 이 agent의 metadata 조회와 status 조회는 성공했다.
- 완료 작업: get_orientation; list_workspaces; create_workspace; inspect_folders; 2 semantic search calls; 2 bulk metadata lookup calls; 2 get_paper_info calls; 1 deep search launched; final status inspection completed (347 relevant papers; abstract/metadata-based).
- 다음 AI는 `get_orientation` → `list_workspaces` → 해당 workspace의 `inspect_deep_searches(status_only=true)`로 재개한다. 이미 시작한 검색을 중복 launch하지 않는다. 완료되었다면 결과를 R/P 목록과 대조하고 새 항목만 추가한다.
- 이후 `read_pdfs` 1차 배치 추천: R02/Wu19, R04/Rui20, R09/Joh24, R12/Wan25. 질문은 각 편의 정확한 section/figure/equation locator와 가정·한계 중심으로 묻는다.

### 실행한 deep-search goal

> I am designing a rigorous Korean graduate-level learning series on graph neural networks that connects spectral graph convolution and message passing to expressive power, optimization and information-propagation limitations, geometric and spatiotemporal reasoning, and newer graph transformers and transferable graph models. I need a coherent literature backbone whose explanations can supplement university lecture slides: influential tutorial or review treatments that organize these ideas, the primary papers behind their mathematical claims, and recent work that updates or challenges the older picture. The aim is to explain assumptions, derivations, empirical evidence and limitations clearly, with particular interest in human motion and physical multi-agent systems, while distinguishing mature results from emerging claims.

## 7. 본문/그림 확인 로그

| 자료 | 실제 확인된 위치 | 적용 목적 | 아직 하지 않은 일 |
|---|---|---|---|
| R02 Wu | official arXiv 22p PDF, §V.A PDF p7, spectral Eq.(4)–(5) 주변 | graph Fourier → spectral convolution 설명 시작점 | Cheb/GCN 이후 전체 유도 및 그림 검수 |
| R04 Ruiz | official arXiv 20p PDF, PDF p11 Theorems1–2 Eq.(38)–(39) | stability 명제의 가정·bound 확인 | 정리 증명/전이 가능성 전체와 숫자 예제 |
| R06 Rusch | official arXiv 10p PDF, pp2–3 Definition1 및 Eq.(2)–(4) | oversmoothing 정의, Dirichlet vs MAD 차이 | 후반 실험과 모든 완화책 비교 |
| R09 Johnson | PDF1 license; PDF4–6 선택 본문; PDF5/인쇄349 Figure1 전체 패널·캡션 개별 검수 | 01편 원본 Figure1·모델 유형 보충 | 이후 사용할 다른 절·그림의 개별 검수; 전체 논문 정독 아님 |
| R10 Shehzad | arXiv v2 record; HTML TOC/§III 일부 | inductive bias별 회차 조직 | 정식 출판판 페이지 및 각 방법 원논문 |
| R11 Xia | arXiv v2 TOC; §3.2, Fig3.2 caption | dynamic vs spatiotemporal 구분과 응용 지도 | 180+쪽 전체 검수, Fig 이미지 시각 확인 |
| R12 Wang | arXiv v1 HTML §3/Fig3 및 §4.4/Fig6 주변 | 이질성 세 축과 adaptation 여섯 분류 | 그림 원본 시각 검수 및 각 모델 실험 근거 |

## 8. 검증 중 발견한 서지 주의점

- `Graph Foundation Models: Challenges, Methods, and Open Questions`(KDD 2025, S01)와 `A Comprehensive Survey`(arXiv2505.15116, R12)는 연관 자료지만 같은 제목/동일한 판본이 아니다.
- `Graph Transformers: A Survey`의 arXiv는 2024년 시작, v2는 2025-12-20, 정식 TNNLS 권호는 2026년7월이다. 앞선 답변의 '2026 리뷰'를 그대로 새 연구 최초발표로 해석하면 안 된다.
- Zhou AI Open의 권호연도2020·온라인2021·preprint2018도 분리한다.
- Ruiz의 올바른 arXiv 번호는 **2008.01767**이다. 유사 번호2008.01765는 다른 논문이며 사용 금지.
- Singh over-squashing 리뷰의 확인된 arXiv는 **2308.15568**이다. 유사 번호2308.15523 사용 금지.
- 자동 집계 citation count는 순위나 품질 보증으로 쓰지 않았다. 리뷰의 선택 이유는 학습 범위와 수학적 기여, 출판 원문 가용성이다.

## 9. 앞선 최신 논문 추천의 보존

앞선 답변에 포함됐던 2026 논문 9편도 실제 서지를 추가 확인했다. [최신 논문 조사](./research/latest-papers.md)와 [전체 원본 목록](./SOURCES.md)에 보존했다. 이들 9편은 본문 전체를 읽지 않았으므로 성능·주장 검증을 완료한 필독 자료로 표기하지 않는다.

## 10. 최종 검색 상태

Undermind deep search는2026-12-02에완료됐고관련논문347편을반환했다. 결과요약은초록·메타데이터기반이다. 이수는정독한논문의수가아니며`read_pdfs`호출0회라는기록은그대로다. 상위5개결과는GCN,MPNN,ChebNet,GraphNetworks,GIN이었다. 이들은기존핵심목록에있으므로중복등록하지않았다. 다음작업자는추가후보를본문과검증조건을확인한후선별한다. [검색스냅샷](./research/undermind-search.json).

완료 후 추가 확인한 D01–D04 후보는 [후속 조사](./research/undermind-followup.json)와 SOURCES의 마지막 표에 있다. Interaction Networks, higher-order GNN, GSTBench, 강한 기존GNN기준선의 네 관점을 관련 회차에 추가했다.
