# Programs · Research · 혜택·위험 · 지능 판단 — 마스터 설계와 재개 기록

기준일: **2026-12-04 KST**. 담당: Jiho의 검토를 돕는 편집 작업. 현재 상태: **구현 초안 / 프로그램 개인 선정 대기**. 검토 PR: [#264](https://github.com/JJo-0/JJo-0.github.io/pull/264).

이 문서는 다음 AI가 사용자 의도, 분류 기준, 원출처, 공개 조건, 검증 상태와 다음 작업을 한곳에서 확인하기 위한 시작점이다. 실제 원본은 `ontology/`의 개체 Markdown과 `publication.json`이며 사이트는 그 자료에서 생성한 정적 그래프를 사용한다.

## 1. 사용자 의도와 이번 범위

사용자는 News 옆에 자신이 직접 확인하고 선별한 우수 프로그램을 쌓으려 한다. 현대 신경망만 다루지 않고 고전 지식 기반 시스템, 자율 계획, 확률 추론, 학습 모델, 복합 시스템, 하네스와 에이전트를 함께 다룬다. 로봇·차량·우주·언어·음성·추천·게임·영상·의료·기상·기후와 그 밖의 분야를 수용한다.

선별 권한은 Jiho에게 있다. 원출처를 찾았다는 이유로 프로그램을 `selected` 또는 `published`로 바꾸지 않는다. 기존 글에 등장했거나 역사적으로 유명하다는 사실도 개인 선정 기록을 대신하지 않는다.

이번 구현은 다음을 제공한다.

- News 바로 옆의 `Programs`, 한국어 canonical `/programs`, 영어 `/en/programs/`.
- 검색, 적용 분야·과업·방법 필터, 원출처·한계·검토 질문을 가진 프로그램 카드.
- 개발 미리보기에서만 보여 주는 조사 후보. 정식 산출물은 승인된 목록만 표시한다.
- Research의 전체 연재·중복 글 목록을 연구 질문·출발 문헌·검증 계획·최대 3개 관련 Writing 링크로 변경.
- 기존 Research의 네 anchor, 관련 Writing 지도, 렌더러·모션 계약 보존.
- 홈과 Programs 하단의 8개 능력별 지능 판단 UI. 초기 개인 평가 기록은 **0개, 모두 미평가**.
- Onto_base 그래프 생성기를 사용한 블로그 전용 개체·관계 생성, 오프라인 검사, CI 연결.
- 프로그램·모델·프레임워크 후보 15개, 기관 참조 2개, 추적 질문 16개, 출처 79개. 문헌·공식 자료의 열람 범위를 각각 기록한다.
- Programs의 지능 판단 바로 앞에 혜택·위험·영향받는 사람을 연결한 26개 문헌 검토 주제. 검색과 영향 영역·위험 유형·당사자 필터를 제공한다.
- 혜택·위험 각각의 출처와 근거 수준, 읽은 범위, 사용 조건, 후속 질문. Research와 지능 판단에서도 연결한다.

## 2. 메뉴의 역할

| 메뉴 | 1차 객체 | 독자가 하는 일 | 연결 방식 |
|---|---|---|---|
| Research | 연구 질문·문헌·검증 계획 | 어떤 질문을 어떤 근거와 실험으로 다룰지 읽기 | 관련 해설만 Writing으로 연결 |
| Writing | Jiho의 글·강의 해설·연재 | 원자료와 설명을 학습 순서대로 읽기 | 기존 글·URL·연재 모두 유지 |
| News | 날짜가 있는 사건 | 무엇이 언제 바뀌었는지 확인 | 원논문·프로그램의 해당 판본과 연결 |
| Programs | 선별한 실제 시스템·모델·프레임워크 | 구조·사용 조건·한계·선정 이유를 비교 | 원논문, 적용 분야, 과업, 방법, 기관 연결 |

Research에서 모든 Writing 글을 반복하지 않는다. 공개된 연구 성과, 다른 연구자의 논문, 앞으로 검토할 질문도 서로 구별한다. 이번 Research의 출발 문헌은 타인의 연구이며, Jiho의 실험 성과로 표시하지 않는다.

## 3. 분류 축

| 축 | 질문 | 초기 예시 |
|---|---|---|
| 객체 종류 | 이것은 무엇인가? | System, Model, Framework, Organization, Publication, EvidenceSource |
| 적용 분야 | 어디에 쓰이는가? | 로봇, 차량·교통, 항공우주, 물류, 제조, 의료, 언어 서비스, 게임, 생명과학, 화학, 재료·반도체, 기상, 기후, 에너지, 농업·생태, 금융, 상거래, 교육, 법률·행정, 보안, 소프트웨어, 음악·미디어, 연구 기반시설 |
| 수행 과업 | 무엇을 하는가? | 번역, 음성 인식, 추천, 이미지 이해, 계획, 일정 수립, 제어, 진단, 구조 예측, 정리 증명, 정보 검색 |
| 학습·추론 방법 | 어떻게 해결하는가? | 기호 추론, 지식 표현, 탐색, 제약 기반 계획, 확률 추론, 상태 추정, 기계학습, 심층 학습, 강화학습, 최적화, 인과 추론 |
| 모델·시스템 구조 | 어떤 구성인가? | 신경망, GNN, Transformer, 확률 그래프, 지식 기반 시스템, 신경망·탐색 결합, 여러 구성요소를 결합한 시스템 |
| 실행 역할 | 전체 작업에서 어떤 역할인가? | 에이전트, 계획기, 의사결정 지원, 실행 하네스, 평가 하네스, 검증기 |
| 데이터·자원 조건 | 어떤 조건에서 작동하는가? | 대규모/소량 데이터, 스트리밍, 실시간 제약, 온라인 갱신, 제한된 연산 자원 |
| 시대·판본·근거·선정 | 언제의 무엇을 어떻게 확인했는가? | 사건 연도, 논문 연도, 판본, 확인 범위, 검토일, 선정 이유 |

기계 번역·음성 인식·추천·게임 플레이·이미지 이해는 주로 **과업**이다. 로봇·의료·항공우주 같은 적용 분야와 별도 축에 둔다. 연구 질문에는 별도의 `research_area` 개념을 사용한다. 예를 들어 지속 학습은 응용 산업 분류가 아니라 연구 주제다.

심층 학습은 기계학습의 하위 방법으로 연결한다. 신경망은 구조 축에 둔다. ML 필터는 DL·지도학습·강화학습의 `broader` 관계를 따라 포함한다. 확률 추론과 학습·신경망은 한 시스템에 함께 들어갈 수 있다. 빅데이터는 방법과 다른 데이터·자원 조건으로 관리한다. 모든 복합 시스템을 신경기호 시스템으로 부르지 않는다.

개념 모델 참고: [W3C SKOS, 2009](https://www.w3.org/TR/skos-reference/), [RDF 1.1, 2014](https://www.w3.org/TR/rdf11-concepts/), [Deep Learning, Chapter 1, 2016](https://www.deeplearningbook.org/contents/intro.html). 현재 구현은 typed property graph이며 RDF/OWL 추론기나 SHACL 준수 구현을 주장하지 않는다.

## 4. Onto_base 연동

확인한 기반은 `JJo-0/Onto_base` commit `f13398cb2ad0786167105e47c8131a1e62e11138`이다. 기존의 **개체당 Markdown 한 파일 + YAML frontmatter + typed relations** 형식을 사용한다.

생성기는 그 저장소의 `tools/build_graph.py`, Git blob `730712559f9495a9b31ccc97edcc6c71a501bc0c`를 정확히 검증한 뒤 실행한다. `build(root=...)`에 전달하는 경로는 이 저장소의 `docs/programs/ontology/`다. 기반 저장소의 모델 운영·Lesson·Experience·Resource graph를 공개 데이터로 복사하지 않는다.

주요 파일:

| 위치 | 역할 |
|---|---|
| `ontology/` | 블로그용 원본 개체. `blog.` namespace |
| `publication.json` | Jiho가 선정 후 공개하기로 결정한 program ID 목록 |
| `../../spaceship-ui/scripts/program-catalogue.py` | 정확한 기반 생성기 사용, 스키마·관계·공개 조건 검증 |
| `../../spaceship-ui/scripts/program-catalogue.test.py` | 손상·혼동·무승인 공개 방지 회귀검사 |
| `../../spaceship-ui/src/data/programs.generated.json` | 버전 관리하는 정적 그래프. 직접 편집 금지 |
| `../../spaceship-ui/src/lib/programs.ts` | 필터, 공개 여부, 공개 그래프 projection |
| `/programs/graph.json` | 정식 선정 목록에서 도달하는 공개 개체·관계만 제공 |
| `/programs/impacts.json` | 26개 문헌 검토 주제와 분류·출처. 후보 프로그램·개인 평가 제외 |

생성 예시:

```bash
python3 spaceship-ui/scripts/program-catalogue.py \
  --onto-base-builder /path/to/Onto_base/tools/build_graph.py

python3 spaceship-ui/scripts/program-catalogue.py --check
python3 spaceship-ui/scripts/program-catalogue.test.py
```

`--check`와 CI는 기반 비공개 저장소에 접근하지 않는다. 원본의 digest와 개체·관계·manifest 전체를 생성 JSON과 대조한다. 기반 생성기의 버전을 바꿀 때는 pin과 호환성 검증을 함께 변경한다. 검사 우회를 위해 blob pin, 관계 검증, 공개 조건을 낮추지 않는다.

정확한 필드와 관계의 정의는 [ontology-schema.md](ontology-schema.md)에 있다. `broader`는 같은 facet 안의 개념 계층에만 사용한다. 기관은 `developed_by`/`funded_by`, 구성요소는 `has_component`, 문헌은 `described_by`, 연구 질문의 근거는 `evidence_from`으로 연결한다. `prov:Agent`와 자율 에이전트를 같은 의미로 취급하거나 동명 시스템을 `owl:sameAs`로 합치지 않는다.

## 5. 선정과 공개

출처의 서지·초록·관련 절 확인, 코드 검토, 직접 실행, 독립 재현, 개인 선정은 별도 기록이다. 역사적 폐쇄형 시스템은 실행할 수 없어도 공식 문헌을 근거로 선정할 수 있다. 실행하지 않은 프로그램을 설치·재현 완료로 표시하지 않는다.

공개할 프로그램은 다음을 모두 충족해야 한다.

1. 대상과 판본, 원논문, 사건 연도, 적용 조건을 확인한다.
2. Jiho의 실제 검토에 따라 `curation_status: selected`와 `reviewed_by: Jiho`, `reviewed_at`을 기록한다.
3. 한국어·영어 `selection_reason`을 작성한다. 단순한 홍보 문구 대신 선정한 구체적 이유를 적는다.
4. 공개 결정에 맞춰 `publication_status: published`, `published_at`을 기록하고 `publication.json`의 `publishedIds`에 추가한다.
5. 그래프를 재생성하고 오프라인 검사·관련 화면 검증을 통과시킨다.
6. 승인된 변경을 병합·배포하고 한국어·영어 URL과 공개 graph를 확인한다.

초기 manifest는 빈 배열이다. 개발 미리보기는 `import.meta.env.DEV`에서만 후보를 보여 주며 실제 production 카드는 이 절의 조건을 충족해야 한다. 공개 GitHub 저장소의 설계 자료에는 조사 후보가 남는다. 이는 사이트의 선정 목록과 다르다.

## 6. 초기 프로그램과 기관

| 대상 | 객체 종류 | 사건 연도 | 출발 원전 |
|---|---|---|---|
| [Remote Agent — Deep Space 1](ontology/systems/blog.system.remote-agent-ds1.md) | System | 1999 | [Remote Agent: To Boldly Go Where No AI System Has Gone Before](<https://people.csail.mit.edu/williams/Web%20site/abstracts/aij98-abstract.html>) |
| [EUROPA — 계획·스케줄링](ontology/systems/blog.system.europa-planning.md) | Framework | 개체의 연도 주석 참조 | [EUROPA: A Platform for AI Planning, Scheduling, Constraint Programming, and Optimization](<https://icaps12.icaps-conference.org/ickeps/ICKEPS2012-EUROPA.pdf>) |
| [SEXTANT — MIT 탐사 경로 계획](ontology/systems/blog.system.sextant-mit-traverse.md) | System | 2010 | [An Integrated Traverse Planner and Analysis Tool for Future Lunar Surface Exploration](<https://dspace.mit.edu/entities/publication/2a7eeac5-5ecd-427e-848f-6e1077196850>) |
| [SEXTANT — NASA X선 펄서 항법](ontology/systems/blog.system.sextant-nasa-xnav.md) | System | 2017 | [NASA Team First to Demonstrate X-ray Navigation in Space](<https://www.nasa.gov/centers-and-facilities/goddard/nasa-team-first-to-demonstrate-x-ray-navigation-in-space/>) |
| [DART — 동적 분석·재계획 도구](ontology/systems/blog.system.dart-logistics.md) | System | 1990 | [Demonstrating the Operational Feasibility of New Technologies: The ARPI IFDs](<https://cdn.aaai.org/ARPI/1996/ARPI96-004.pdf>) |
| [DARPA — 미국 국방고등연구계획국](ontology/systems/blog.system.darpa.md) | Organization | 1958 | [DARPA Innovation Timeline](<https://www.darpa.mil/about/innovation-timeline>) |
| [MCC — 마이크로일렉트로닉스·컴퓨터기술 공동연구체](ontology/systems/blog.system.mcc.md) | Organization | 개체의 연도 주석 참조 | [Microelectronics and Computer Technology Corporation Recruitment Records: An Inventory of the Collection](<https://txarchives.org/aushc/finding_aids/00696.xml>) |
| [Cyc — 상식 지식베이스·추론](ontology/systems/blog.system.cyc.md) | System | 1984 | [CYC: Using Common Sense Knowledge to Overcome Brittleness and Knowledge Acquisition Bottlenecks](<https://onlinelibrary.wiley.com/doi/abs/10.1609/aimag.v6i4.510>) |
| [Heuristic DENDRAL — 분자 구조 추론](ontology/systems/blog.system.dendral.md) | System | 1965 | [On Generality and Problem Solving: A Case Study Using the DENDRAL Program](<https://ntrs.nasa.gov/api/citations/19710028679/downloads/19710028679.pdf>) |
| [Shakey — 지각·계획·행동 로봇](ontology/systems/blog.system.shakey.md) | System | 1966 | [Shakey the Robot](<https://www.sri.com/publication/artificial-intelligence-pubs/shakey-the-robot-pub/>) |
| [STRIPS — 1971년 계획 프로그램](ontology/systems/blog.system.strips-1971.md) | System | 1971 | [STRIPS: A New Approach to the Application of Theorem Proving to Problem Solving](<https://ai.stanford.edu/users/nilsson/OnlinePubs-Nils/PublishedPapers/strips.pdf>) |
| [MYCIN — 의료 전문가 시스템](ontology/systems/blog.system.mycin.md) | System | 개체의 연도 주석 참조 | [Computer-Based Medical Consultations: MYCIN](<https://www.shortliffe.net/Shortliffe-1976/MYCIN%20thesis%20Book.htm>) |
| [Deep Blue — 체스 탐색 시스템](ontology/systems/blog.system.deep-blue.md) | System | 1997 | [Deep Blue](<https://research.ibm.com/publications/deep-blue>) |
| [AlphaGo — 2016년 논문 버전](ontology/systems/blog.system.alphago-2016-paper.md) | System | 2015 | [Mastering the Game of Go with Deep Neural Networks and Tree Search](<https://www.nature.com/articles/nature16961>) |
| [AlphaFold2 — 단백질 구조 예측](ontology/systems/blog.system.alphafold2.md) | Model | 2020 | [Highly Accurate Protein Structure Prediction with AlphaFold](<https://www.nature.com/articles/s41586-021-03819-2>) |
| [Moses — 통계적 기계번역 도구](ontology/systems/blog.system.moses-smt.md) | Framework | 2007 | [Moses: Open Source Toolkit for Statistical Machine Translation](<https://aclanthology.org/P07-2045/>) |
| [GraphCast — 중기 전 지구 기상 예보](ontology/systems/blog.system.graphcast.md) | Model | 2022 | [GraphCast: Learning Skillful Medium-Range Global Weather Forecasting](<https://arxiv.org/abs/2212.12794>) |

### 동명·연도·객체 구별

- **SEXTANT:** MIT의 Surface Exploration Traverse Analysis and Navigation Tool과 NASA의 X선 펄서 항법 SEXTANT를 별도 개체로 등록했다. 사용자 문맥의 탐사 계획에는 MIT 도구가 가깝지만 의도를 확정하지 않았다.
- **DART:** 군수 계획의 Dynamic Analysis and Replanning Tool이다. NASA 소행성 충돌 임무와 합치지 않는다. AAAI의 1996 정리 논문에서 1990년 11월 현장 배치를 확인했다.
- **DARPA·MCC:** 기관이다. MCC의 정확한 명칭은 Microelectronics and Computer Technology Corporation이며 Cyc를 별도 시스템으로 연결한다.
- **EUROPA:** 2012 논문은 v2.6을 설명한다. 2012년을 최초 개발 연도로 입력하지 않았다.
- **Remote Agent:** 1998 구조 논문과 1999 비행 실증을 구별한다. 지상 시험에서 드러나지 않았던 타이밍 버그로 실증이 중단·재개된 공식 기록을 한계에 연결했다.
- **AlphaGo:** 2016 원논문에서 다룬 2015 Fan Hui 대국과 2016 이세돌 대국, AlphaGo Zero를 섞지 않는다.
- **GraphCast:** 중기 기상 예측과 장기 기후 전망을 구별한다.

전체 원전·확인 범위는 각 개체와 [역사 자료 조사](research/historical-systems.md)에 기록했다.

## 7. 분야별 추적 질문과 출발 문헌

다음은 문헌 기반의 **추적 질문 16개**다. 예전 논문의 실패를 근거로 2026년 모든 시스템이 여전히 실패한다고 주장하지 않는다. 표의 확인 기준은 후속 검토를 위한 편집 제안이다. 문헌 자체의 주장과 사용자의 판단은 각각 출처·날짜·판본을 붙여 관리한다.

| 분야·주제 | 추적 질문 | 출발 자료·연도 |
|---|---|---|
| [긴 로봇 작업과 새로운 환경](ontology/questions/blog.question.robotics-long-horizon-generalization.md) | 여러 방을 이동하고 물체 상태를 바꾸는 긴 작업을 새로운 장면과 물체 조합에서도 끝낼 수 있는가? | [2026 BEHAVIOR Challenge · 2026](<https://behavior.stanford.edu/challenge/>) |
| [자율주행의 폐루프 상호작용](ontology/questions/blog.question.driving-closed-loop-interaction.md) | 기록된 주행 궤적을 잘 따라가는 성능이 다른 차량이 반응하는 폐루프 환경에서도 유지되는가? | [Towards learning-based planning: The nuPlan benchmark for real-world autonomous driving · 2024](<https://arxiv.org/abs/2403.04133>) |
| [작업 계획과 동작 계획의 결합](ontology/questions/blog.question.planning-discrete-continuous-feasibility.md) | 이산 작업 순서와 연속 기하·물리 제약을 함께 만족시키는 계획을 제한된 계산 시간 안에 찾고 실행할 수 있는가? | [Integrated Task and Motion Planning · 2021](<https://www.annualreviews.org/content/journals/10.1146/annurev-control-091420-084139>) |
| [번역의 원문 충실도](ontology/questions/blog.question.translation-source-faithfulness.md) | 유창하지만 원문에 없는 내용을 만드는 번역 오류를 언어쌍과 데이터 규모가 달라도 검출하고 줄일 수 있는가? | [Hallucinations in Large Multilingual Translation Models · 2023](<https://aclanthology.org/2023.tacl-1.85/>) |
| [음성 인식의 언어·환경 범위](ontology/questions/blog.question.speech-language-environment-coverage.md) | 평균 음성 인식 성능이 좋아져도 저자원 언어·방언·녹음 환경에 성능 공백이 남는가? | [FLEURS: Few-shot Learning Evaluation of Universal Representations of Speech · 2022](<https://arxiv.org/abs/2205.12446>) |
| [추천의 피드백과 장기 효용](ontology/questions/blog.question.recommendation-feedback-utility.md) | 추천 결과가 다시 학습 데이터가 되는 피드백 과정에서 이용자의 실제 효용을 높이는가? | [How Algorithmic Confounding in Recommendation Systems Increases Homogeneity and Decreases Utility · 2018](<https://arxiv.org/abs/1710.11214>) |
| [게임의 새 환경 일반화](ontology/questions/blog.question.games-unseen-level-adaptation.md) | 익힌 게임 레벨의 고득점이 새로운 레벨과 조건에서의 빠른 적응으로 이어지는가? | [Leveraging Procedural Generation to Benchmark Reinforcement Learning · 2020](<https://proceedings.mlr.press/v119/cobbe20a.html>) |
| [영상 이해의 분포 이동](ontology/questions/blog.question.vision-distribution-shift.md) | 카메라·지역·시기·기관이 달라져도 영상 이해 성능과 예측 신뢰도가 유지되는가? | [WILDS: A Benchmark of in-the-Wild Distribution Shifts · 2021](<https://proceedings.mlr.press/v139/koh21a.html>) |
| [의료 영상의 기관 간 일반화](ontology/questions/blog.question.healthcare-cross-site-fairness.md) | 한 기관에서 성능과 공정성이 좋은 의료 영상 모델이 다른 기관과 인구집단에서도 그 성질을 유지하는가? | [The limits of fair medical imaging AI in real-world generalization · 2024](<https://www.nature.com/articles/s41591-024-03113-4>) |
| [기상 예측의 극한 사건과 확률](ontology/questions/blog.question.weather-extremes-probabilistic-utility.md) | 평균 예측 오차가 좋은 모델이 극한 현상의 확률·강도·지역·시점을 판단하는 데에도 유용한가? | [WeatherBench 2: A Benchmark for the Next Generation of Data-Driven Global Weather Models · 2024](<https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2023MS004019>) |
| [기후 에뮬레이션의 내부 변동](ontology/questions/blog.question.climate-forced-response-internal-variability.md) | 기후 에뮬레이터는 배출 경로에 따른 강제 반응을 배우는가, 특정 시뮬레이션의 내부 변동을 과적합하는가? | [The Impact of Internal Variability on Benchmarking Deep Learning Climate Emulators · 2025](<https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2024MS004619>) |
| [분자 구조와 동역학의 간극](ontology/questions/blog.question.molecular-static-structure-dynamics.md) | 정적 분자 구조 예측이 동역학·다중 상태·물리적으로 타당한 상호작용까지 설명하는가? | [Accurate structure prediction of biomolecular interactions with AlphaFold 3 · 2024](<https://www.nature.com/articles/s41586-024-07487-w>) |
| [업무 에이전트의 반복 신뢰성](ontology/questions/blog.question.agents-repeatable-policy-compliance.md) | 업무 에이전트가 대화와 정책 제약 아래 반복 실행해도 일관되게 올바른 최종 상태를 만드는가? | [tau-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains · 2024](<https://arxiv.org/abs/2406.12045>) |
| [에이전트의 외부 지시와 작업 완수](ontology/questions/blog.question.agents-untrusted-input-task-completion.md) | 도구 사용 에이전트가 외부 자료의 악성 지시를 따르지 않으면서 원래 사용자 작업을 완수하는가? | [AgentDojo: A Dynamic Environment to Evaluate Prompt Injection Attacks and Defenses for LLM Agents · 2024](<https://papers.nips.cc/paper_files/paper/2024/hash/97091a5177d8dc64b1da8bf3e1f6fb54-Abstract-Datasets_and_Benchmarks_Track.html>) |
| [지속 학습의 보존과 가소성](ontology/questions/blog.question.continual-learning-retention-plasticity.md) | 지속 학습 시스템이 이전 기술을 보존하면서 새 기술을 배우는 능력도 장기간 유지하는가? | [Spectral Collapse Drives Loss of Plasticity in Deep Continual Learning · 2026](<https://proceedings.mlr.press/v306/prakash26b.html>) |
| [지능 평가와 새로운 기술 습득](ontology/questions/blog.question.intelligence-novel-skill-acquisition.md) | 기존 과업의 높은 점수가 새로운 규칙을 적은 경험으로 배우는 능력까지 뜻하는가? | [On the Measure of Intelligence · 2019](<https://arxiv.org/abs/1911.01547>) |

새로운 근거를 읽을 때는 다음 상태를 구별한다: `research_question`, 특정 판본의 `demonstrated_failure`, 가정하의 `theoretical_limit`, `disputed_claim`, 범위를 한정한 `resolved_for_scope`. 발표일·평가일·확인일은 별개다. 세부 기준과 열람 범위는 [온톨로지·문제 조사](research/ontology-design.md)에 있다.

## 8. 하단 지능 판단 시각화

현재 홈과 Programs에서 다음 8개 관점을 선택할 수 있다.

| 관점 | 기록할 핵심 |
|---|---|
| 지각 | 관측 조건 변화·가림·불확실성 |
| 학습과 전이 | 새 규칙·적은 경험·사전 지식·학습량 |
| 추론 | 전제·근거·반례·검증 가능한 결론 |
| 계획과 판단 | 시간·자원·불확실성·재계획 |
| 현실에서의 행동 | 긴 작업·실환경·사람 개입·안전 조건 |
| 기억과 지속 학습 | 이전 기술 유지·새 학습 능력·비용 |
| 도구 사용과 협업 | 최종 상태·반복 성공·권한·복구 |
| 실패 감지와 검증 | 오류 탐지·보정·기권·복구 |

초기 화면은 평가 관점과 질문을 보여 주는 UI이며 모두 미평가다. **개인 판단 데이터에 따라 관측 행렬·판단 이력이 자동으로 갱신되는 기능은 후속 단계**다. 아직 점수나 개인 평가를 만들어 넣지 않았다.

그 후속 단계의 레코드는 `system_version`, `evaluation_version`, `evaluated_at`, `reported_at`, `checked_at`, `scope`, `metric`, `value`, `limitations`, `judgment_author`, `judgment_updated_at`을 구분해야 한다. 기능·권한·학습량·연산 예산이 다른 시스템의 점수를 직접 종합하지 않는다. 자료 없음과 실패를 구별하고, 오래된 자료의 판단에는 시점을 표시한다.

[Chollet의 On the Measure of Intelligence, 2019](https://arxiv.org/abs/1911.01547)는 과업 점수와 기술 습득 효율, 사전 지식, 경험, 일반화 난도의 관계를 논의하는 출발 문헌이다. 하나의 유용한 관점으로 연결하며 학계 전체가 채택한 유일한 지능 정의로 표시하지 않는다. 지능·의식·감각 경험 역시 별개의 연구 질문이다.

## 9. 혜택·위험·영향받는 사람

26개 검토 주제를 6개 탐색 영역에 묶었다. 이는 서로 배타적인 위험 점수가 아니라 문헌을 찾아 읽는 분류다.

| 영역 | 세부 주제 |
|---|---|
| 생명·안전 | 자율 무기, 식수·하수도, 자동화 운전, 의료, 전력 기반시설, 산업·협업 로봇 |
| 보안·통제 | 사이버 방어·악용, 생물·화학 이중용도, 에이전트 실행 신뢰성, 미래 통제 상실, 구성요소·공급망 |
| 권리·정보 | 감시·개인정보, 설득·자율성, 정보 신뢰·사기, 중대한 의사결정·권리구제 |
| 일·기회 | 고용·임금·일의 질, 접근성·디지털 포용 |
| 지식·관계 | 교육·학습, 아동·정서적 의존, 창작·저작권, 과학 발견·연구 신뢰성 |
| 환경·사회 | 에너지·물·자원 부담, 시장 집중·분배, 금융 시스템, 기상·재난 대응, 농업·식량·생물다양성 |

분류를 위해 `ImpactTopic`, `impact_area`, `benefit`, `risk`, `stakeholder`와 별도의 혜택·위험 출처 관계를 추가했다. 307개 개체·609개 선언 관계이며, 그중 Concept 169개, 문헌·공식 출처 79개다. 새 도메인에는 상하수도·수자원을 추가했다.

개별 주제는 `literature_map`이다. 위험·혜택의 출처 확인을 사용자 선정이나 실제 피해 판정으로 바꾸지 않는다. `related_impact`는 함께 읽을 주제이며 시대·구조가 다른 자료의 효과를 역사적 프로그램에 그대로 귀속하지 않는다. DART 군수 계획을 자율 살상에 자동 연결하지 않았다.

근거 없는 대칭을 피하기 위해 자율 살상·은밀한 조작·통제 상실 자체에는 혜택을 주장하지 않는다. 혜택을 주장하는 다른 항목은 각각의 근거 출처가 필수다. 현재 에이전트 실패와 미래 통제 상실, 과업 노출과 실제 고용 감소, 예측 정확도와 현장 결과를 분리한다.

전체 비교표와 날짜·읽은 범위, 논문·공식 보고서의 순서는 [위험·혜택 문헌 지도](research/risks-benefits.md)에 있다. 분야가 늘면 해당 주제와 원출처를 추가하며 초기 26개가 전체 위험을 빠짐없이 포괄한다고 주장하지 않는다.

## 10. 검증과 배포 상태

브랜치: `feat/programs-research-ontology`. 상태: **검토용 초안**, 프로그램 선정·병합·운영 배포 전.

| 확인 항목 | 결과와 범위 |
|---|---|
| Onto_base 생성 자료 일치 | 통과 — 원본 307개 개체, 609개 선언 관계, 공개 선정 0개 |
| 스키마·공개 계약 회귀검사 | 28개 통과 |
| Astro 타입 검사 | 이번 확장 포함 482개 파일: 오류 0개, 경고 0개, 기존 hint 82개. 직렬 실행으로 확인 |
| 변경한 TS·Astro 파일 ESLint | 새 영향 UI·라이브러리·API를 포함한 7개 변경 파일 통과 |
| 변경 경로의 production 빌드 | 홈·Research·Programs 한영 6경로와 404, 영향 JSON을 포함한 의존성 통과. 실제 소스와 바이트가 같은 임시 범위 설정으로 7개 페이지와 JSON/SVG 확인 |
| Chromium 브라우저 검증 | 이번 영향 UI 155개 검사 통과: 한영 주제·필터 전수 비교, 검색·AND·초기화·해시·클라이언트 이동·390px·출처·공개 분리. 기존 기본 24항목과 404 4항목은 이전 구현 기록 |
| 데스크톱·모바일 검토 | 1365px / 390px, 한글·영문 언어 전환, 검색·빈 결과·초기화·분야 필터·ML 하위 분류·하단 질문 전환 확인 |
| 미선정 후보 공개 방지 | production 후보 카드·검토 배너 0개, 선정 graph 0 nodes/0 edges. 문헌 impact graph는 134 nodes/411 edges, 주제 26개이며 후보·평가 type 없음 |
| 전체 사이트 로컬 빌드 | 기존 대규모 OG 이미지 생성 중 exit 137로 종료. **전체 빌드 통과로 간주하지 않음** |
| 전체 CI | 현재 head의 전체 결과는 [PR #264 Checks](https://github.com/JJo-0/JJo-0.github.io/pull/264/checks)에서 확인한다. 이번 로컬 범위 검증을 전체 CI 통과로 대신하지 않는다. 기존 검사·하네스는 유지한다 |

이번 확장 기록: [impact-browser.json](validation/impact-browser.json), [impact-build.json](validation/impact-build.json), [impact-source-checks.json](validation/impact-source-checks.json). 변경 소스 SHA-256, 실제 API 범위, 155개 검사의 결과를 보존했다. 빌드·타입 검사의 첫 병렬 실행은 자원 부족으로 종료되었고, 직렬 빌드와 충분한 heap의 타입 검사로 통과했다. 실패한 실행을 성공으로 세지 않는다.

이전 구현 검증 기록: [browser-audit.json](validation/browser-audit.json), [scoped-build.json](validation/scoped-build.json), [Research 링크 회귀검사](validation/research-links.json), [영어 404 복구](validation/english-404.json). 영어 header·절 링크와 한국어 관련 Writing의 실제 글 이동까지 확인했으며, 범위 빌드의 대상 소스 SHA-256을 기록했다. 범위 빌드 성공은 전체 사이트 빌드 성공을 뜻하지 않는다.

확장 전 head `9732995`의 [CI 47265125490](https://github.com/JJo-0/JJo-0.github.io/actions/runs/47265125490)는 영어 404 검사를 통과했고, smoke (1)에서 브라우저 시작 전 Chrome DevTools endpoint 시간 초과가 남았다. 해당 결과를 영향 UI의 실패로 간주하거나 검사를 약화하지 않았다. 새 head에서 기존 CI 전체를 다시 실행한다.

기존 DDPM 원본 이미지 팝업 검사의 실행별 차이는 [별도 증거 기록](validation/ci-popup-review.md)에 남겼다. 비교한 HTML과 manifest는 바이트 단위로 동일하며 원인은 확정하지 않았다. 후속 실행 `47263377717`의 `reading (0)`은 본문·검사·하네스 변경 없이 통과했다.

이번 화면: [위험·혜택 — 데스크톱](previews/impacts-desktop.png), [식수 카드 — 모바일](previews/impacts-mobile.png).

이전 화면: [후보 검토 — 데스크톱](previews/programs-review-desktop.png), [후보 검토 — 모바일](previews/programs-review-mobile.png), [공개 초기 화면](previews/programs-production-desktop.png), [Research](previews/research-desktop.png), [지능 판단](previews/intelligence-observatory.png).

시각 자료는 구현 검토용이며 실제 프로그램 선정 결과를 뜻하지 않는다. 운영 사이트는 이 초안으로 갱신하지 않았다.


## 11. 다음 AI의 작업 순서

1. 이 문서, `ontology-schema.md`, `publication.json`, 현재 PR/head를 읽고 실제 상태를 대조한다.
2. 사용자의 추가 지시가 프로그램 선정인지, Research 문헌 확장인지, 지능 판단 기록인지 구별한다.
3. 프로그램을 검토한다면 해당 원본 Markdown과 연결된 원출처를 읽는다. 접속·열람 범위를 갱신한다.
4. 실제 Jiho의 검토·선정 근거가 없으면 후보 상태를 유지한다. 사용자 지시 없이 선정 사유를 개인 의견처럼 창작하지 않는다.
5. 정식 목록에 올릴 항목이 결정되면 §5의 실제 결정을 기록하고 그래프를 재생성한다.
6. `programs:check`, 타입·린트, 해당 화면·언어·필터·공개 graph를 확인한다. 기존 reader·renderer·CI 검사를 약화하지 않는다.
7. 병합·공개 권한이 있는 단계까지 진행하고 PR/head·검증 결과·실제 공개 URL을 이 문서에 갱신한다.
8. 지능 판단 시각화의 후속 구현에서는 먼저 관측·개인 판단의 입력 schema와 공개 결정을 완성한 뒤 데이터와 화면을 연결한다.

### 첫 검토에 적합한 순서

Remote Agent → EUROPA → MIT SEXTANT → DART → MCC와 Cyc 순서로 읽으면, 학습 없이도 작동한 지능 시스템에서 계획·실행·진단·제약·상식 지식이 각각 어떤 역할을 했는지 비교할 수 있다. 이후 Deep Blue와 AlphaGo를 같은 게임 계열에서 비교하고, AlphaFold2·GraphCast를 과학 예측과 연결한다. 이것은 **검토 순서의 제안**이며 선정 결과가 아니다.
