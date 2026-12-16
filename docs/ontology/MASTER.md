# Ontology & Knowledge Graph — MASTER

기준일: 2026-12-09 KST. 이 문서는 강의 시리즈의 단일 유지보수 계획이다. 목표는 단순 용어 정리가 아니라, 학습자가 지식 표현에서 출발해 직접 검증 가능한 온톨로지와 그래프 기반 AI 시스템을 구현하는 것이다. 52편은 계획이며 실제 확보한 자료와 개념 경계에 따라 조정한다. 미발행 항목을 빈 게시글로 만들지 않는다.

## 1. 원본 교재 레지스트리

| ID | 원본 | 확인·활용 정책 |
|---|---|---|
| S1 | [Stanford CS520 Spring 2021](https://web.stanford.edu/class/cs520/) | 강의별 PDF·영상·노트 연결. 2021-03-30 Session 1 [66쪽 PDF](https://web.stanford.edu/class/cs520/What_Is_A_Knowledge_Graph.pdf), [영상](https://www.youtube.com/watch?v=FRcF6sh8sI0). 재배포 허가 미확인: 원격 원본 열람과 출처 링크만. PDF 번호는 1-based. 영상 재생/자막·페이지별 타임코드 미검증. |
| S2 | [Vinay K. Chaudhri 개정 교재 2025–2026](https://vchaudhri.github.io/KG_Course/) | 10개 단원, CC BY 4.0 명시. [Chapter 1](https://vchaudhri.github.io/KG_Course/What_is_a_Knowledge_Graph.html), [PPTX](https://vchaudhri.github.io/KG_Course/slides/What_Is_A_Knowledge_Graph.pptx). PPTX 공식 URL 직접 열람은 실패했으나 GitHub 저장소 고정 커밋 63e6893bb1134a9b4accd249723b94da9d6f0b9a에서 바이너리 접근 성공. Git blob 515f341df46793cfecd4d058b7b2c8b14db943e5, ZIP 구조 214 entries, slide XML 56장 확인. [고정 원본 PPTX](https://github.com/vchaudhri/KG_Course/blob/63e6893bb1134a9b4accd249723b94da9d6f0b9a/slides/What_Is_A_Knowledge_Graph.pptx). 실제 슬라이드 화면과 영상 동기화는 미검증: 2021 PDF와 동일 판본으로 취급 금지. 제3자 소재 별도 확인. |
| S3 | [Mannheim IE650 Knowledge Graphs](https://www.uni-mannheim.de/dws/teaching/course-details/courses-for-master-candidates/ie-650-knowledge-graphs/) | 2026년 강의 페이지, RDF/RDFS/SPARQL/OWL·모델링/품질. 개별 파일 판본·페이지·허가 확인 후 사용. |
| S4 | [LaBRI KR M2 2026–2027](https://www.labri.fr/perso/meghyn/teaching/kr-m2.html) | DL, OWL/Protégé, Tableau, EL/DL-Lite. 공식 강의 목록 확인; 각 PDF 별도 확인. |
| S5 | 서울대 DSBA Ontology & Knowledge Graph 스터디 2026 | 한국어 보충 영상. [S01](https://www.youtube.com/watch?v=JjtpHbRTw-U)은 직접 영상 접근 실패, 제목/URL은 [공개 색인](https://sguys99.github.io/ai-wiki/database/dsba-2026-dsba-study-ontology-knowledge-graph/) 확인. [S26](https://www.youtube.com/watch?v=I-BuzhqRp4c) 검색 메타데이터 2026-09-02. 슬라이드·타임코드·전사본은 원본 검증 전 미확인으로 관리. |
| S6 | [Göttingen Semantic Web Practical](https://www.dbis.informatik.uni-goettingen.de/Teaching/SWPr-SS26/) | 실습 후보: Jena, OWL, SWRL, Protégé. 개별 자료·판본 재확인. |
| S7 | [Buffalo ontology education](https://github.com/Applied-Ontology-Education/World-s-Ontology-Ecosystem) | 실습·BFO 후보. 라이선스 및 파일 검증 필요. |
| S8 | [W3C RDF 1.1 Concepts](https://www.w3.org/TR/rdf11-concepts/), [SPARQL 1.1 Query](https://www.w3.org/TR/sparql11-query/), [OWL 2 Primer](https://www.w3.org/TR/owl2-primer/), [SHACL](https://www.w3.org/TR/shacl/) | 표준의 정의·함의·제약을 직접 확인하는 규범 레퍼런스. |
| S9 | [Palantir Foundry Ontology](https://www.palantir.com/docs/foundry/ontology/overview/) | 운영 온톨로지 사례. 제품 모델과 OWL 논리 체계를 동일시하지 않는다. DevCon 영상은 실제 자료 확인 후 배치. |

## 2. 학습 계획

### O01 · 기초: 개념과 지식 표현 (Foundations)

- 001 온톨로지와 지식 그래프란 무엇인가 — 원고 작성, PR 검증 대기
- 002 클래스와 개체: is-a와 instance-of
- 003 속성과 관계: 방향·역관계·대칭성
- 004 Taxonomy·Thesaurus·Schema·Ontology
- 005 지식 표현과 데이터베이스, Scene Graph

### O02 · 시맨틱 웹·그래프 데이터 (Semantic Web and graph data)

- 006 RDF 그래프와 트리플
- 007 IRI·Literal·Blank Node
- 008 Turtle과 JSON-LD 직렬화
- 009 RDFS 클래스·속성·추론
- 010 SPARQL 기본 질의와 그래프 패턴

### O03 · 수학과 논리 (Mathematics and logic)

- 011 명제 논리와 술어 논리
- 012 해석·모델·만족 가능성
- 013 Description Logic 문법과 의미
- 014 개방세계와 이름·동일성
- 015 TBox·ABox·RBox와 함의

### O04 · OWL과 자동 추론 (OWL and reasoning)

- 016 OWL 2 클래스 표현식
- 017 객체 및 데이터 속성
- 018 동치·비교차·카디널리티
- 019 Reasoner와 일관성·분류
- 020 Tableau와 OWL 2 프로파일

### O05 · 온톨로지 설계 및 구축 (Ontology engineering)

- 021 범위·Competency Questions
- 022 Protégé와 기존 온톨로지 재사용
- 023 BFO와 상위·도메인 온톨로지
- 024 SHACL 데이터 검증
- 025 모듈화·정렬·버전관리
- 026 평가와 실패 사례

### O06 · 지식 그래프 엔지니어링 (Knowledge graph engineering)

- 027 관계형 데이터에서 RDF로
- 028 Entity Resolution과 정체성
- 029 텍스트와 이미지에서 지식 추출
- 030 Triple Store와 Property Graph
- 031 출처·시간·불확실성 표현
- 032 증분 갱신·질의 성능

### O07 · LLM과 지식 그래프 (LLMs and knowledge graphs)

- 033 KG Embedding과 링크 예측
- 034 LLM 기반 구조화 추출
- 035 Ontology-grounded KG 구축
- 036 GraphRAG와 검색 파이프라인
- 037 Neuro-Symbolic Reasoning
- 038 정확도·근거·비용 평가

### O08 · 온톨로지 기반 AI Agent (Ontology-based AI agents)

- 039 객체·행동·목표 모델링
- 040 Tool Schema와 Action 계약
- 041 계획·전제조건·효과
- 042 권한·검증·실패 처리
- 043 Agent workflow와 추적

### O09 · 산업·로보틱스 (Industry and robotics)

- 044 Palantir Operational Ontology
- 045 Digital Twin·스마트팩토리
- 046 Scene Graph와 객체 인식
- 047 센서·관측·시간적 지식
- 048 로봇 HRI 안전 제약과 경계

### O10 · 종합 프로젝트 (Capstone and research)

- 049 프로젝트 요구사항·질문 세트
- 050 지식 그래프·추론기 구현
- 051 Agent·검증·평가 연결
- 052 재현 가능한 실험·후속 연구

## 3. 사례·과제 재사용 원칙 — 2026-12-09 사용자 수정 지시

**교수자가 실제 사용한 원본 사례와 공개 과제를 최우선으로 한다.** 기존 합성 제조 작업 셀은 기초 단원에서 제거한다. 연구실 사례는 O09 산업·로보틱스의 별도 응용으로만 고려한다. 다음 순서를 모든 회차에 적용한다: (1) 동일 강의·판본의 슬라이드 및 공식 노트에 등장하는 실제 예시, (2) 공개 교재의 연습문제·공식 실습 코드·공식 정답, (3) W3C 등 표준의 공개 예제 또는 출처가 검증된 산업 시스템/데이터셋, (4) 앞의 자료만으로 필요한 개념을 설명할 수 없을 때 별도 표시한 최소한의 교육용 반례. 원본 사례를 우리 사례로 임의 대체하지 않는다.

### 공개 교재 과제 레지스트리

- S2 [개정 강의 2025–2026](https://vchaudhri.github.io/KG_Course/), CC BY 4.0. [고정 커밋의 questions 디렉터리](https://github.com/vchaudhri/KG_Course/blob/63e6893bb1134a9b4accd249723b94da9d6f0b9a/questions) 및 [solutions 디렉터리](https://github.com/vchaudhri/KG_Course/blob/63e6893bb1134a9b4accd249723b94da9d6f0b9a/solutions) 직접 확인. Chapter 1 문항 1.1–1.5, Chapter 2 문항 2.1–2.11을 포함하며 이후 단원별 문항도 존재. 원본 링크, 문항 번호, 판본, 출처를 보존하고 실제 읽은 문제만 해설한다.
- 2021 Stanford CS520 공식 일정에는 학점 수강생 대상 Canvas 온라인 퀴즈 10회와 초청강의 요약 8회가 명시되어 있다. Canvas 과제 내용은 미확보. 개정 교재 공개 문항을 2021 Canvas 제출 과제라고 표현하지 않는다.
- S2 solutions에 Python/IPYNB/HTML, CSV 및 일부 실습 결과가 존재. 향후 RDF/SPARQL/Neo4j 단원에서 Exercise 2.8 및 공식 풀이를 실제 확보·검증 후 재사용한다. 별도 작성한 코드는 원본 과제 코드 또는 공식 정답으로 위장하지 않는다.
- W3C Family Ontology [Primer](https://www.w3.org/TR/owl2-primer/) §4–6, §13; 표준 예제의 Mary/Woman/Person, John/Father, hasWife, hasSpouse, hasParent, hasChild, hasAncestor, hasAge를 우선 재사용. 표준 설명용 가족 모델의 범위를 명시한다.
- 실제 Wikidata [Q9125](https://www.wikidata.org/wiki/Q9125), [Q488134](https://www.wikidata.org/wiki/Q488134), [Ontario municipal sister-city list](https://www.ontarioca.gov/about-ontario/sister-cities), [P190 constraint](https://www.wikidata.org/wiki/Help:Property_constraints_portal/Symmetric). Stanford 2021 PDF p33의 Winterthur/Ontario/Library of Congress 그래프를 활용한다. Wikidata 데이터와 OWL 추론/제약 검사를 구별.
- 004 후보: Getty AAT / LCSH / Schema.org / OWL 표준 예제. 실제 원본의 개별 항목·라이선스·버전 확인 후 확정. 005 이후 FOAF/Neo4j 영화 데이터/원본 Scene Graph 등 공개 사례를 원자료 순서대로 사용한다.

## 4. 집필 SOP — 새 에이전트가 그대로 이어갈 순서

1. main의 최신 이 문서 및 PR을 읽고, 실제 발행된 마지막 회차와 학습 지도를 대조한다. 중복 PR 금지.
2. 먼저 원본 강의의 예시와 공개 교재의 해당 연습문제 및 제공된 풀이/코드를 탐색·확보한다. 다음 회차의 구체적 질문, 선행 개념, 실습 입출력·정답·반례를 적는다. 공식 강의·표준 URL과 판본, 강의일·페이지 범위·라이선스, 1-based PDF 페이지를 직접 확인한다. 영상/슬라이드 쌍은 동일 강의·판본을 확인한다. 공개되어 있다는 사실은 재배포 허가가 아니다.
3. 원본 영상은 공식 링크/임베드. 구간과 발화는 직접 대조한 경우만 입력. 미검증 자막·발화·타임스탬프를 생성하지 않는다. 다른 판본/다른 강의는 보충 자료로 표시한다. 재배포 허가 확인된 원본 슬라이드는 출처·저자·변경·라이선스를 기록하고 필요한 페이지를 표시. 불명확하면 원격 원문 표시 시도 및 페이지 링크로 연결, 원본이 막히면 대체 도해로 원본인 것처럼 표시하지 않는다.
4. 기존 Astro/MDX Lecture Reader 사용. 제목 바로 아래 원본 주자료를 놓고 페이지마다 한국어 강의식 해설(왜, 가정, 구조, 예, 반례, 한계)을 이어 배치. 불필요한 계획 문구를 독자 본문에 넣지 않는다. 모든 보충 설명은 직접 작성하고 원본과 구분한다. 코드/수식은 Math.astro 또는 fenced code로 표기한다. 연습과 해설, 재현 가능한 결과를 포함한다.
5. KO/EN 실제 완역을 별도 파일로 저장하고 번역 링크 및 실제 SHA256으로 edition manifest를 갱신한다. sourceCommit은 원본 파일이 이미 존재하는 정확한 commit을 아는 경우만 기재. 번역 미완료 시 허위 English 대응 금지. taxonomy manifest와 시리즈 지도·목록·페이지 링크 갱신. 시리즈 ID ontology, slug ontology-NNN-topic, order 정수. 다른 시리즈 수정 금지.
6. 원본 링크/페이지/영상 메타·태그·번역 해시·학습 순서·렌더링 테스트를 확인. pnpm build, pnpm content:check, pnpm lint, pnpm check, 브라우저 모바일/데스크톱 슬라이드 전환·원격 CORS 실패 시 링크·영상 제한 시 링크를 검증. 실제 CI와 배포 화면이 성공한 경우만 기록. 빌드 실패 시 수정하고 merge하지 않는다.
7. 공개 전 PR 설명에 원본 provenance, 미검증 사항, 코드 검증 결과, CI run 링크를 남긴다. 다음 회차와 자료 범위 갱신 후 승인·병합·배포 결과를 기록한다.

## 5. 진행 기록 / handoff

- 001: Stanford CS520 Session 1(2021-03-30) PDF의 9, 10, 12, 15, 42, 52쪽(전체 66쪽)에서 그래프 정의, 트리플, 클래스 계층, 의미 부여, 데이터 통합, 비전 응용을 다룬다. 텍스트 추출로 페이지 주제를 확인했고 p10 화면 캡처는 확인했다. 다른 페이지의 화면 캡처 도구 실패. 2025–2026 개정 Chapter 1 및 고정 커밋의 원본 PPTX(56장)는 보충 읽기. 바이너리와 ZIP 구조 확인, 슬라이드 화면·영상 동기화 미검증. 서울대 S01은 한국어 보충 링크(직접 영상 검증 실패). 타임코드/전사 없음. 원격 PDF의 CORS/브라우저 동작, 실제 영상 재생은 브라우저 검증 필요. 발행·CI 상태: [PR #286](https://github.com/JJo-0/JJo-0.github.io/pull/286) 검증 중. 최초 실행 48245615979에서 Astro 1,659개 페이지 생성 후 Markdown 강조 표시 노출로 실패. KO/EN 명시적 strong으로 수정하고 해시 갱신. 실행 48254722490에서 source-checks와 build 통과. 후속 변경으로 001 전용 렌더링·실습·지도 검사, 모바일/데스크톱 브라우저 원본 표시 증거 기록, 전체 영상 재생을 추가. 마지막 head의 CI·실제 PDF 캔버스 표시·배포 확인 전 완료 처리 금지.
- 다음 002: 클래스와 개체, is-a vs instance-of, 계층과 개별 사실을 구별. S1 pp11–14 및 S2 Chapter 2와 S4 첫 강의 검토. 동일 합성 작업 셀의 클래스/개체를 확장하고 잘못된 part-of 분류 반례를 추가한다. 실제 소스·라이선스 확인 전 페이지 번호 확정 금지.

### 2026-12-09 — 001 통합 및 원본 미디어 출시 게이트

- PR #286 head `43f9c7afa1f15236e0337d497018626fa0d83d0d`의 [Blog CI 48256108854](https://github.com/JJo-0/JJo-0.github.io/actions/runs/48256108854)는 20개 job 성공. 그러나 `ontology-original-media-evidence`는 한국어 desktop 1440px 및 영어 mobile 390px에서 각각 6개 페이지 모두 `rendered:null,error:true`를 기록했다. 레이아웃 및 원본 링크 fallback 성공과 원본 PDF 실제 렌더링 성공은 다르다. 영상 실제 재생 및 자막도 별도 검증 필요.
- 정보이론 010편을 포함한 main `7a6b700673f1682d1ec4bbf66048ea34379749b9`와 통합 시 양쪽 taxonomy, build audits, browser cases, bilingual manifest 및 PDF lecture 14/15 지원을 모두 보존한다. 통합 커밋의 CI는 재검증한다.
- 공개 상태: **BLOCKED / NO-GO**. 2021 PDF의 원격 표시 실패 원인(HTTP/네트워크/CORS/PDF.js)을 분리해 검증한다. 2021 PDF 재배포 허가가 확인되지 않았으므로 임의 복사·미러링 금지. CC BY 4.0 개정판을 사용하는 경우 실제 페이지 내용과 권리 범위를 확인하고 2021 판본/영상과 동일한 것으로 표시하지 않는다. 모든 원본 패널의 실제 표시 및 필요한 영상 확인, 최신 통합 CI 성공 후에만 merge/deploy한다. 002는 001 발행 이후 진행.

### 2026-12-09 — 002 제작 후보 및 시리즈 검증 확대

- 001의 원본 9, 10, 12, 15, 42, 52쪽과 002의 11, 12, 13, 14쪽 실제 슬라이드 화면을 확인했다(공식 Stanford PDF, 1-based). 002는 11 entity-relation-entity, 12 class-subclass-class, 13 개별 관계, 14 구체적 subclass 예시에 맞춰 별도 형식 의미·반례·실습을 전개한다. [원본](https://web.stanford.edu/class/cs520/What_Is_A_Knowledge_Graph.pdf#page=11), [OWL 2 Primer](https://www.w3.org/TR/owl2-primer/), [OWL 2 Direct Semantics](https://www.w3.org/TR/owl2-direct-semantics/), [개정 Chapter 2](https://vchaudhri.github.io/KG_Course/What_Are_Graph_Data_Models.html). 2021 원본 화면 검토는 블로그의 원격 PDF 캔버스 성공과 별개다. 원본 파일을 복제하지 않는다. 동일 세션 영상의 실제 발화·자막 동기화는 확인되지 않았으므로 발언과 타임코드를 만들지 않는다.
- 002 KO/EN 파일·번역 해시·taxonomy·공통 ontology series order=2. 기존 Research/Writing의 GroupedWritingList를 이용해 001,002가 하나의 그룹이 되고, 각 글 학습 지도와 이전/다음 편을 검증한다. 큐 기반 타입 폐쇄, 다중 상속, partOf 오류의 재현, 상호 포함의 동치 의미를 설명. 정적 감사에서 두 언어 수식/코드/출력과 양방향 링크를 검증하며 브라우저에서 원본 페이지 표시 성공/실패를 별도로 기록한다.
- 기존 통합 CI 48259915888: source-checks, build, content 성공; mobile job에서 research/atlas reset timeout 발생. 최신 후보에서 전체 CI 재검증 필요. 원인 확정 전 무관한 UI를 바꾸거나 테스트를 완화하지 않는다.
- 사용자 요청으로 002 제작 후보를 001과 같은 PR #286에 함께 추가하되 공개 순서는 001→002. **NO-GO 유지**: 001 및 002 원본 PDF 캔버스의 실제 표시, 영상 검증과 최신 CI 성공 전 main merge 금지. 003 다음: 관계 방향·inverse·symmetric, 동일 작업 셀의 monitors/monitoredBy 예제, 공식 자료 범위 확인.

### 2026-12-09 — 003 제작 후보와 001–002 배포 차단 원인

- 통합 head `c81eb837dc58bfebc29364408408e56fc7088085`의 [Blog CI 48262617277](https://github.com/JJo-0/JJo-0.github.io/actions/runs/48262617277): 18/20 job 성공, content/quality 실패. source-checks/build/mobile/browser-regressions/reading/English는 통과. content의 유일하게 보고된 performance-contract 문제는 Writing HTML 271645 B > 270336 B (1309 B 초과). 예산을 확대하지 않고 WritingListItem의 반복되는 장식 구분자 3개 span을 CSS 원형 pseudo-element로 이동하여 DOM/HTML을 절약한다. 메타정보·링크·날짜·태그와 본문은 유지한다. 실제 새 build의 바이트 수와 전체 CI 재검증 필요.
- 동일 CI 브라우저 로그: 001 KO desktop/EN mobile 및 002 KO desktop/EN mobile의 총 20개 PDF 표시 시도가 모두 `UnknownErrorException: Failed to fetch`. CORS인지 HTTP/네트워크 제한인지 단정하지 않는다. 원본 링크와 레이아웃 검증은 성공했지만 실제 PDF 캔버스와 동영상 재생/자막은 미검증. 2021 원본을 무단 복제하지 않으며, 정확한 페이지 및 권리 검증 전 개정판으로 대체하지 않는다.
- 003: 2021-03-30 Session 1의 앞서 화면 검토된 PDF 9, 10, 13, 15쪽을 복습 앵커로 재사용한다. 이번 턴 원본 PDF 재열람은 실패했으므로 신규 페이지를 확인했다고 주장하지 않는다. [공식 일정](https://web.stanford.edu/class/cs520/) 확인, [OWL 2 Primer](https://www.w3.org/TR/owl2-primer/) 및 [OWL 2 Direct Semantics](https://www.w3.org/TR/owl2-direct-semantics/) §2.3.2 Table 6, §2.3.3 Table 7 직접 확인. 9개 수식과 작업 셀의 객체/데이터 속성·역관계·대칭·비대칭·추이·domain/range를 심화하며, 1m near 반례를 포함한다. Python 직접 실행 결과 명시 7, 도출 6, 잘못된 near 추이성 재현. 원본 영상의 발언이나 타임스탬프로 귀속하지 않는다.
- KO/EN 003, 실제 해시, 공통 series id=ontology/order=3, 001→002→003 상호 내비게이션 및 Research/Writing 그룹 검사, 브라우저 미디어 증거 확대. Master의 공개 게이트 유지: **원격 미디어의 실제 표시 및 영상 확인, 최신 CI 성공 전 병합/배포하지 않는다.** 004는 taxonomy/thesaurus/schema/ontology 비교, 동일 작업 셀을 네 가지 표현으로 모델링하고 CQ 및 표현력 반례를 구성. S1/S2/S8 원본 및 라이선스 직접 확인 후 작성.

### 2026-12-09 — 사용자 지시 반영: 001–003 원고 전면 사례 교체

- 001: 원본 p9,10,12,15,33,42,52 및 녹화 세션. p33/p42/p52의 실제 스크린샷 확인. p31–32는 검색 색인의 내용 확인, 화면 재요청 실패로 직접 캡처 완료 처리하지 않음. Winterthur–Ontario, Library of Congress, 원본 사람이 말에게 먹이를 주는 Scene Graph, 개정 Exercise 1.1/1.3, 공개 P190 부분집합 재현.
- 002: p11–14 화면 직접 확인, art friends bob 및 Person subclass Human. W3C Primer §4.1–4.2/5.1/13의 Mary/Woman, John/Father 및 클래스 계층. Stanford 사례와 W3C 동치 공리의 차이, Exercise 1.1, 큐 기반 재현.
- 003: p9,10,13,15,33 및 W3C §4.4–4.8/6.1, FOAF Chapter 2, Ontario–Winterthur–Brockville 대칭·비추이 반례. Exercise 1.2,2.1,2.6. 실제 공개 관계와 표준의 일반 부모 관계에 대한 변수 대입을 구별. 001–003 한국어/영어 여섯 원고, 해시, 원본 페이지/수식/코드/과제 링크 및 학습 지도 감사 갱신. 과제 풀이는 직접 작성한 해설이며 공식 채점 결과를 주장하지 않는다.
- 기존 제조 사례 중심 계획은 이 절의 새 지시에 의해 폐기된다. 004의 제조 작업 셀 과제 계획도 무효. 이전 진행 기록은 감사용으로만 보존한다. 원격 미디어의 실제 표시/영상 확인 및 최신 전체 CI가 공개 게이트이며 2021 PDF를 무단 복제하지 않는다.

### 2026-12-09 — 001–010 발행 후보

- 001–003을 최신 블로그 main과 통합했다. 사용자가 Stanford 원본 PDF의 본문 내 표시와 공식 영상 재생을 확인한 뒤 발행하도록 선택했다. Cloud에서 원본 호스트 접근이 거부됐고, 사용자 승인으로 요청한 정확한 세 호스트도 게시된 Cloud 설정에서 허용되지 않았다. 원본 링크·렌더링 코드 및 기존 출처를 유지한다. 공개 대기 상태를 유지한다.
- 004–005로 기초 단원 원고를 완성했다. 004는 [개정 교재 1장의 Book/Textbook](https://vchaudhri.github.io/KG_Course/What_is_a_Knowledge_Graph.html#taxonomy)을 SKOS, Schema.org, OWL의 역할과 대조한다. 005는 [개정 교재 2장 §4.2](https://vchaudhri.github.io/KG_Course/What_Are_Graph_Data_Models.html)의 직원·부서 데이터를 SQLite와 인접 목록으로 조회한다.
- 006–010은 같은 교재의 Art/Bob/Bea 그래프와 직원·부서 예시를 이어 사용한다. RDF 중복 제거와 자리 조건, 별도 문서의 빈 노드, Turtle/JSON-LD 동형성, RDFS 폐쇄, SPARQL 변수 결합과 중복을 각각 실습한다. 각 회차를 한영으로 작성하고 파일 해시와 분류를 등록했다.
- 다음 집필은 O03의 011 명제·술어 논리부터다. RDFS의 타입 전파를 첫 사례로 삼아 명제와 개체에 대한 술어를 구별한 뒤, 012에서 같은 공리의 해석과 만족 가능성을 다룬다.

### 2026-12-09 — O03 수학과 논리

- 011–015 한영 원고와 Python 실습을 작성했다. 011의 Datalog 규칙과 013의 클래스 제한은 [개정 교재 6장](https://vchaudhri.github.io/KG_Course/What_Are_Some_Inference_Algorithms.html)을, 012·014·015의 해석과 공리는 [OWL 2 Primer](https://www.w3.org/TR/owl2-primer/) 및 [Direct Semantics](https://www.w3.org/TR/owl2-direct-semantics/)를 따른다. 실습에서 추가한 이름과 유한 모델은 본문에 표시했다.
- Writing과 Research는 하나의 온톨로지 시리즈 안에서 O01 기초, O02 시맨틱 웹·그래프 데이터, O03 수학과 논리로 나눠 보여 준다. 전체 회차의 분류는 AI & Machine Learning → Ontology → Study Note이며 회차별 태그를 별도로 사용한다. 001–003 원본 미디어 검증 이후에 순서대로 발행한다.
- 다음은 O04의 016 OWL 2 클래스 표현식이다. 013에서 계산한 존재·전칭 제한을 OWL 문법으로 옮기고 reasoner로 확인한다.

### 2026-12-09 — O04 OWL과 자동 추론

- 016–020 한영 원고를 작성했다. [OWL 2 Primer](https://www.w3.org/TR/owl2-primer/), [Direct Semantics](https://www.w3.org/TR/owl2-direct-semantics/)와 [Profiles](https://www.w3.org/TR/owl2-profiles/)에 연결한다. O03의 가족 사례를 이어서 사용하고 실습에 추가한 개체와 간선은 별도로 밝힌다.
- Python과 Java로 016의 클래스 분류, 018의 카디널리티·동일성, 019의 불만족 클래스·온톨로지 불일치를 HermiT에서 확인했다. 017의 객체·리터럴 비교는 RDFLib, 020의 기본 분기 계산은 표준 Python으로 실행한다.
- 다음은 O05의 021 범위와 Competency Questions다. 클래스부터 만드는 대신 답해야 할 질문과 필요한 자료 범위를 먼저 정한다. O04까지 001–020은 순서대로 발행할 후보이며 원본 미디어 검증 조건을 유지한다.

### 2026-12-09 — O05 온톨로지 설계 및 구축

- 021–026 한영 원고는 [개정 교재 연습문제 3.7](https://vchaudhri.github.io/KG_Course/questions/exercise_03_07.html)의 회사 그래프를 공통으로 사용한다. 주제는 범위와 역량 질문, Protégé와 출처 어휘 재사용, BFO 상위 타입 정렬, SHACL, 모듈·버전 호환성, 정밀도·재현율과 실패 분석이다. 수치와 관계를 재현하는 소규모 입력은 합성임을 표시한다.
- 고정 교재의 원문과 풀이, [Protégé Desktop 공식 저장소](https://github.com/protegeproject/protege), [BFO 공리 원본](https://github.com/BFO-ontology/BFO-2020/blob/bd1fb61c5fa4e358fc9690f0d214b1ac63fae594/21838-2/owl/bfo-core.ttl), SHACL과 OWL 표준을 근거로 사용한다. Protégé GUI 단계는 설명용이며, 실습은 RDFLib, OWL RL, pySHACL로 실행한다.
- 다음 단원 O06은 027 관계형 데이터에서 RDF로 시작한다. 학습 순서와 한영 분류는 유지하며, 001–003 원본 PDF와 영상 검증 후 순서대로 공개한다.

### 2026-12-09 — O06 관계형 데이터에서 RDF로

- 027에서 [개정 교재 4장 §2.2의 조리기구 예제](https://vchaudhri.github.io/KG_Course/How_To_Create_A_Knowledge_Graph_From_Data.html)를 두 공급자의 소규모 SQLite 입력으로 재현한다. [W3C R2RML](https://www.w3.org/TR/r2rml/#logical-tables)의 논리 테이블과 용어 맵을 설명하며, Python 실습은 공급자별 IRI, 수치 리터럴, 외부 조인과 누락 가격을 검증한다. 두 판 모두 결과가 c02와 m03으로 일치한다. 가격 누락 테스트용 m05는 추가한 합성 행이다.
- 028에서는 개정 교재 4장 §3의 레코드 연결 문제를 이어서 다룬다. 후보 생성, 비교 특성, 연결 결정과 평가를 구분한다.
- 원본 미디어 재검증: Stanford 서버는 PDF를 반환하지만 교차 출처 읽기에 필요한 응답 헤더를 제공하지 않는다. 원본 문서의 페이지별 주소를 브라우저 내장 뷰어에 직접 연결했다. Cloud Chrome에서 글 본문에 표시된 9쪽과 33쪽의 내용을 확인했다. 001–003 한영판의 모든 패널 주소와 모바일·데스크톱 레이아웃은 자동 검사 범위다.
- 공식 YouTube 임베드는 제목과 재생 길이 47:15를 표시했다. Cloud Chrome에서 재생을 눌러도 0:00에서 진행되지 않았다. 글에는 공식 임베드, 직접 링크, 재생이 시작되지 않을 때의 안내가 함께 있다. 실재생 검증 결과는 공개 상태와 별도로 기록한다.

### 2026-12-10 — 001–027 공개 및 028–052 집필 마무리

- 사용자 승인에 따라 공식 영상 링크와 재생 제한 안내를 유지해 001–027을 [PR #292](https://github.com/JJo-0/JJo-0.github.io/pull/292)에서 공개했다. 54개 한영 글과 Writing·Research의 네 한영 목록에서 회차, 현재 글 표시, 단원 순서를 확인했다.
- O06의 028–032는 개정 교재 4장 스키마 매핑·레코드 연결과 5장 추출, 2장의 RDF·속성 그래프 비교, 그래프 갱신 장의 Sales 뷰를 잇는다. PROV-O, SPARQL Update와 함께 출처·시점·증분 결과를 검사한다.
- O07의 033–038은 [TransE](https://proceedings.neurips.cc/paper_files/paper/2013/hash/1cecc7a77928ca8133fa24680a88d2f9-Abstract.html), JSON Schema, SHACL, [GraphRAG 문서](https://microsoft.github.io/graphrag/)와 [Ragas 논문](https://arxiv.org/abs/2309.15217)을 원본으로 삼는다. 축소 실습은 후보 점수, 구조화 추출, 근거 경로와 평가 분모를 보여 준다.
- O08의 039–043은 PDDL의 객체·행동·전제, MCP 도구 계약, [NIST ABAC](https://csrc.nist.gov/pubs/sp/800/162/upd2/final), OpenTelemetry에 연결한다. 쓰기는 네트워크 연결이 없는 합성 검토 실행이다.
- O09의 044–048은 Palantir Foundry 공식 문서, ISO 23247-1·ISO/TS 15066 공개 개요, Visual Genome, W3C SOSA/SSN, OSHA 기술 지침을 활용한다. 표준 적합성 검사나 실제 장비 제어를 포함하지 않는다.
- O10의 049–052는 [GitHub Releases API](https://docs.github.com/en/rest/releases/releases), SPDX, RDF·SPARQL·PROV-O를 연결한 읽기 전용 합성 카탈로그다. 기준일 3월과 4월의 정답, 출처 ID, 다른 스냅샷의 라이선스 보류와 입력 해시를 한 실습에서 확인한다.
- 028–052 각 회차의 한영 본문에서 동일한 Python 코드를 추출해 총 50회 실행했다. 문헌에 쓰인 번호, 실제 사례, 합성 실습 입력을 구별한다. 052까지 계획한 10개 단원이 모두 채워졌다.

### 2026-12-10 — 한영 52편 원본 강의 자료 연결

- 위 설계의 출처 등록부는 2025–2026 개정 PPTX와 대학 강의를 후보로 기록했지만, 발행 당시 본문에는 원본 슬라이드·영상으로 바로 들어가는 동선이 빠진 회차가 많았다. 각 회차 상단에 주제와 일치하는 원본 자료를 묶었다. 본문에 연결한 자료에는 개정 PPTX, 2026년 University of Mannheim 및 Göttingen 강의 자료, LaBRI 강의, Stanford와 Microsoft Research의 공식 영상이 포함된다. 해당 주제의 공개 영상을 찾은 회차에 영상과 직접 링크를 연결한다.
- 001의 Stanford 2021 원본 10쪽은 66쪽짜리 4,681,585바이트 PDF 내부의 페이지다. 2025–2026 개정 《What is a Knowledge Graph?》 4번의 같은 트리플 도식을 원본 PPTX에서 14,524바이트 WebP로 표시한다. 그림 내용과 출처를 유지하고, 2021년 PDF와 영상은 펼칠 때 해당 뷰어만 연결한다. 021은 Mannheim 2026 《Knowledge Modeling》 PDF 9쪽의 역량 질문과 개정 PPTX 원본 오디오로 연결한다.
- 회차별 링크, 페이지, 개정판의 고정 커밋, WebP 해시와 원본 PPTX 오디오 파일의 내부 경로·해시는 `spaceship-ui/src/data/ontology-materials.json`에 기록한다. 공개 라이선스를 확인한 개정 슬라이드 22장과 원본 오디오 7개를 발췌했다. Stanford 및 다른 대학의 원본 PDF와 외부 영상은 제공처에 연결한다.
- 후반에는 MIT OpenCourseWare의 계획 강의(039·041), Microsoft의 MCP 강의(040), NIST의 ABAC 도식(042)과 디지털 트윈 사례(045), OpenTelemetry 프로젝트의 입문 영상(043), SOSA 저자 원문(047)을 연결한다. 각 PDF는 회차와 관련된 실제 쪽을 확인했다.
- Mannheim, LaBRI, NIST의 PDF는 외부 삽입을 제한한다. 이 자료는 해당 쪽을 가리키는 제공처 링크로 연결하고, 외부 삽입을 허용한 자료에 본문 PDF 뷰어를 제공한다.

### 2026-12-10 — 원본 영상과 PDF 읽기 안내

- 한영 23편에 원본 영상에서 살펴볼 내용을 표시한다. 출처는 공식 강의 개요, 슬라이드 및 프로젝트 소개다. 027의 스키마 매핑과 028의 개체 식별은 Mannheim 공식 플레이어 설정의 챕터 시간을 사용한다.
- Mannheim의 2026년 RDF PDF는 13쪽(트리플), 18쪽(식별자와 접두사), 20쪽(리소스와 리터럴), 26쪽(Turtle), 31쪽(빈 노드)에 읽기 안내와 제공처 링크를 둔다. 027의 주 링크는 13쪽에 연결한다. PDF 응답의 `frame-ancestors 'none'` 설정을 확인했다.

### 2026-12-10 — 027의 병행 강의

- 괴팅겐대 2026년 Semantic Web Practical의 RDF·SPARQL 강의, Stanford CS520의 두 조리기구 판매자 예제, Ontop의 두 대학 데이터베이스 실습을 027 한영판에 연결한다. 괴팅겐대 PDF 9·14·22쪽과 Stanford PDF 15·16쪽을 확인했다. 두 PDF는 제공처 원본을 펼쳐 보는 기능과 직접 링크를 제공한다.

### 2026-12-10 — 전 회차 공개 강의 자료

- 001–052의 자료 영역 첫 항목에 회차별로 확인한 원본을 배치한다. 개정 PPTX 발췌, 공개 강의 PDF, 발표자가 공개한 뷰어를 사용한다. LaBRI와 Mannheim의 자료는 기존 쪽별 안내와 직접 링크를 유지한다.
- 공개 강의 자료를 새로 지정한 29편 중 044는 운영 온톨로지 8쪽을 다룬 Palantir 공식 기술 브리핑이다. 제조 디지털 트윈 045와 협동 로봇 안전 048은 공개 발표 PDF를 원본 사이트에서 열거나 내려받을 수 있다. 프레임 삽입을 지원하는 다른 발표는 본문에서 선택했을 때만 불러온다.

### 2026-12-10 — 001 도입 및 021 강의 본문 개정

- 001 한영판에서 온톨로지의 정의와 어원, 사람과 프로그램이 지식을 공유하는 문제, 개인 지식 창고를 만드는 동기를 연결한다. 참고 수업 목록은 접이식 표에, Stanford 영상은 본문 끝에 둔다. 002와 003의 영상 옆에는 해당 회차에서 살펴볼 내용을 적는다.
- 021의 [Chaudhri 개정 설계 자료](https://github.com/vchaudhri/KG_Course/blob/63e6893bb1134a9b4accd249723b94da9d6f0b9a/slides/How_To_Create_A_Knowledge_Graph.pptx)는 4번의 스키마 설계, 25번의 개체와 유형, 33번의 관계 한정어, 35번의 실체화 순으로 배치한다. 원본 슬라이드 다음에 같은 회사 사례를 이어 가고, 역량 질문의 정식화는 [Mannheim 모델링 강의 9쪽](https://www.uni-mannheim.de/media/Einrichtungen/dws/Files_Teaching/Knowledge_Graphs/HWS2026/IE650_KG_10-Knowledge-Modeling.pdf#page=9)과 연결한다.
- 021의 네 슬라이드에는 원본 PPTX에 들어 있는 음성을 연결한다. 파일은 재생할 때 불러오며, PPTX 내부 경로와 해시는 자료 등록부에 기록한다.
- 021의 합성 RDF 데이터는 [개정 교재 연습문제 3.7](https://vchaudhri.github.io/KG_Course/questions/exercise_03_07.html)을 좁혀 직접 자회사, 공시 근거, 유효 기간의 답을 확인한다. 실습에서 기간의 시작일을 포함하고 종료일을 제외한다.

### 2026-12-10 — 001의 그래프 표기와 RDF 첫 설명

- [Stanford CS520 원본 PDF 9쪽](https://web.stanford.edu/class/cs520/What_Is_A_Knowledge_Graph.pdf#page=9)과 개정 슬라이드 3번에서 A·C는 정점이고 B는 간선의 이름이다. 두 정점으로 만들 수 있는 네 순서쌍을 적어서 집합의 곱과 부분집합을 설명한다. 이어 B를 가운데 칸에 놓아 그래프의 기록 한 줄을 만든다.
- 원본 PDF 10쪽과 개정 슬라이드 4번의 주어·술어·목적어를 Winterthur와 Ontario의 자매도시 관계로 읽는다. 한 줄을 Turtle로 적고, IRI·빈 노드·리터럴을 쓸 수 있는 위치를 [W3C RDF 1.1 §3.1](https://www.w3.org/TR/rdf11-concepts/#section-triples)과 대조한다.

### 2026-12-10 — 001부터 052까지 본문에서 읽는 원본 슬라이드

- 한영판 52편의 주요 그림을 해당 개념의 소제목 아래로 옮긴다. 슬라이드의 원본 출처는 바로 밑에 둔다. 001–003과 021의 하단 중복 목록을 정리했고, 027의 원본 영상 구간 및 병행 강의는 두 판매자의 표를 설명하는 자리에서 연결한다.
- 001–003의 첫 강의에서는 개정 슬라이드를 사용할 수 있는 9·10·11·12·13·14·33·42쪽의 대응을 유지하거나 추가한다. 2021년 강의 PDF 15쪽의 의미 정의 목록과 52쪽의 사진·장면 그래프는 제공처의 원본 페이지를 본문에서 바로 열어 읽는다. [강의 PDF](https://web.stanford.edu/class/cs520/What_Is_A_Knowledge_Graph.pdf)
- 002 개체 절에서는 왼쪽과 오른쪽 원이 모두 개체인 관계를 먼저 읽은 뒤, 클래스 소속과 해석의 식으로 넘어간다. 클래스 포함과 동치의 화살표를 각각 설명하고, 가족 예제에 관한 각주 성격의 문장을 본문에서 덜어낸다. [OWL 2 Primer](https://www.w3.org/TR/owl2-primer/)
- 외부 강의는 해당 쪽의 전체 원본을 사용한다. 009는 RDFS 정의역·치역 예제 17쪽, 017은 OWL API 데이터 속성 21쪽, 022는 Protégé 엔티티 편집 47쪽, 040은 MCP 요청 흐름 22쪽, 043은 추적 범위 48쪽을 읽는다. BFO·RAG 평가·ABAC·재현성은 공개 플레이어에 연결된 원본 장별 이미지로 표시한다.
- 외부 PDF는 본문 로딩 이후 해당 슬라이드가 화면 가까이에 올 때 자동으로 불러온다. 본문에 먼저 크기를 확보해 원본이 들어오는 동안 해설의 위치를 유지한다.
- 044와 048은 제공처가 프레임 삽입을 제한하거나 PDF가 내려받기 전용이어서, 같은 설명에 직접 대응하는 원본 전체 그림을 골랐다. 045는 ISO 23247의 수집·제어와 코어 계층이 한 페이지에 들어 있는 NIST 공개 보고서 13쪽을 사용한다. [Foundry 원본 구조도](https://www.palantir.com/docs/foundry/ontology/overview/) · [NIST 제조 디지털 트윈 보고서](https://doi.org/10.6028/NIST.AMS.400-2) · [NIST 분리 거리 연구 그림 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC5117641/#F1)

### 2026-12-11 — 001의 원본 그림과 004 도서관 실습

- 001의 PDF 15쪽은 친구 관계를 맺는 행동, WordNet의 두 가지 bank, 논리 공리, 고양이 사례, 단어 주변의 빈도까지 순서대로 다룬다. 58쪽의 단어 빈도 행으로 코사인 유사도를 계산한다. 34쪽의 데이터셋 링크, 41쪽의 고객·공급·투자 자료는 그림을 본문에 넣어 각각의 원과 화살표를 읽는다.
- 002·003은 PDF 13쪽의 `friends`와 개정 슬라이드 5장의 `knows`를 해당 그림에서 읽는다.
- 004는 책 개체 한 권을 따라 교과서 검색어, SKOS 상위 탐색, OWL의 클래스 소속, Schema.org의 교환 레코드와 SHACL의 ISBN 검사를 순서대로 실행한다. [교재 1장 분류체계](https://vchaudhri.github.io/KG_Course/What_is_a_Knowledge_Graph.html#taxonomy)
- 020은 괴팅겐 OWL 2 강의 PDF 27쪽의 계단 관계에서 `b`의 세 후보를 확인한다. 비반사성·반대칭성으로 닫히는 가지를 구분하고, 28쪽의 `c`까지 Python에서 재현한다. [원본 PDF 27쪽](https://www.dbis.informatik.uni-goettingen.de/Teaching/SemWeb/f-owl2.pdf#page=27)
- 023은 BFO 개요 그림의 독립·의존 지속체, 품질, 과정 단계를 읽고, 승인 사건과 회의록의 시간과 관계를 구분한다. 036은 질의 슬라이드의 다섯 부분을 교재의 ‘면적이 가장 큰 도시’ 질문으로 읽은 다음, 근거 검색의 범위를 다룬다. [BFO 개요](https://www.slideshare.net/slideshow/the-six-category-ontology-basic-formal-ontology-and-its-applications/21855790) · [질의 해석 교재](https://vchaudhri.github.io/KG_Course/How_Do_Users_Interact_With_a_Knowledge_Graph.html)

### 2026-12-12 — 001 학습 목표와 영상 구간별 읽기

- 2021년 원본 PDF 1–66쪽과 공개 강의 노트를 대조했다. 도입에서 공개 강의의 목표, 001편에서 직접 다룰 일, 연재 전체의 범위를 구분해 적었다. 본문 원본 26·35·43·49·63쪽에는 검색 결과, 출생지 질의, 질문별 매핑, 개체·관계 추출, 그래프 임베딩 순으로 해설을 붙였다. [원본 PDF](https://web.stanford.edu/class/cs520/What_Is_A_Knowledge_Graph.pdf) · [강의 노트](https://web.stanford.edu/class/cs520/2020/notes/What_is_a_Knowledge_Graph.html)
- 영상 아래의 접이식 표는 13개 원본 범위를 이어서 읽게 한다. 영상 시간은 사용자가 제공한 탐색 구간을 사용했다. 자동 자막과 음성은 현재 실행 환경에서 직접 열람되지 않아 발화나 정확한 슬라이드 전환 시각을 확인한 근거로 사용하지 않았다. 002–052편의 후속 자막 대조는 별도 범위다.
- PDF 35쪽에는 지도에 표시할 질의가 적혀 있고 지도 그림은 34쪽의 데이터셋 연결을 묘사한다. 58쪽의 거리 설명과 본문에서 계산한 내적·코사인 유사도는 별도로 표기한다.
