# 역사적 AI 시스템 후보 조사

조사 기준일: 2026-12-04 (Asia/Seoul). 이 문서는 역사 자료 조사와 그 확인 범위를 기록한다. 초기 조사 자료는 [프로그램·기관 개체](../ontology/systems/)와 [출처 개체](../ontology/sources/)로 변환했다. 현재 필드·관계·공개 조건의 기준은 [ontology-schema.md](../ontology-schema.md)와 [publication.json](../publication.json)이다.

## 데이터 상태

- 이 조사에 해당하는 개체는 17개다: `System` 11개, `Framework` 2개, `Model` 2개, `Organization` 2개. 선별 목록의 후보는 앞의 세 종류 15개이며 기관 2개는 참조 대상이다.
- 17개 개체 모두 `curation_status: candidate`, `publication_status: draft`, `verification_status: source_checked`다. 공개 manifest의 `publishedIds`는 비어 있다.
- `verification_status: source_checked`는 연결된 출처의 `reading_scope_ko`·`reading_scope_en`에 기록한 범위에서 자료를 확인했다는 뜻이다. 전체 논문·코드 검토 또는 재현 완료를 뜻하지 않는다. 확인일은 `source_checked_at`에 기록한다.
- 실제 설치·실행과 Jiho의 개인 검토·선정은 수행하지 않았다. `reviewed_by`, `reviewed_at`, `selection_reason_ko`·`selection_reason_en`, `published_at`을 만들어 넣지 않았다. 초기 조사에서 사용한 중첩 verification 객체는 최종 개체 문법에 사용하지 않는다.
- 설치·실행 결과, 사용자의 평가·선정 근거를 만들어 넣지 않았다.
- 연구·시험·공개·설립 사건의 `year`와 출처 개체의 출판 연도를 분리했다. EUROPA·MCC·MYCIN의 사건 단일연도는 `unknown`이다. 최종 개체의 연도는 네 자리 연도 또는 `unknown`인 한 줄 문자열이다.
- MYCIN의 1976년 자료는 책이다. 현재 연결된 저자의 원전·장별 링크 안내 페이지는 `EvidenceSource`로 분류하며, 이를 읽은 범위가 책 전체 정독을 뜻하지 않는다.
- 각 설명·연도 주석·한계·검증 질문·열람 범위는 한국어와 영어를 모두 제공한다.

## 분류상 먼저 해결한 문제

1. DARPA와 MCC는 `Organization`이다. `applied_in`, `performs`, `uses_method`, `has_architecture`, `has_role` 같은 프로그램 분류 관계를 선언하지 않았다. 개체의 저장 위치나 ID에 `system`이 포함되어 있어도 실제 종류는 `type`으로 판별한다.
2. EUROPA와 Moses는 응용 프로그램에 사용하는 프레임워크·도구이다. 각각 하나의 완성 에이전트나 고정된 학습 모델로 취급하지 않는다.
3. MIT의 SEXTANT와 NASA의 SEXTANT를 서로 다른 record로 만들었다. 사용자가 의도한 이름은 아직 확정하지 않았다.
4. DART는 군수 계획용 Dynamic Analysis and Replanning Tool이다. NASA 소행성 임무와 혼동하지 않는다.
5. Shakey와 STRIPS를 별도 record로 분리했다. 전자는 통합 로봇이고 후자는 원래의 계획 프로그램이다.
6. AlphaGo는 2016년 논문에 해당하는 버전이다. 사건 연도는 Fan Hui 대국이 열린 2015년이다. 이세돌 대국·AlphaGo Zero와 섞지 않는다.
7. GraphCast는 중기 기상 예보다. 장기 기후 전망을 동일 과업으로 등록하지 않는다.

## 후보 목록

| ID | 종류 | 표시 이름 | 사건 연도 | 출처 출판 연도 |
|---|---|---|---|---|
| [blog.system.remote-agent-ds1](../ontology/systems/blog.system.remote-agent-ds1.md) | System | Remote Agent — Deep Space 1 | 1999 | 1998, 1999 |
| [blog.system.europa-planning](../ontology/systems/blog.system.europa-planning.md) | Framework | EUROPA — 계획·스케줄링 | 미확정 | 2012, 날짜 미기재 |
| [blog.system.sextant-mit-traverse](../ontology/systems/blog.system.sextant-mit-traverse.md) | System | SEXTANT — MIT 탐사 경로 계획 | 2010 | 2010, 2011 |
| [blog.system.sextant-nasa-xnav](../ontology/systems/blog.system.sextant-nasa-xnav.md) | System | SEXTANT — NASA X선 펄서 항법 | 2017 | 2018, 2026 |
| [blog.system.dart-logistics](../ontology/systems/blog.system.dart-logistics.md) | System | DART — 동적 분석·재계획 도구 | 1990 | 1996 |
| [blog.system.darpa](../ontology/systems/blog.system.darpa.md) | Organization | DARPA — 미국 국방고등연구계획국 | 1958 | 날짜 미기재 |
| [blog.system.mcc](../ontology/systems/blog.system.mcc.md) | Organization | MCC — 마이크로일렉트로닉스·컴퓨터기술 공동연구체 | 미확정 | 날짜 미기재, 1985 |
| [blog.system.cyc](../ontology/systems/blog.system.cyc.md) | System | Cyc — 상식 지식베이스·추론 | 1984 | 1985, 1995 |
| [blog.system.dendral](../ontology/systems/blog.system.dendral.md) | System | Heuristic DENDRAL — 분자 구조 추론 | 1965 | 1970, 2000 |
| [blog.system.shakey](../ontology/systems/blog.system.shakey.md) | System | Shakey — 지각·계획·행동 로봇 | 1966 | 1984 |
| [blog.system.strips-1971](../ontology/systems/blog.system.strips-1971.md) | System | STRIPS — 1971년 계획 프로그램 | 1971 | 1971 |
| [blog.system.mycin](../ontology/systems/blog.system.mycin.md) | System | MYCIN — 의료 전문가 시스템 | 미확정 | 1976 |
| [blog.system.deep-blue](../ontology/systems/blog.system.deep-blue.md) | System | Deep Blue — 체스 탐색 시스템 | 1997 | 2002 |
| [blog.system.alphago-2016-paper](../ontology/systems/blog.system.alphago-2016-paper.md) | System | AlphaGo — 2016년 논문 버전 | 2015 | 2016, 날짜 미기재 |
| [blog.system.alphafold2](../ontology/systems/blog.system.alphafold2.md) | Model | AlphaFold2 — 단백질 구조 예측 | 2020 | 2021 |
| [blog.system.moses-smt](../ontology/systems/blog.system.moses-smt.md) | Framework | Moses — 통계적 기계번역 도구 | 2007 | 2007 |
| [blog.system.graphcast](../ontology/systems/blog.system.graphcast.md) | Model | GraphCast — 중기 전 지구 기상 예보 | 2022 | 2022, 2023 |

## 원전으로 확인한 성취·한계 연결

| 연결할 문제 | 근거가 있는 사례와 시점 | 다음 조사에서 확인할 사항 |
|---|---|---|
| 전문성과 과업 간 전이 | DENDRAL 1970: 분자 계열에 따른 성능 차이를 저자들이 구분 | 현대 모델의 전이 문제와 이어 붙일 최신 근거 |
| 상식·지식 획득·취약성 | Cyc 1985: 프로젝트가 극복하려는 병목으로 명시 | 후속 판본에서 개선된 부분과 여전히 남은 부분 |
| 계획과 실행의 신뢰성 | Remote Agent 1999: 실제 비행 시험에서 타이밍 버그와 중단·재개 | 계획 유효성, 구현 오류, 진단 모델 범위의 별도 검증 |
| 비용 모델과 현실의 차이 | MIT SEXTANT 2011: 시간·에너지 예측과 현장 결과 차이 | 다른 지형·표본·장비에서의 후속 검증 |
| 표현력과 탐색 효율 | EUROPA 2012: 휴리스틱·추론 등의 향후 개선 항목 | 현행 버전·후속 연구에서의 해결 여부 |
| 입력·구조의 범위 | AlphaFold2 2021: MSA와 사슬 접촉에 관한 제한 | 대상 단백질과 정확한 모델 버전별 적용 범위 |

오래된 논문의 한계는 당시의 관찰이다. 이를 2026년에도 동일하게 미해결이라고 표시하려면 현대 근거가 추가로 필요하다. 현재 출처의 `year`는 출판 시점, `source_checked_at`은 자료 확인 시점을 뜻하며, 확인일을 실패가 다시 관찰된 날짜로 바꾸지 않는다. 최초 관찰·후속 근거·판단 기준 시점을 더 세분하는 기능은 별도의 스키마 확장 후 기록한다.

## 현재 선언된 관계와 후속 검토

다음 관계는 현재 개체 파일에 명시적으로 선언되어 생성 그래프의 `declared` 관계로 들어 있다. 첫 두 행은 역사적 대상 사이의 관계이며 마지막 행은 시스템과 방법 개념의 관계다.

| 주체 | 현재 relation | 대상 | 범위 |
|---|---|---|---|
| `blog.system.cyc` | `developed_by` | `blog.system.mcc` | 초기 MCC 프로젝트에 한정; 현재 제품 소유 관계를 뜻하지 않음 |
| `blog.system.shakey` | `has_component` | `blog.system.strips-1971` | 원래 연구 시스템과 계획 구성요소 |
| `blog.system.alphago-2016-paper` | `uses_method` | `blog.method.deep-learning`, `blog.method.supervised-learning`, `blog.method.reinforcement-learning`, `blog.method.search` | 단일 배타적 분류 대신 여러 기법을 각각 연결 |

Shakey·DART와 DARPA의 구체적인 지원 관계는 후속 확인 대상이며 현재 `funded_by` 관계로 선언하지 않았다. 확인한 범위와 기관의 정확한 역할을 근거에 연결한 뒤 추가한다. MIT SEXTANT와 NASA SEXTANT는 별도 ID와 설명으로 구분하며 동등성·동명이인 관계를 선언하지 않았다. 초기 조사에서 제안했던 `originatedAt`, `sponsoredBy`, `distinctFrom` 등의 이름은 현재 허용 relation이 아니므로 그대로 추가하지 않는다.

## 현재 후보에 선언된 facet

아래는 전체 개념 사전이 아니라 이 조사에 해당하는 프로그램 15개가 직접 연결한 개념이다. 마지막 열은 ID의 접미사이며, 관계에는 prefix를 포함한 전체 ID를 사용한다.

| facet | relation / ID prefix | 현재 선언된 개념의 접미사 |
|---|---|---|
| `method` | `uses_method` / `blog.method.` | `certainty-factors`, `classical-planning`, `constraint-planning`, `deep-learning`, `heuristic-evaluation`, `knowledge-representation`, `machine-learning`, `optimization`, `probabilistic-inference`, `reinforcement-learning`, `search`, `state-estimation`, `supervised-learning`, `symbolic-reasoning` |
| `domain` | `applied_in` / `blog.domain.` | `aerospace`, `bioscience`, `chemistry`, `defense`, `games`, `healthcare`, `language`, `logistics`, `research-infrastructure`, `robotics`, `weather` |
| `task` | `performs` / `blog.task.` | `commonsense-reasoning`, `constraint-validation`, `cost-estimation`, `execution-monitoring`, `explanation`, `fault-diagnosis`, `feasibility-analysis`, `game-playing`, `goal-directed-search`, `hypothesis-generation`, `knowledge-integration`, `localization`, `machine-translation`, `medical-consultation`, `mission-planning`, `move-selection`, `navigation`, `object-manipulation`, `path-planning`, `perception`, `planning`, `protein-structure-prediction`, `replanning`, `scheduling`, `scientific-inference`, `state-estimation`, `task-planning`, `weather-forecasting` |
| `architecture` | `has_architecture` / `blog.architecture.` | `expert-system`, `graph-neural-network`, `hybrid-system`, `knowledge-based-system`, `neural-network`, `neural-search-system`, `robotic-system`, `search-system` |
| `role` | `has_role` / `blog.role.` | `agent`, `decision-support`, `planner` |

신경망·GNN은 구조 축의 `blog.architecture.neural-network`·`blog.architecture.graph-neural-network`, 에이전트는 역할 축의 `blog.role.agent`로 연결한다. 심층학습·기계학습은 방법 축에 남으며 `broader`는 같은 facet 안에서만 사용한다. `certainty-factors`는 보정된 확률이라는 뜻이 아니다. `blog.method.state-estimation`과 `blog.task.state-estimation`은 같은 접미사를 사용해도 서로 다른 개체다. `toolkit` 같은 초기 조사 표현은 종류 또는 설명에 반영했으며 현재 구조 개념 ID로 선언하지 않았다.

## 출처와 실제 열람 범위

아래 링크는 장기 참조용 원출처다. 각 출처의 최종 개체 ID는 `blog.source.` prefix를 사용하며 실제 열람 범위는 출처 Markdown의 `reading_scope_ko`·`reading_scope_en`에 기록되어 있다. 이 보고서의 설명이 그 범위를 전체 정독이나 실행 재현으로 넓히지 않는다.

### Remote Agent — Deep Space 1 (`blog.system.remote-agent-ds1`)

연도: Deep Space 1 비행 실증은 1999년 5월 17–21일이다. 대표 구조 논문은 1998년이며 실증 연도와 구분한다.

- [blog.source.remote-agent-architecture-1998](../ontology/sources/blog.source.remote-agent-architecture-1998.md) — [Remote Agent: To Boldly Go Where No AI System Has Gone Before](https://people.csail.mit.edu/williams/Web%20site/abstracts/aij98-abstract.html) (1998; Publication). 열람 범위: 저자 페이지의 서지정보와 초록을 확인했다. 논문 전체·부록을 읽은 상태는 아니다.
- [blog.source.remote-agent-flight-1999](../ontology/sources/blog.source.remote-agent-flight-1999.md) — [Remote Agent Experiment Meets All Objectives](https://www.jpl.nasa.gov/news/remote-agent-experiment-meets-all-objectives/) (1999; EvidenceSource). 열람 범위: JPL 기사에서 실증 날짜, 타이밍 버그, 중단·재개, 고장 주입 결과를 확인했다.

### EUROPA — 계획·스케줄링 (`blog.system.europa-planning`)

연도: 확인한 2012년 논문은 EUROPA v2.6을 설명한다. 2012년을 최초 개발·배포 연도로 사용하지 않는다.

- [blog.source.europa-platform-2012](../ontology/sources/blog.source.europa-platform-2012.md) — [EUROPA: A Platform for AI Planning, Scheduling, Constraint Programming, and Optimization](https://icaps12.icaps-conference.org/ickeps/ICKEPS2012-EUROPA.pdf) (2012; Publication). 열람 범위: 초록·서론·결론을 확인했다. v2.6, 프레임워크 구성, 당시 개선 과제를 확인했으며 전체 구현을 검토하지 않았다.
- [blog.source.europa-nasa-repository](../ontology/sources/blog.source.europa-nasa-repository.md) — [NASA EUROPA repository and README](https://github.com/nasa/europa) (날짜 미기재; EvidenceSource). 열람 범위: 공식 저장소 README에서 역할과 NASA Open Source Agreement 표시를 확인했다. 설치·실행은 하지 않았다.

### SEXTANT — MIT 탐사 경로 계획 (`blog.system.sextant-mit-traverse`)

연도: 2010년 MIT 학위논문과 2011년 7월 평가 논문을 확인했다. 2010년은 확인된 연구 공개 시점이며 최초 구현일은 별도 확인이 필요하다.

- [blog.source.sextant-mit-thesis-2010](../ontology/sources/blog.source.sextant-mit-thesis-2010.md) — [An Integrated Traverse Planner and Analysis Tool for Future Lunar Surface Exploration](https://dspace.mit.edu/entities/publication/2a7eeac5-5ecd-427e-848f-6e1077196850) (2010; Publication). 열람 범위: MIT 저장소의 저자·연도·초록·학위논문 설명을 확인했다. 168쪽 논문 전체를 읽지는 않았다.
- [blog.source.sextant-mit-evaluation-2011](../ontology/sources/blog.source.sextant-mit-evaluation-2011.md) — [Evaluation of a Surface Exploration Traverse Analysis and Navigation Tool](https://dspace.mit.edu/entities/publication/8b6e5f1d-fd8e-4827-9817-6ca06f556138) (2011; Publication). 열람 범위: MIT의 서지정보와 최종 저자원고 표시, 초록을 확인하고 저자 보존 PDF의 도구 설명·결과·한계 절을 읽었다. DOI: 10.2514/6.2011-5181.

### SEXTANT — NASA X선 펄서 항법 (`blog.system.sextant-nasa-xnav`)

연도: 우주 실증은 2017년 11월 9일 시작했으며 NASA 발표는 2018년 1월, 추가 결과 논문은 2018년 5월이다.

- [blog.source.sextant-nasa-demonstration-2018](../ontology/sources/blog.source.sextant-nasa-demonstration-2018.md) — [NASA Team First to Demonstrate X-ray Navigation in Space](https://www.nasa.gov/centers-and-facilities/goddard/nasa-team-first-to-demonstrate-x-ray-navigation-in-space/) (2018; EvidenceSource). 열람 범위: NASA 기사에서 2017년 실증 시점, 사용 관측, 항법 실증의 범위를 확인했다.
- [blog.source.sextant-nasa-results-2018](../ontology/sources/blog.source.sextant-nasa-results-2018.md) — [SEXTANT X-Ray Pulsar Navigation Demonstration: Additional On-Orbit Results](https://ntrs.nasa.gov/citations/20180003358) (2018; Publication). 열람 범위: NASA NTRS 서지정보와 초록을 확인했다. 논문 전체의 수식과 평가 데이터는 아직 검토하지 않았다.
- [blog.source.geons-capability-2026](../ontology/sources/blog.source.geons-capability-2026.md) — [Goddard Enhanced Onboard Navigation System (GEONS)](https://etd.gsfc.nasa.gov/capabilities/capabilities-listing/geons/) (2026; EvidenceSource). 열람 범위: 2026년 4월 27일 갱신된 공식 설명에서 UD-factorized EKF 구조와 SEXTANT 사용 관계를 확인했다.

### DART — 동적 분석·재계획 도구 (`blog.system.dart-logistics`)

연도: 1996년 논문은 1990년 11월 시연 직후 현장 배치를 명시한다. 흔히 언급되는 1991년 걸프전 사용과 최초 배치 시점을 구분한다.

- [blog.source.dart-arpi-1996](../ontology/sources/blog.source.dart-arpi-1996.md) — [Demonstrating the Operational Feasibility of New Technologies: The ARPI IFDs](https://cdn.aaai.org/ARPI/1996/ARPI96-004.pdf) (1996; Publication). 열람 범위: 서론과 PDF 2–3쪽의 DART 설명·표·운영 배치 날짜를 확인했다. 글에는 1995년 IEEE Expert에 처음 실린 자료를 바탕으로 했다고 명시되어 있다.

### DARPA — 미국 국방고등연구계획국 (`blog.system.darpa`)

연도: ARPA/DARPA의 설립 연도 1958을 사용한다. 지원한 개별 프로그램과 소프트웨어의 개발 연도는 별도다.

- [blog.source.darpa-official-timeline](../ontology/sources/blog.source.darpa-official-timeline.md) — [DARPA Innovation Timeline](https://www.darpa.mil/about/innovation-timeline) (날짜 미기재; EvidenceSource). 열람 범위: 공식 연표 소개에서 1958년부터의 기관 역사와 연구지원 역할을 확인했다. 모든 연표 항목을 열람한 것은 아니다.

### MCC — 마이크로일렉트로닉스·컴퓨터기술 공동연구체 (`blog.system.mcc`)

연도: 1982–1983년 유치·입지선정 기록과 1985년 MCC 기술보고서를 확인했다. 창립·법인 설립·연구 시작을 하나의 사건 연도로 합치지 않았다.

- [blog.source.mcc-recruitment-archive](../ontology/sources/blog.source.mcc-recruitment-archive.md) — [Microelectronics and Computer Technology Corporation Recruitment Records: An Inventory of the Collection](https://txarchives.org/aushc/finding_aids/00696.xml) (날짜 미기재; EvidenceSource). 열람 범위: 기록보관소의 검색 색인에 나타난 수집 범위 설명과 1982–1983년을 확인했다. 원문 페이지의 본문 추출은 실패했으므로 전체 열람으로 표시하지 않는다.
- [blog.source.mcc-cyc-report-1985](../ontology/sources/blog.source.mcc-cyc-report-1985.md) — [CYC: Using Common Sense Knowledge to Overcome Brittleness and Knowledge Acquisition Bottlenecks — MCC Nonproprietary Technical Report AI-055-85](https://iiif.library.cmu.edu/file/Newell_box00075_fld05343_doc0005/Newell_box00075_fld05343_doc0005.pdf) (1985; Publication). 열람 범위: 보고서 표지·서론에서 MCC의 정식 명칭, 저자 소속, Cyc 프로젝트 관계를 확인했다.

### Cyc — 상식 지식베이스·추론 (`blog.system.cyc`)

연도: 1995년 저자 논문이 1984년부터의 프로젝트 작업을 설명한다. 1985년 원논문과 1995년 회고의 출판 연도는 별도로 기록한다.

- [blog.source.cyc-aimag-1985](../ontology/sources/blog.source.cyc-aimag-1985.md) — [CYC: Using Common Sense Knowledge to Overcome Brittleness and Knowledge Acquisition Bottlenecks](https://onlinelibrary.wiley.com/doi/abs/10.1609/aimag.v6i4.510) (1985; Publication). 열람 범위: 출판사 서지정보와 초록, 별도 MCC 기술보고서의 서론을 확인했다. 전체 지식베이스나 추론기를 검토하지 않았다.
- [blog.source.cyc-cacm-1995](../ontology/sources/blog.source.cyc-cacm-1995.md) — [CYC: A Large-Scale Investment in Knowledge Infrastructure](https://sites.cc.gatech.edu/fac/Charles.Isbell/classes/reading/papers/lenat95cyc.pdf) (1995; Publication). 열람 범위: 첫 부분에서 1984년 시작, 명시적 상식 지식과 추론의 목적을 확인했다. DOI: 10.1145/219717.219745.

### Heuristic DENDRAL — 분자 구조 추론 (`blog.system.dendral`)

연도: 공동 연구자 회고의 1965년 협업 시작을 사용한다. Heuristic DENDRAL의 대표 기술보고서는 1970년이다.

- [blog.source.dendral-generality-1970](../ontology/sources/blog.source.dendral-generality-1970.md) — [On Generality and Problem Solving: A Case Study Using the DENDRAL Program](https://ntrs.nasa.gov/api/citations/19710028679/downloads/19710028679.pdf) (1970; Publication). 열람 범위: 표지·초록·서론에서 연구 목적, 전문성과 일반성의 구분, 분자 계열별 성능 제한을 확인했다.
- [blog.source.dendral-origin-retrospective-2000](../ontology/sources/blog.source.dendral-origin-retrospective-2000.md) — [Presentation of the Morris F. Collen Award to Joshua Lederberg, PhD](https://pmc.ncbi.nlm.nih.gov/articles/PMC61437/) (2000; Publication). 열람 범위: 공동 연구자 Edward Feigenbaum의 회고에서 1965년 협업 시작과 생성·검사 접근의 설명을 확인했다.

### Shakey — 지각·계획·행동 로봇 (`blog.system.shakey`)

연도: SRI가 기록한 연구 기간은 1966–1972년이다. 확인한 종합 기술보고서는 1984년이다.

- [blog.source.shakey-report-1984](../ontology/sources/blog.source.shakey-report-1984.md) — [Shakey the Robot](https://www.sri.com/publication/artificial-intelligence-pubs/shakey-the-robot-pub/) (1984; Publication). 열람 범위: SRI의 서지정보·초록과 연결된 보고서 서론을 확인했다. 연구 기간과 제한된 지각·계획 범위를 확인했으며 보고서 전체를 읽지는 않았다.

### STRIPS — 1971년 계획 프로그램 (`blog.system.strips-1971`)

연도: 1971년 IJCAI 발표와 Artificial Intelligence 논문에서 설명한 원래 계획 프로그램을 가리킨다. 이후 STRIPS식 표현 일반과 구분한다.

- [blog.source.strips-paper-1971](../ontology/sources/blog.source.strips-paper-1971.md) — [STRIPS: A New Approach to the Application of Theorem Proving to Problem Solving](https://ai.stanford.edu/users/nilsson/OnlinePubs-Nils/PublishedPapers/strips.pdf) (1971; Publication). 열람 범위: 논문 초록·서론과 계획 연산자/실제 행동을 구분하는 첫 두 쪽의 설명을 확인했다.

### MYCIN — 의료 전문가 시스템 (`blog.system.mycin`)

연도: 1970년대 연구 시스템이며 확인한 원전은 Shortliffe의 1976년 저서다. 최초 구현 연도는 이번 자료 범위에서 단일값으로 확정하지 않았다.

- [blog.source.mycin-book-1976](../ontology/sources/blog.source.mycin-book-1976.md) — [Computer-Based Medical Consultations: MYCIN](https://www.shortliffe.net/Shortliffe-1976/MYCIN%20thesis%20Book.htm) (1976; EvidenceSource). 열람 범위: 저자의 원전 안내에서 서지정보, 규칙 기반 접근, 확신도, 장 구성을 확인했다. 1장·4장 PDF 접근은 실패해 해당 장 전체를 읽지 못했다.

### Deep Blue — 체스 탐색 시스템 (`blog.system.deep-blue`)

연도: 1997년 Kasparov와의 6경기 대국 결과를 사건으로 기록한다. 대표 시스템 논문은 2002년에 출판되었다.

- [blog.source.deep-blue-paper-2002](../ontology/sources/blog.source.deep-blue-paper-2002.md) — [Deep Blue](https://research.ibm.com/publications/deep-blue) (2002; Publication). 열람 범위: IBM Research 서지정보와 저자 초록에서 1997년 대국, 설계 요소와 논문 범위를 확인했다. 본문 전체를 읽지는 않았다.

### AlphaGo — 2016년 논문 버전 (`blog.system.alphago-2016-paper`)

연도: 이 항목의 평가 사건은 2015년 10월 5–9일 Fan Hui와의 대국이다. 2016년 1월 Nature 논문, 이후 이세돌 대국, AlphaGo Zero는 서로 구분한다.

- [blog.source.alphago-nature-2016](../ontology/sources/blog.source.alphago-nature-2016.md) — [Mastering the Game of Go with Deep Neural Networks and Tree Search](https://www.nature.com/articles/nature16961) (2016; Publication). 열람 범위: 논문 서지정보·초록·평가 설명과 저자 보존 PDF의 Fan Hui 대국 날짜를 확인했다. 모든 수식·부록을 검토하지는 않았다.
- [blog.source.alphago-official-history](../ontology/sources/blog.source.alphago-official-history.md) — [AlphaGo — Google DeepMind](https://deepmind.google/research/alphago/) (날짜 미기재; EvidenceSource). 열람 범위: 공식 연구 소개에서 2015년 10월 Fan Hui 대국과 신경망·탐색을 결합한 접근을 확인했다.

### AlphaFold2 — 단백질 구조 예측 (`blog.system.alphafold2`)

연도: CASP14 참가·평가는 2020년 5–7월이며 대표 논문은 2021년 7월 15일 공개되었다. AlphaFold의 다른 버전과 분리한다.

- [blog.source.alphafold2-nature-2021](../ontology/sources/blog.source.alphafold2-nature-2021.md) — [Highly Accurate Protein Structure Prediction with AlphaFold](https://www.nature.com/articles/s41586-021-03819-2) (2021; Publication). 열람 범위: 초록·서론의 CASP14 시점, 모델 설명, MSA depth and cross-chain contacts 절을 확인했다. 모든 부록·코드·구조 데이터를 검토하지 않았다.

### Moses — 통계적 기계번역 도구 (`blog.system.moses-smt`)

연도: 2007년 6월 ACL의 도구 공개·소개 논문을 확인했다. 2007년을 모든 구성요소의 발명 연도로 해석하지 않는다.

- [blog.source.moses-acl-2007](../ontology/sources/blog.source.moses-acl-2007.md) — [Moses: Open Source Toolkit for Statistical Machine Translation](https://aclanthology.org/P07-2045/) (2007; Publication). 열람 범위: ACL Anthology 서지정보와 논문 PDF의 초록·도입부·주요 기능 설명을 확인했다. 소스코드를 실행하지 않았다.

### GraphCast — 중기 전 지구 기상 예보 (`blog.system.graphcast`)

연도: 사전공개 논문은 2022년 12월 24일 제출되었고 Science 논문은 2023년이다. 최초 운영 배포일을 의미하지 않는다.

- [blog.source.graphcast-preprint-2022](../ontology/sources/blog.source.graphcast-preprint-2022.md) — [GraphCast: Learning Skillful Medium-Range Global Weather Forecasting](https://arxiv.org/abs/2212.12794) (2022; Publication). 열람 범위: 저자 arXiv 페이지의 제출·수정 날짜, 초록, 코드·가중치 링크를 확인했다. 본문 전체와 코드는 검토하지 않았다. Science 출판 DOI: 10.1126/science.adi2336.
- [blog.source.graphcast-official-description-2023](../ontology/sources/blog.source.graphcast-official-description-2023.md) — [GraphCast: AI Model for Faster and More Accurate Global Weather Forecasting](https://deepmind.google/blog/graphcast-ai-model-for-faster-and-more-accurate-global-weather-forecasting/) (2023; EvidenceSource). 열람 범위: 개발팀의 공식 설명에서 그래프 신경망 구조, 재분석 자료 학습, 중기 예보 과업을 확인했다. 구현 코드의 재현은 수행하지 않았다.

## 추가 확인과 보류

- MCC 기록보관소의 원문 페이지 본문 추출은 실패했다. 색인에 있는 기록 범위와 별도 MCC 원본 보고서를 확인한 수준이다.
- MYCIN의 1장·4장 PDF는 도구 접근에 실패했다. 저자의 책 소개와 장 구성까지만 확인했다고 기록했다.
- AlphaGo Nature 페이지는 한 차례 직접 열기에 실패했으나 이후 검색으로 논문 초록·서지·평가 부분과 저자 보존 PDF의 대국 날짜를 확인했다.
- GraphCast의 Science 페이지는 쿠키 화면으로 돌아왔다. arXiv 저자 제출본과 개발팀의 공식 설명으로 과업·구조·연도를 확인했다.
- 특정 시스템을 사용자가 선택한 우수 프로그램으로 게시하거나, 실제 설치·실행 가능하다고 확인한 결과는 없다.
- 공개 시에는 사용자 검토 기록과 선별 근거가 있는 항목만 선별 컬렉션에 넣어야 한다. 조사 후보와 선택 완료를 구분한다.

## 파일 검증 범위

현재 구조 검증은 [온톨로지 계약](../ontology-schema.md)에 따라 개체 ID·허용 `type`·한영 필드·`source_url`, 관계의 종류와 대상, 분류 축, 날짜 문자열, 선정·공개 조건과 생성 그래프 일치를 확인한다. 이 보고서에 포함된 17개 대상은 후보/초안이며 프로그램 설치나 성능 재현 시험은 수행하지 않았다. 블로그의 생성·화면 검사 결과는 [마스터 기록](../README.md)의 검증 절에서 관리한다.
