# AI 시스템·논문·연구 질문 아카이브 설계

작성·출처 확인일: 2026-12-04 (Asia/Seoul)

문서 상태: 구현 및 사용자 검토를 위한 설계 초안. 이 문서의 시스템 후보, 연구 질문, 출처 확인은 Jiho의 선정이나 공개 승인을 대신하지 않는다.

## 1. 목적과 편집 원칙

뉴스 옆에 실제 프로그램·모델·프레임워크를 탐색하는 공간을 둔다. 고전 시스템부터 최근 시스템까지 원논문, 공식 운용 기록, 코드, 평가와 연결한다. Jiho가 직접 확인한 후 선정하며, 역사적 영향·구조적 독창성·재현 가능성·실제 유용성·학습 가치 중 무엇을 이유로 선정했는지 기록한다.

기본 연결은 **시스템 → 과업·방법·적용 분야 → 논문·평가 관찰 → 연구 질문**이다. ‘우수함’은 타입이나 모델 크기에서 자동 추론하지 않고 별도의 선정 기록으로 남긴다. 큰 딥러닝 모델, 널리 알려진 기관, 인용이 많은 논문이라는 사실만으로 선정 상태를 바꾸지 않는다.

이 문서는 다음을 구별한다.

- 분류: 어떤 종류이며 어디서 무엇을 하는가.
- 근거: 어떤 문서나 관찰로 무엇을 확인했는가.
- 판단: Jiho가 어떤 이유로 가치가 있다고 평가했는가.
- 공개: 어느 기록을 언제 방문자에게 보여주기로 했는가.

한 시스템의 성공은 과업·버전·환경·예산의 범위를 갖는다. 원논문의 제한된 성취를 범용 능력으로 확대하지 않는다. 역사적 문헌의 실패 사례를 현재 모든 시스템이 해결하지 못한 문제로 바꾸지 않는다.

## 2. 메뉴별 객체와 역할

| 메뉴 | 중심 객체 | 독자의 질문 |
| --- | --- | --- |
| Research | Jiho의 연구 프로젝트, 본인 논문, 실험, 연구 질문 | 무엇을 연구하며 어떤 결과를 냈는가? |
| Writing | Jiho가 쓴 글, 강의 해설, 연재 | 무엇을 읽고 배우며 설명했는가? |
| News | 날짜가 있는 사건 | 무엇이 언제 바뀌었는가? |
| Systems / Selected Systems | 프로그램, 모델, 프레임워크, 사용자 선정 기록 | 어떤 시스템을 확인하고 선정했는가? |

서로 관련된 항목은 연결하되 같은 글 목록을 메뉴 제목만 바꿔 반복하지 않는다. 외부 논문은 `Publication`으로 한 번 등록하고, Research의 연구 맥락·Writing의 해설·Systems의 원논문 참조가 그 레코드를 가리킨다. 논문을 읽었다는 사실과 논문의 저자라는 사실은 별도 관계다.

첫 화면의 선정 목록은 사용자 검토가 끝난 항목으로 구성한다. 후보 조사와 선정 화면을 구현 단계에서 구별하고, 데이터의 `candidate` 상태를 화면 문구나 정렬 때문에 ‘추천 완료’로 보이게 하지 않는다.

## 3. 다축 분류: 단일 ‘도메인’ 트리로 합치지 않는다

| 축 | 답하는 질문 | 예시 |
| --- | --- | --- |
| 객체 종류(Entity type) | 이것은 무엇인가? | 시스템, 모델, 도구, 프레임워크, 벤치마크, 데이터셋, 기관, 연구 프로그램, 논문 |
| 적용 분야(Application domain) | 어디에 쓰이는가? | 로봇, 교통, 우주, 제조, 의료, 기상, 기후, 금융, 교육, 생명과학, 법률, 에너지, 보안 |
| 수행 과업(Task) | 무엇을 해결하는가? | 인식, 번역, 전사, 추천, 예측, 진단 보조, 계획, 일정 수립, 제어, 증명, 검색, 설계 |
| 학습·추론 방법(Method) | 어떤 방법을 쓰는가? | 기호 추론, 탐색, 제약 만족, 확률 추론, 인과 추론, 통계적 학습, 심층 학습, 강화학습, 진화 계산, 최적화 |
| 모델·시스템 구조(Architecture) | 어떤 구성인가? | 신경망, Transformer, 그래프 신경망, 확률 그래프 모형, 지식베이스, 계획기+실행기, 신경기호 결합 |
| 실행 역할(Operational role) | 전체 작업에서 어떤 역할인가? | 독립 프로그램, 에이전트, 다중 에이전트 구성원, 실행 하네스, 평가 하네스, 검색기, 검증기 |
| 데이터·자원 조건(Data and resources) | 어떤 조건에서 작동하는가? | 데이터 규모, 스트리밍, 온라인/오프라인 학습, 실시간 제약, 시간·메모리·연산·비용 |
| 시대·버전(Version and chronology) | 언제의 무엇인가? | 첫 발표, 운용, 코드 릴리스, 평가일, 계승·파생 관계 |
| 근거(Evidence) | 무엇으로 확인했는가? | 원논문, 공식 기록, 코드 확인, 독립 평가, 사용자 재현 |
| 선정(Curation) | 왜 여기에 넣었는가? | 역사적 영향, 구조적 독창성, 재현 가능성, 유용성, 학습 가치 |

### 3.1 ML·신경망·DL·확률·기호의 관계

심층 학습은 기계학습 안에서 다룰 수 있다. 다만 ‘신경망’은 모델 구조를 가리키기도 하므로 모든 신경망 구조와 학습 행위를 동일한 개념으로 합치지 않는다. 독자용 탐색 경로로 AI → ML → 신경망 기반 학습 → DL을 제공할 수 있지만, 데이터에는 사용하는 구조와 학습 방법을 각각 남긴다. Goodfellow 등의 교재는 AI·ML·표현학습·DL의 포함 관계를 설명한다. [Deep Learning, Chapter 1](https://www.deeplearningbook.org/contents/intro.html).

확률 추론과 신경망, 기호 추론과 학습은 배타적인 선택지가 아니다. 하나의 시스템이 여러 방법을 사용한다. 빅데이터는 지능 방법보다 데이터·시스템 조건에 가깝다. 에이전트·하네스도 DL·확률 추론과 같은 층의 분류가 아니다.

‘복합 시스템’이라는 라벨만 붙이지 말고 구성요소, 각 구성요소의 역할, 정보 전달 관계를 기록한다. DARPA·MCC 같은 기관, 기관의 연구 프로그램, 실제 소프트웨어도 서로 다른 객체로 둔다.

### 3.2 관계 사전의 초안

| 관계 | 의미 |
| --- | --- |
| `performsTask` | 시스템이 수행하는 과업 |
| `appliedIn` | 적용 분야 |
| `usesMethod` | 사용하는 학습·추론 방법 |
| `hasComponent` | 시스템의 구성요소 |
| `developedBy` | 개발 주체 |
| `fundedBy` | 지원 주체 |
| `describedIn` | 시스템을 기술한 문헌 |
| `evaluatedBy` | 특정 시스템 버전을 평가한 관찰 |
| `addresses` | 시스템·논문이 다루는 연구 질문 |
| `supports` / `challenges` | 근거가 특정 주장을 뒷받침하거나 반례를 제시 |
| `isVersionOf` / `derivedFrom` | 버전·계승 관계 |
| `discussedIn` | 블로그 글에서 해설한 대상 |

이 이름들은 확장안이다. 실제 Onto_base schema에 허용 관계를 추가하고 검증한 뒤 사용한다. 기존 `uses`, `part_of`, `derived_from` 등을 재사용할 때에도 의미가 일치하는지 먼저 확인한다. 임의의 새 이름을 기존 builder가 지원한다고 가정하지 않는다.

`broader/narrower`는 같은 facet의 개념 사이에 사용한다. 시스템→방법 또는 시스템→도메인은 typed relation으로 표현한다. 관계가 있다는 사실과 부모·자식이라는 사실을 혼동하지 않는다.

## 4. Onto_base 확장과 공개 export

Onto_base의 엔터티별 Markdown/YAML, 안정적인 ID, 명시적 typed relation, 그래프 생성 방식을 유지한다. 블로그용 namespace를 추가하고, 사용 중인 schema 및 builder의 버전을 고정한 상태에서 블로그 전용 입력에 대해 실제 builder를 실행한다. 기존 비공개 운영 graph를 통째로 복사해 정적 사이트에 넣지 않는다.

### 4.1 추가 검토할 타입

`System`, `SoftwareFramework`, `Organization`, `ResearchProgram`, `Publication`, `ResearchQuestion`, `Claim`, `EvaluationObservation`, `Concept`, `CurationDecision`을 검토한다. 기존 `Model`, `Tool`, `HarnessComponent` 등은 의미가 일치할 때 재사용한다. 운영 역할을 나타내는 `AgentRole`을 역사적 AI 시스템의 범용 객체 타입으로 쓰지 않는다.

### 4.2 공개 과정

1. 블로그 전용 엔터티를 작성한다.
2. export manifest에 공개할 엔터티 ID를 명시한다.
3. 허용 필드·관계만 선택한다.
4. 선택한 엔터티 사이의 승인된 관계만 export한다.
5. 프로그램 카드·타임라인·연구 질문·지능 시각화는 같은 검증된 결과를 사용한다.

공개 export에서 운영 `Lesson/Experience`, 비공개 `Resource`, 내부 경로, `source_file/source_line`, inferred relation, ambiguous relation은 기본적으로 제외한다. 공개 출처는 `source_url`, `source_title`, `source_date`, `source_locator` 같은 명시적 필드로 관리한다. 공개 manifest에 없는 ID를 간접 관계를 따라 자동으로 노출하지 않는다.

기존 비공개 저장소의 파일 경로나 운영 기록은 출처 문헌이 아니다. 공개 파일에는 외부 독자가 열어볼 수 있는 공식 자료·논문 주소를 제공한다. 상세 내부 빌드 경로가 필요하면 비공개 검증 기록에 유지한다.

### 4.3 확인·선정·공개 상태를 분리

| 필드 | 상태 예시 |
| --- | --- |
| `reading_status` | metadata_only, abstract_read, relevant_sections_read, full_text_read |
| `verification_status` | source_checked, code_inspected, independently_evaluated, reproduced_by_jiho |
| `curation_status` | candidate, under_review, selected, rejected |
| `publication_status` | private, draft, published, archived |

출처를 확인했다고 사용자가 선정한 것이 아니다. 코드가 있어도 재현한 것은 아니다. 오늘 실행하기 어려운 역사적 시스템은 공식 운용 기록을 근거로 선정할 수 있다. 선정은 이유와 작성자·날짜를 가진 별도 기록이며 자동 추론 대상이 아니다.

### 4.4 빌드 검증

- ID 유일성, target 존재, 허용 type·relation.
- 같은 facet 계층의 순환 여부.
- 기관·논문·연구 프로그램을 시스템으로 잘못 등록하지 않았는지.
- 특정 버전의 평가를 후속 버전·시스템 전체로 확대하지 않았는지.
- 공개된 선정 카드의 사용자 선정 기록과 날짜가 존재하는지.
- 원문 읽기, 코드 검사, 독립 평가, 사용자 재현을 구별했는지.
- 공개 export에 비공개 ID·경로·운영 내용·추론 관계가 들어가지 않았는지.
- `unknown`과 `false`, `not assessed`와 `failed`를 구별했는지.

## 5. 표준 도입 범위

YAML과 정적 JSON 그래프를 유지하면서 SKOS식 개념 모델과 출처 필드를 채택한다. RDF 저장소나 브라우저 추론 엔진을 즉시 도입하는 것은 요구사항이 아니다. 필요할 때 JSON-LD export로 교환 가능성을 더한다.

| 표준 | 이번 단계에서 사용할 부분 | 뒤 단계에서 검토할 부분 | 공식 출처 |
| --- | --- | --- | --- |
| RDF | ID와 주어–관계–목적어 그래프 모델 | triple store, SPARQL 서버 | [RDF 1.1 Concepts](https://www.w3.org/TR/rdf11-concepts/) |
| SKOS | 한국어·영어 이름, 별칭, 정의, facet, 상하위·연관 관계 | 전 분야의 완전한 형식화 | [SKOS Reference](https://www.w3.org/TR/skos-reference/) |
| PROV | 출처, 작성·검토 주체, 검토일, 주장 생성 근거 | 모든 편집 행동에 전체 PROV 체계 적용 | [PROV-O](https://www.w3.org/TR/prov-o/) |
| JSON-LD | 정적 데이터 교환용 export | 화면의 런타임 처리 의존 | [JSON-LD 1.1](https://www.w3.org/TR/json-ld11/) |
| SHACL | RDF 교환 시 타입·필수관계 검증 | 소규모 YAML 초기 구현의 필수 의존성 | [SHACL](https://www.w3.org/TR/shacl/) |

각 표준의 소개·데이터 모델·관련 용어 설명을 확인했다. 이 표는 확인한 안정적인 명세를 근거로 한 설계 선택이며, 2026년 모든 후속 명세의 변경 사항을 전수 비교했다는 뜻은 아니다.

**용어 충돌 주의:** PROV의 `prov:Agent`는 활동에 책임을 지는 주체를 뜻한다. LLM 자율 에이전트와 동일한 뜻으로 매핑하지 않는다. 동명 시스템, 버전, 계승 관계를 `owl:sameAs`로 합치지 않는다. 필요한 관계는 `isVersionOf`, `derivedFrom`, 신중한 개념 매핑으로 표현한다.

## 6. 연구 질문의 상태와 증거

‘미해결 문제 목록’은 시간이 지나도 고정된 실패 선언이 되기 쉽다. 초기 제목은 **연구 질문과 남은 한계**가 적합하다. 질문은 시스템·논문·주장·평가 관찰과 연결하고 다음 상태를 구별한다.

| 상태 | 뜻 |
| --- | --- |
| `research_question` | 후속 읽기·평가로 추적할 질문 |
| `demonstrated_failure` | 명시한 버전과 조건에서 관측한 실패 |
| `theoretical_limit` | 명시한 가정 아래의 이론적 한계 |
| `disputed_claim` | 해석이나 증거가 충돌하는 주장 |
| `resolved_for_scope` | 명시한 범위 안에서 해결 근거가 확보됨 |

이번 JSON의 16개 항목은 모두 `research_question`이다. 기준 문장은 후속 검토를 위한 제안이며 원논문이 그대로 제시한 공식 해결 조건은 아니다. `lastSourceChecked`는 URL과 기록한 범위를 확인한 날짜다. 2026년 현재 해당 문제의 해결 여부를 판정한 날짜가 아니다.

연구 질문에는 관측된 시스템 버전, 환경, 과업, 논문의 주장 범위, 반례, 해결 판정에 필요한 증거, 마지막 검토일을 차차 추가한다. 2024년 논문의 ‘현재 모델’은 2024년 실험 대상을 의미하며 최신 모델을 자동 포함하지 않는다.

### 6.1 출처별 연도 구별

- 추천 피드백 논문은 2017년 초판과 2018년 학회·개정판이 있으므로 연도 하나를 무작정 복사하지 않는다.
- 기후 내부 변동 논문은 DOI 문자열에 2024가 있지만 정식 발행일은 2025-08-26이다.
- 학회 개최 연도, proceedings 발행 연도, arXiv 제출일, 최종 개정일은 필요에 따라 각각 기록한다.
- 출처를 확인한 날짜와 평가를 수행한 날짜를 구별한다.

## 7. 하단 시각화: 지능의 경계

추천 제목: **지능의 경계 — 무엇을 해냈고, 무엇을 더 확인해야 하는가**.

합의된 단일 종합 지능 점수가 존재한다고 가정하지 않는다. 임의의 가중치로 시스템을 한 줄에 세우거나, 다른 실험의 서로 다른 점수를 평균해 IQ처럼 표시하지 않는다. ‘아직 자료를 읽지 않음’은 낮은 능력 점수가 아니며 ‘평가 없음’은 실패가 아니다.

### 7.1 능력 × 조건 × 근거 × 사용자 판단

| 층 | 후보 항목 |
| --- | --- |
| 능력 | 지각, 추상화와 새 규칙 발견, 계획, 세계와의 상호작용, 기억·지속 학습, 도구 사용·협업, 실패 감지·복구, 설명·검증 |
| 조건 | 알려진/새로운 과업, 완전/부분 관측, 정적/변화 환경, 시뮬레이션/실제 운용, 사람 개입/자율 수행, 경험·시간·비용 예산 |
| 근거 | 원문 미검토, 특정 조건에서 확인, 반례 확인, 결과 상충, 적용 범위 밖 |
| 사용자 판단 | Jiho의 해석, 선정 이유, 근거 링크, 작성·갱신일 |

색상은 종합 지능의 높낮이보다 근거 확인 상태에 대응시킨다. 실제 측정값이 승인되어 추가되면 지표명·분모·환경·모델 버전·평가일을 함께 표시한다. 서로 비교할 수 없는 점수는 같은 축에서 정렬하지 않는다. 같은 숫자 척도를 쓴다고 같은 능력을 측정하는 것은 아니다.

셀을 선택하면 관측 범위와 출처, 반례, 사용자 판단의 근거를 보여준다. 초기 시각화의 빈 셀은 미평가로 남긴다. 프로그램·모델 수가 늘어도 이 규칙을 유지한다. 무거운 3D 그래프보다 2D 행렬·타임라인·필터를 우선 검토해 기존 글 읽기 성능을 지킨다.

### 7.2 역사적 판단과 현재 판단

시스템을 고르면 당시의 성취, 자원, 과업, 사람 개입 수준, 이후 밝혀진 한계를 보여준다. 타임라인은 기술이 단순히 ‘더 똑똑해졌다’고 주장하기보다 관측과 해석의 변화를 보여준다.

다음 셋은 따로 기록한다.

1. 사람이 어렵다고 여긴 과업.
2. 특정 AI 시스템이 어려움을 겪은 과업.
3. 연구자나 Jiho가 채택한 지능 정의.

Chollet의 [On the Measure of Intelligence (2019)](https://arxiv.org/abs/1911.01547)는 과업의 기술 수준만으로 지능을 재는 문제를 지적하고 사전 지식·경험·일반화 난도를 고려한 기술 습득 효율을 제안한다. 이는 활용 가능한 연구 관점이며 유일하게 합의된 정의로 표시하지 않는다. 공식 메타데이터·초록·버전 기록을 확인했으며 형식화 전체를 정독한 것은 아니다.

### 7.3 평가 시점과 버전이 달라지는 사례

ARC-AGI-3의 [2026년 기술 보고서](https://arcprize.org/media/ARC_AGI_3_Technical_Report.pdf)는 특정 과거 평가 시점의 모델들을 설명한다. [공식 Results](https://arcprize.org/results)와 [현재 benchmark 소개](https://arcprize.org/arc-agi/3)는 이후의 평가·구성 정보를 반영한다. 따라서 보고서 발행일, 실험 수행일, 모델 버전, benchmark 버전과 출처 확인일을 나눠야 한다. 오래된 보고서의 결과를 현재형 능력 판정으로 재사용하지 않는다.

초기 자료에는 ARC 점수나 모델 간 순위를 넣지 않는다. 사용자 검토 후 특정 평가를 추가하더라도 해당 평가의 성공을 다른 모든 지능 문제의 해결로 확대하지 않는다. 공식 소개·공식 결과 페이지와 기술 보고서의 초록·날짜 관련 정보를 확인했으며 모든 평가 프로토콜과 개별 실행은 검증하지 않았다.

필수 후보 필드: `system_version`, `evaluation_version`, `evaluated_at`, `reported_at`, `checked_at`, `scope`, `metric`, `value`, `limitations`, `judgment_author`, `judgment_updated_at`.

## 8. 열람 및 검증 범위

이번 자료는 분류 설계와 연구 질문 등록을 위한 조사다. 다음을 수행한 것으로 표시하지 않는다: 전체 논문 정독, 모든 후속 문헌 확인, 코드 실행, 독립 재현, Jiho의 직접 평가, 최종 선정.

- W3C 명세는 소개·데이터 모델·관련 용어를 확인했다.
- Deep Learning 교재는 소개와 개념 포함 관계를 설명하는 부분을 확인했다. 교재의 역사적 평가 문장을 현재의 보편적 사실로 사용하지 않는다.
- 대부분의 논문은 공식 메타데이터와 초록을 확인했다.
- WeatherBench 2는 관련 본문 절을 확인했다.
- 기후 내부 변동 논문은 출판일·초록·일반 독자 요약을 확인했다.
- 의료 영상 논문과 AlphaFold 3는 출판사 원문에서 검색으로 반환된 관련 본문을 확인했다. 직접 열기 오류가 있었으며 전체 정독으로 표시하지 않는다.
- 아래 각 질문의 `readingScope`가 해당 항목의 실제 열람 범위를 우선한다.

추가 읽기 후보인 [Loss of plasticity in deep continual learning (Nature, 2024)](https://www.nature.com/articles/s41586-024-07711-7)는 초록과 검색 본문 발췌를 확인했다. 초기 JSON의 대표 출처는 그 뒤의 ICML 2026 논문으로 두되, 2024년 관측과 2026년 분석·개선안을 서로 대체되는 주장으로 합치지 않는다.

## 9. 초기 연구 질문 16개

아래 목록은 `research-questions.json`과 같은 후보 자료다. 각 항목은 특정 자료에서 출발한 추적 질문이며 분야 전체의 불가능성이나 현재 모든 시스템의 실패를 뜻하지 않는다. 선정 및 공개 승인 기록은 아직 없다.

### 01. 긴 로봇 작업과 새로운 환경 (Long-horizon robot tasks in new environments)

- ID: `rq-robotics-long-horizon-generalization`
- 분야: `robotics`
- 상태: `research_question` — 추적 질문, 현재 미해결 판정 아님
- 질문: 여러 방을 이동하고 물체 상태를 바꾸는 긴 작업을 새로운 장면과 물체 조합에서도 끝낼 수 있는가?
- Question: Can a robot complete long tasks that span rooms and change object states in new scenes and object combinations?
- 제안 검토 기준: 부분 성공과 완전 성공을 구분하고, 새로운 장면·물체 조합에서 반복 실행하며 중간 실패 복구와 사람 개입을 기록한다. 이 기준은 후속 검토를 위한 제안이며 분야 전체의 해결 판정이 아니다.
- Proposed review criteria: Separate partial from complete success, repeat trials in new scenes and object combinations, and record recovery from intermediate failures and human interventions. These are proposed review criteria, not a claim that the entire field has been resolved.
- 출발 자료: [2026 BEHAVIOR Challenge (2026)](https://behavior.stanford.edu/challenge/)
- 실제 열람 범위: 공식 챌린지 소개, 일정, 과제 개요, 평가 지표 설명과 Why Participate 구간을 확인했다. 전체 평가 규칙·실행 결과·코드를 정독하거나 재현하지 않았다.
- Reading scope: Read the official challenge overview, dates, task summary, metric description, and Why Participate section. Full evaluation rules, run results, and code were not comprehensively reviewed or reproduced.
- 마지막 출처 확인: 2026-12-04

### 02. 자율주행의 폐루프 상호작용 (Closed-loop interaction in autonomous driving)

- ID: `rq-driving-closed-loop-interaction`
- 분야: `mobility`
- 상태: `research_question` — 추적 질문, 현재 미해결 판정 아님
- 질문: 기록된 주행 궤적을 잘 따라가는 성능이 다른 차량이 반응하는 폐루프 환경에서도 유지되는가?
- Question: Does performance at matching recorded trajectories transfer to closed-loop environments in which other road users react?
- 제안 검토 기준: 상호작용을 포함하는 폐루프 평가에서 흔한 상황과 드문 상황의 충돌·진행·승차감 지표를 구분한다. 시뮬레이터, 타 차량 정책, 초기 조건과 시스템 버전을 함께 기록한다.
- Proposed review criteria: Use closed-loop evaluations with interaction, separating collision, progress, and comfort results for common and rare scenarios. Record the simulator, other-agent policies, initial conditions, and system version.
- 출발 자료: [Towards learning-based planning: The nuPlan benchmark for real-world autonomous driving (2024)](https://arxiv.org/abs/2403.04133)
- 실제 열람 범위: arXiv 공식 메타데이터와 초록, ICRA 2024 camera-ready 표기를 확인했다. 본문·부록·벤치마크 결과를 전체 정독하지 않았다.
- Reading scope: Read the official arXiv metadata and abstract and checked the ICRA 2024 camera-ready designation. The full paper, supplement, and benchmark results were not comprehensively reviewed.
- 마지막 출처 확인: 2026-12-04

### 03. 작업 계획과 동작 계획의 결합 (Combining task and motion planning)

- ID: `rq-planning-discrete-continuous-feasibility`
- 분야: `planning-and-scheduling`
- 상태: `research_question` — 추적 질문, 현재 미해결 판정 아님
- 질문: 이산 작업 순서와 연속 기하·물리 제약을 함께 만족시키는 계획을 제한된 계산 시간 안에 찾고 실행할 수 있는가?
- Question: Can a system find and execute a plan that jointly satisfies discrete task order and continuous geometric and physical constraints within a limited computation budget?
- 제안 검토 기준: 계획 생성과 실제 실행을 분리하고 실행 가능성, 계산 시간, 실패 조건을 기록한다. 환경이 바뀐 경우의 재계획은 별도 실험 조건으로 비교한다.
- Proposed review criteria: Separate plan generation from execution, recording feasibility, computation time, and failure conditions. Evaluate replanning after environmental changes as a distinct experimental condition.
- 출발 자료: [Integrated Task and Motion Planning (2021)](https://www.annualreviews.org/content/journals/10.1146/annurev-control-091420-084139)
- 실제 열람 범위: 출판사 페이지의 저자·발행일·초록을 확인했다. 초록은 이산 작업 계획, 이산·연속 최적화, 연속 동작 계획의 결합을 설명한다. 리뷰 본문 전체는 읽지 않았다.
- Reading scope: Read publisher metadata, publication dates, and the abstract, which describes the combination of discrete task planning, discrete-continuous optimization, and continuous motion planning. The full review was not read.
- 마지막 출처 확인: 2026-12-04

### 04. 번역의 원문 충실도 (Source faithfulness in machine translation)

- ID: `rq-translation-source-faithfulness`
- 분야: `language`
- 상태: `research_question` — 추적 질문, 현재 미해결 판정 아님
- 질문: 유창하지만 원문에 없는 내용을 만드는 번역 오류를 언어쌍과 데이터 규모가 달라도 검출하고 줄일 수 있는가?
- Question: Can a system detect and reduce fluent translations that invent source-unsupported content across language pairs and resource levels?
- 제안 검토 기준: 언어쌍별 오류 유형, 원문 충실도에 대한 인적 판정, 탐지율과 오탐률을 기록한다. 저자원 언어 및 영어가 포함되지 않은 번역 방향을 별도로 확인한다.
- Proposed review criteria: Record error types by language pair, human judgments of source faithfulness, detection rates, and false positives. Evaluate low-resource and non-English-centric translation directions separately.
- 출발 자료: [Hallucinations in Large Multilingual Translation Models (2023)](https://aclanthology.org/2023.tacl-1.85/)
- 실제 열람 범위: ACL Anthology 공식 메타데이터와 초록을 확인했다. 본문 실험 설정·표·모델별 결과를 전체 정독하지 않았다.
- Reading scope: Read the official ACL Anthology metadata and abstract. Experimental settings, tables, and model-specific results in the full paper were not comprehensively reviewed.
- 마지막 출처 확인: 2026-12-04

### 05. 음성 인식의 언어·환경 범위 (Language and environment coverage in speech recognition)

- ID: `rq-speech-language-environment-coverage`
- 분야: `speech`
- 상태: `research_question` — 추적 질문, 현재 미해결 판정 아님
- 질문: 평균 음성 인식 성능이 좋아져도 저자원 언어·방언·녹음 환경에 성능 공백이 남는가?
- Question: Do performance gaps remain for low-resource languages, dialects, and recording conditions despite improvements in average speech-recognition accuracy?
- 제안 검토 기준: 언어·화자·환경별 WER 또는 CER를 확인하고 학습량과 레이블 예산을 통제한다. FLEURS의 다국어 범위를 출발점으로 삼되 방언·잡음에 관한 주장은 별도 데이터와 출처로 검증한다.
- Proposed review criteria: Measure WER or CER by language, speaker, and environment while controlling training data and label budgets. Use FLEURS as a multilingual starting point; validate dialect and noise claims with additional data and sources.
- 출발 자료: [FLEURS: Few-shot Learning Evaluation of Universal Representations of Speech (2022)](https://arxiv.org/abs/2205.12446)
- 실제 열람 범위: arXiv 공식 메타데이터와 초록을 확인했다. FLEURS가 다국어 저자원 음성 이해 평가를 목적으로 한다는 범위만 확인했으며 방언·잡음 평가의 직접 근거로 사용하지 않는다.
- Reading scope: Read the official arXiv metadata and abstract. Verified the benchmark's multilingual, low-resource speech-understanding scope; it is not used as direct evidence for dialect or noise evaluations.
- 마지막 출처 확인: 2026-12-04

### 06. 추천의 피드백과 장기 효용 (Feedback and long-term utility in recommendation)

- ID: `rq-recommendation-feedback-utility`
- 분야: `recommendation`
- 상태: `research_question` — 추적 질문, 현재 미해결 판정 아님
- 질문: 추천 결과가 다시 학습 데이터가 되는 피드백 과정에서 이용자의 실제 효용을 높이는가?
- Question: Does a recommender improve user utility when its recommendations influence the data used for subsequent training?
- 제안 검토 기준: 노출 편향과 추천 정책을 고려해 비교하고, 단기 클릭·오프라인 정확도와 장기 효용·다양성을 구분한다. 시뮬레이션의 결론을 실제 서비스의 결과로 자동 일반화하지 않는다.
- Proposed review criteria: Compare systems while accounting for exposure bias and recommendation policies, separating short-term clicks and offline accuracy from long-term utility and diversity. Do not automatically generalize simulation conclusions to deployed services.
- 출발 자료: [How Algorithmic Confounding in Recommendation Systems Increases Homogeneity and Decreases Utility (2018)](https://arxiv.org/abs/1710.11214)
- 실제 열람 범위: 공식 arXiv 초록·버전 기록·RecSys DOI 연결을 확인했다. 초판은 2017년, 학회 논문과 확인한 개정판은 2018년이다. 초록의 결과는 시뮬레이션에 관한 것이며 전체 실험을 재현하지 않았다.
- Reading scope: Read the official arXiv abstract, version history, and RecSys DOI link. The initial preprint is from 2017; the conference paper and inspected revision are from 2018. Abstract results concern simulations, which were not reproduced.
- 마지막 출처 확인: 2026-12-04

### 07. 게임의 새 환경 일반화 (Generalization to unseen game environments)

- ID: `rq-games-unseen-level-adaptation`
- 분야: `games`
- 상태: `research_question` — 추적 질문, 현재 미해결 판정 아님
- 질문: 익힌 게임 레벨의 고득점이 새로운 레벨과 조건에서의 빠른 적응으로 이어지는가?
- Question: Do high scores on trained game levels translate into fast adaptation to new levels and conditions?
- 제안 검토 기준: 학습·평가 환경을 분리하고 환경 다양성과 상호작용 샘플 수를 통제한다. 미지 레벨의 성과와 적응 곡선을 함께 기록하고, 같은 생성 규칙 안의 일반화와 규칙 자체가 달라진 전이를 구분한다.
- Proposed review criteria: Separate training and evaluation environments and control environment diversity and interaction budgets. Record held-out performance and adaptation curves, distinguishing generalization within a generator from transfer to changed rules.
- 출발 자료: [Leveraging Procedural Generation to Benchmark Reinforcement Learning (2020)](https://proceedings.mlr.press/v119/cobbe20a.html)
- 실제 열람 범위: PMLR 공식 논문 페이지의 저자·학회·초록을 확인했다. 전체 실험 프로토콜·레벨 생성 코드·재현 결과는 확인하지 않았다.
- Reading scope: Read the official PMLR authorship, venue, and abstract. Full experimental protocols, level-generation code, and reproduction results were not reviewed.
- 마지막 출처 확인: 2026-12-04

### 08. 영상 이해의 분포 이동 (Distribution shift in visual understanding)

- ID: `rq-vision-distribution-shift`
- 분야: `vision`
- 상태: `research_question` — 추적 질문, 현재 미해결 판정 아님
- 질문: 카메라·지역·시기·기관이 달라져도 영상 이해 성능과 예측 신뢰도가 유지되는가?
- Question: Do visual-understanding performance and predictive reliability hold across changes in cameras, locations, time periods, and institutions?
- 제안 검토 기준: 학습 분포 안과 밖을 구분하고 평균 성능, 최악 집단의 성능, 집단별 오차와 보정을 함께 본다. WILDS의 특정 평가 결과를 모든 영상 시스템의 현재 성능으로 확대하지 않는다.
- Proposed review criteria: Separate in-distribution and out-of-distribution results and inspect average performance, worst-group performance, group errors, and calibration. Do not extend specific WILDS findings to every contemporary vision system.
- 출발 자료: [WILDS: A Benchmark of in-the-Wild Distribution Shifts (2021)](https://proceedings.mlr.press/v139/koh21a.html)
- 실제 열람 범위: PMLR 공식 메타데이터와 초록, 데이터셋 변화 조건 설명을 확인했다. 전체 데이터셋·후속 리더보드·모델별 결과를 정독하지 않았다.
- Reading scope: Read official PMLR metadata, the abstract, and descriptions of dataset shifts. The complete datasets, subsequent leaderboards, and model-specific results were not comprehensively reviewed.
- 마지막 출처 확인: 2026-12-04

### 09. 의료 영상의 기관 간 일반화 (Cross-site generalization in medical imaging)

- ID: `rq-healthcare-cross-site-fairness`
- 분야: `healthcare`
- 상태: `research_question` — 추적 질문, 현재 미해결 판정 아님
- 질문: 한 기관에서 성능과 공정성이 좋은 의료 영상 모델이 다른 기관과 인구집단에서도 그 성질을 유지하는가?
- Question: Does a medical-imaging model that performs well and fairly at one site retain those properties across other sites and populations?
- 제안 검토 기준: 외부 기관과 집단별 오류·보정을 확인하고 적용 목적별 문턱값을 기록한다. 후향적 영상 분류 결과, 전향적 검증, 실제 진료 결과에 미친 영향은 별도의 근거로 관리한다.
- Proposed review criteria: Evaluate external-site and subgroup errors and calibration, recording thresholds for the intended use. Manage retrospective classification, prospective validation, and effects on clinical outcomes as separate evidence.
- 출발 자료: [The limits of fair medical imaging AI in real-world generalization (2024)](https://www.nature.com/articles/s41591-024-03113-4)
- 실제 열람 범위: 출판사 원문의 검색 결과로 초록, 연구 설계와 주요 결과의 일부를 확인했다. 직접 페이지 열기는 오류가 발생했고 부록까지 정독하지 않았다. 온라인 발행일은 2024-06-28이다.
- Reading scope: Read the abstract and excerpts of study design and main results returned from the publisher's page by search. Direct page opening failed; supplements were not comprehensively read. Online publication date is 2024-06-28.
- 마지막 출처 확인: 2026-12-04

### 10. 기상 예측의 극한 사건과 확률 (Extreme events and probabilities in weather forecasting)

- ID: `rq-weather-extremes-probabilistic-utility`
- 분야: `weather`
- 상태: `research_question` — 추적 질문, 현재 미해결 판정 아님
- 질문: 평균 예측 오차가 좋은 모델이 극한 현상의 확률·강도·지역·시점을 판단하는 데에도 유용한가?
- Question: Is a model with strong average forecast accuracy also useful for judging the probability, intensity, location, and timing of extreme events?
- 제안 검토 기준: 극한 사건의 충분한 표본, 확률 보정, 공간·시간 상관과 실제 관측을 확인한다. 운용 초기장, 재분석 초기장, 평가 기간과 지표를 명시하고 목적별 유용성을 별도로 평가한다.
- Proposed review criteria: Assess adequate extreme-event samples, probabilistic calibration, spatial and temporal correlations, and direct observations. Specify operational versus reanalysis initial conditions, evaluation periods, and metrics, and evaluate usefulness for the intended application.
- 출발 자료: [WeatherBench 2: A Benchmark for the Next Generation of Data-Driven Global Weather Models (2024)](https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2023MS004019)
- 실제 열람 범위: 출판사 본문의 평가 기간 설명(4.1), 재분석·실관측 차이(6.1), 운용 조건(6.2), 확률·극한 평가 논의(6.3)를 확인했다. 전체 부록과 최신 리더보드를 검증하지 않았다.
- Reading scope: Read publisher text on evaluation periods (4.1), reanalysis versus observations (6.1), operational conditions (6.2), and probabilistic and extreme-event evaluation (6.3). Full supplements and the latest leaderboard were not verified.
- 마지막 출처 확인: 2026-12-04

### 11. 기후 에뮬레이션의 내부 변동 (Internal variability in climate emulation)

- ID: `rq-climate-forced-response-internal-variability`
- 분야: `climate`
- 상태: `research_question` — 추적 질문, 현재 미해결 판정 아님
- 질문: 기후 에뮬레이터는 배출 경로에 따른 강제 반응을 배우는가, 특정 시뮬레이션의 내부 변동을 과적합하는가?
- Question: Does a climate emulator learn the forced response to emissions pathways, or overfit the internal variability of particular simulations?
- 제안 검토 기준: 여러 시뮬레이션의 앙상블 목표값, 새로운 배출 경로, 선형 기준선과 비교한다. 지역·변수별 결과와 목표값 구성 방식을 기록하고 깊은 모델의 우월성을 미리 가정하지 않는다.
- Proposed review criteria: Compare against ensemble targets from multiple simulations, new emissions pathways, and linear baselines. Record regional and variable-specific results and target construction, without presuming that deeper models perform better.
- 출발 자료: [The Impact of Internal Variability on Benchmarking Deep Learning Climate Emulators (2025)](https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2024MS004619)
- 실제 열람 범위: 출판사 페이지의 발행일, 초록과 일반 독자 요약을 확인했다. 전체 실험과 코드 실행은 확인하지 않았다. 정식 발행일은 2025-08-26이며 DOI의 2024는 발행 연도가 아니다.
- Reading scope: Read the publisher's publication date, abstract, and plain-language summary. Full experiments and code execution were not reviewed. Publication date is 2025-08-26; 2024 in the DOI is not the publication year.
- 마지막 출처 확인: 2026-12-04

### 12. 분자 구조와 동역학의 간극 (The gap between molecular structure and dynamics)

- ID: `rq-molecular-static-structure-dynamics`
- 분야: `life-sciences`
- 상태: `research_question` — 추적 질문, 현재 미해결 판정 아님
- 질문: 정적 분자 구조 예측이 동역학·다중 상태·물리적으로 타당한 상호작용까지 설명하는가?
- Question: Does static molecular-structure prediction also explain dynamics, multiple states, and physically valid interactions?
- 제안 검토 기준: 학습 이후 공개된 타깃, 원자 충돌과 입체화학, 실험 검증을 확인한다. 구조 예측의 성공과 기능·결합 친화도·진료 효과에 대한 주장을 별도로 평가한다.
- Proposed review criteria: Examine post-training targets, atomic clashes, stereochemistry, and experimental validation. Evaluate structure-prediction success separately from claims about function, binding affinity, or clinical effects.
- 출발 자료: [Accurate structure prediction of biomolecular interactions with AlphaFold 3 (2024)](https://www.nature.com/articles/s41586-024-07487-w)
- 실제 열람 범위: 출판사 원문 검색 결과의 초록과 Model limitations 관련 발췌에서 입체화학·환각·동역학·특정 타깃 정확도의 제한을 확인했다. 직접 페이지 열기는 오류가 발생했고 전체 본문·부록을 정독하지 않았다.
- Reading scope: Read the abstract and Model limitations excerpts from the publisher's indexed text, covering stereochemistry, hallucinations, dynamics, and target-specific accuracy. Direct opening failed; the full text and supplements were not comprehensively read.
- 마지막 출처 확인: 2026-12-04

### 13. 업무 에이전트의 반복 신뢰성 (Repeatable reliability in task agents)

- ID: `rq-agents-repeatable-policy-compliance`
- 분야: `agents`
- 상태: `research_question` — 추적 질문, 현재 미해결 판정 아님
- 질문: 업무 에이전트가 대화와 정책 제약 아래 반복 실행해도 일관되게 올바른 최종 상태를 만드는가?
- Question: Does a task agent consistently reach the correct final state across repeated runs under conversational and policy constraints?
- 제안 검토 기준: 반복 시행에서 모두 성공하는 신뢰성 지표, 최종 데이터베이스 상태, 규칙 위반, 중복 변경과 복구를 기록한다. pass^k와 pass@k를 구분하고 모델·사용자 시뮬레이터·도구·정책 버전을 고정한다.
- Proposed review criteria: Record reliability across repeated trials, final database state, policy violations, duplicate mutations, and recovery. Distinguish pass^k from pass@k and pin model, user simulator, tools, and policy versions.
- 출발 자료: [tau-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains (2024)](https://arxiv.org/abs/2406.12045)
- 실제 열람 범위: arXiv 공식 메타데이터와 초록을 확인했다. 2024년 실험 수치를 현재 모델의 성능으로 사용하지 않으며, 전체 프로토콜·코드를 정독하거나 재현하지 않았다.
- Reading scope: Read official arXiv metadata and the abstract. Experimental scores from 2024 are not treated as contemporary model performance; the full protocol and code were not comprehensively reviewed or reproduced.
- 마지막 출처 확인: 2026-12-04

### 14. 에이전트의 외부 지시와 작업 완수 (Untrusted instructions and task completion in agents)

- ID: `rq-agents-untrusted-input-task-completion`
- 분야: `security`
- 상태: `research_question` — 추적 질문, 현재 미해결 판정 아님
- 질문: 도구 사용 에이전트가 외부 자료의 악성 지시를 따르지 않으면서 원래 사용자 작업을 완수하는가?
- Question: Can a tool-using agent avoid malicious instructions in external content while still completing the user's intended task?
- 제안 검토 기준: 공격 성공률과 정상 작업 성공률을 별도 축으로 기록한다. 적응적 공격, 도구 권한과 환경 버전을 고정하고 작업을 아무것도 하지 않아 공격에 노출되지 않은 경우를 성공적인 방어와 구분한다.
- Proposed review criteria: Measure attack success and legitimate task success separately. Specify adaptive attacks, tool permissions, and environment versions, and distinguish effective defense from agents that avoid exposure by doing no useful work.
- 출발 자료: [AgentDojo: A Dynamic Environment to Evaluate Prompt Injection Attacks and Defenses for LLM Agents (2024)](https://papers.nips.cc/paper_files/paper/2024/hash/97091a5177d8dc64b1da8bf3e1f6fb54-Abstract-Datasets_and_Benchmarks_Track.html)
- 실제 열람 범위: NeurIPS 공식 논문 페이지의 초록과 출판 정보를 확인했다. 특정 공격·방어 구현과 최신 모델 결과를 전체 검증하지 않았다.
- Reading scope: Read the abstract and publication information on the official NeurIPS paper page. Specific attack and defense implementations and results for current models were not comprehensively verified.
- 마지막 출처 확인: 2026-12-04

### 15. 지속 학습의 보존과 가소성 (Retention and plasticity in continual learning)

- ID: `rq-continual-learning-retention-plasticity`
- 분야: `continual-learning`
- 상태: `research_question` — 추적 질문, 현재 미해결 판정 아님
- 질문: 지속 학습 시스템이 이전 기술을 보존하면서 새 기술을 배우는 능력도 장기간 유지하는가?
- Question: Can a continual-learning system retain prior skills while preserving its ability to learn new skills over long sequences?
- 제안 검토 기준: 망각과 가소성 손실을 별도로 측정하고 긴 작업 순서, 메모리와 재학습 비용을 통제한다. 특정 가정 아래의 이론과 실험 범위를 명시하고 개선법의 효과를 모든 학습 상황으로 일반화하지 않는다.
- Proposed review criteria: Measure forgetting separately from loss of plasticity and control task-sequence length, memory, and retraining costs. State theoretical assumptions and experimental scope instead of generalizing a mitigation to every learning setting.
- 출발 자료: [Spectral Collapse Drives Loss of Plasticity in Deep Continual Learning (2026)](https://proceedings.mlr.press/v306/prakash26b.html)
- 실제 열람 범위: PMLR 공식 ICML 2026 논문 페이지의 메타데이터와 초록을 확인했다. 선형화된 ReLU 분석과 제안된 정규화의 실험 범위는 초록 수준으로 확인했으며 증명·전체 실험은 정독하지 않았다.
- Reading scope: Read metadata and the abstract on the official PMLR ICML 2026 page. The linearized ReLU analysis and proposed regularization experiments were inspected at abstract level; proofs and full experiments were not comprehensively read.
- 마지막 출처 확인: 2026-12-04

### 16. 지능 평가와 새로운 기술 습득 (Intelligence evaluation and novel skill acquisition)

- ID: `rq-intelligence-novel-skill-acquisition`
- 분야: `intelligence-evaluation`
- 상태: `research_question` — 추적 질문, 현재 미해결 판정 아님
- 질문: 기존 과업의 높은 점수가 새로운 규칙을 적은 경험으로 배우는 능력까지 뜻하는가?
- Question: Does a high score on existing tasks also demonstrate an ability to learn new rules from limited experience?
- 제안 검토 기준: 과업의 새로움, 사전 지식과 학습량, 추론 비용, 상호작용 수와 다른 과업으로의 전이를 명시한다. 지능 정의와 평가 범위를 기록하며 단일 벤치마크를 합의된 종합 지능 점수로 표시하지 않는다.
- Proposed review criteria: Specify task novelty, prior knowledge and training exposure, inference cost, interaction budgets, and transfer to other tasks. Record the adopted definition and scope; do not present one benchmark as a consensus measure of overall intelligence.
- 출발 자료: [On the Measure of Intelligence (2019)](https://arxiv.org/abs/1911.01547)
- 실제 열람 범위: arXiv 공식 메타데이터, 초록과 2019-11-25 v2 기록을 확인했다. 저자가 제안한 지능 정의의 요지를 확인했으며 전체 형식화·논증을 정독하지 않았다.
- Reading scope: Read official arXiv metadata, the abstract, and the 2019-11-25 v2 record. Inspected the author's proposed definition, but did not comprehensively read its full formalization and argument.
- 마지막 출처 확인: 2026-12-04
