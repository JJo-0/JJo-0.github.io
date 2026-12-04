# Programs 온톨로지와 공개 데이터 계약

이 문서는 Programs의 프로그램·기관·문헌·연구 질문을 어떤 개체와 관계로 기록하고, Jiho의 선정 여부를 어떻게 분리하는지 정의한다. 분류의 근거 확인과 선정·공개 승인은 서로 다른 기록이다.

## 1. Onto_base 연결 범위

입력은 이 블로그 저장소의 `docs/programs/ontology/`에 있는 개체 Markdown과 `docs/programs/publication.json`이다. 기존 Onto_base의 **개체별 Markdown + YAML frontmatter + 명시적 관계** 방식을 사용한다.

생성할 때는 다음으로 고정한 `tools/build_graph.py`의 `build(root=...)` 함수를 호출한다.

| 항목 | 고정값 |
|---|---|
| 원본 저장소 | `JJo-0/Onto_base` |
| 원본 commit | `f13398cb2ad0786167105e47c8131a1e62e11138` |
| builder Git blob | `730712559f9495a9b31ccc97edcc6c71a501bc0c` |
| builder에 전달하는 root | 이 저장소의 `docs/programs/ontology/` |
| 생성 파일 | `spaceship-ui/src/data/programs.generated.json` |

Bridge는 builder의 실제 바이트를 Git blob 방식으로 해시하여 일치하는 코드만 실행한다. 생성 호출에 Onto_base 저장소 전체를 입력하지 않으며, 그 저장소의 `graph.json`, 운영 에이전트, 경험·교훈·자원 기록을 읽거나 복사하지 않는다. 블로그 전용 원본에는 공개 가능한 자료만 기록한다.

출력에는 개체의 `file`, 관계의 `source_file`·`source_line`, 로컬 경로가 포함되지 않는다. 관계는 `declared`만 허용한다. 추론·동명이인 후보 관계는 근거를 검토하여 확정하기 전까지 공개 그래프의 관계로 넣지 않는다.

## 2. 개체 종류와 분류 축

| type | 의미 |
|---|---|
| `System` | 여러 구성요소를 연결해 과업을 수행하는 구체적인 시스템 |
| `Framework` | 다른 시스템을 구성하는 데 사용하는 소프트웨어 프레임워크 |
| `Model` | 특정 학습·추론 모델 |
| `Organization` | 기관·연구조직·기업; DARPA·MCC 등 |
| `Publication` | 논문·학술 보고서 등 출판물 |
| `EvidenceSource` | 공식 문서·발표·역사 기록 등 기타 근거 |
| `ResearchQuestion` | 범위와 확인할 증거를 명시한 연구 질문 |
| `Concept` | 아래 분류 축의 용어 |
| `EvaluationObservation` | 특정 시스템·버전·조건에서 얻은 평가 관찰 |
| `ImpactTopic` | 혜택·위험·영향받는 사람·사용 조건을 연결한 문헌 검토 주제 |

`Concept`만 `facet`을 가진다. 다음 축은 독립적으로 연결하며, 한 개체는 각 축에서 여러 개념과 관계를 가질 수 있다.

| facet | 답하는 질문 | 예 |
|---|---|---|
| `domain` | 어디에 적용하는가? | 로봇, 우주, 의료, 기후 |
| `task` | 무엇을 수행하는가? | 계획, 일정 수립, 번역, 인식 |
| `method` | 어떤 방법을 쓰는가? | 확률적 추론, 제약 최적화, 강화학습 |
| `architecture` | 내부를 어떻게 구성하는가? | 신경망, 복합 시스템 |
| `role` | 실행 과정에서 어떤 역할을 하는가? | 에이전트, 하네스 |
| `data_condition` | 어떤 데이터 조건에서 동작하는가? | 대규모 데이터, 제한된 표본 |
| `research_area` | 어느 연구축과 연결되는가? | 로보틱스, 지각, 평가, 거버넌스 |
| `capability` | 어떤 능력에 관한 관찰인가? | 일반화, 계획, 불확실성 판단 |
| `impact_area` | 어느 영향 맥락에서 살펴보는가? | 생명·안전, 보안·통제, 일·기회 |
| `benefit` | 어떤 편익을 검토하는가? | 안전, 접근성, 과학 연구 |
| `risk` | 어떤 위해·사회적 문제를 검토하는가? | 편향, 사생활 침해, 연쇄 실패 |
| `stakeholder` | 누구에게 영향이 가는가? | 노동자, 아동, 환자, 지역사회 |

방법과 도메인을 같은 배타적 분류에 넣지 않는다. `broader`는 같은 축 안의 상위 개념을 연결하며, 다중 상위 개념을 허용하되 순환을 금지한다. 관계의 자동 추론이나 상위 개념의 일괄 승계는 이 export 단계에서 수행하지 않는다.

## 3. 개체 파일 문법

ID는 `blog.`로 시작하고 영문 소문자·숫자·점·하이픈만 사용한다.

```text
^blog\.[a-z0-9][a-z0-9.-]*$
```

예를 들어 데이터 조건의 ID는 `blog.data-condition.large-scale-data`, 해당 `facet` 값은 `data_condition`으로 쓴다. 파일명과 표시명 대신 ID를 관계의 대상으로 사용한다. ID는 개체를 추적하는 동안 유지한다.

Pinned builder가 지원하는 좁은 frontmatter 문법을 사용한다. 첫 줄은 `---`이며, 메타데이터는 **따옴표 없는 한 줄 문자열**이다. 숫자처럼 보이는 `year`나 `metric_value`도 출력에서는 문자열이다. 여러 줄 scalar, YAML anchor, 중첩 객체, 메타데이터 배열은 허용하지 않는다. `relations:` 안의 항목은 두 칸 들여쓰기와 inline ID 배열을 사용한다.

```yaml
---
id: blog.system.remote-agent
type: System
label_ko: Remote Agent
label_en: Remote Agent
year: 1999
curation_status: candidate
publication_status: draft
verification_status: source_checked
relations:
  applied_in: [blog.domain.space]
  uses_method: [blog.method.symbolic-planning]
  described_by: [blog.source.remote-agent]
---
```

위 예제의 관계 대상도 각각 유효한 개체로 존재해야 한다. frontmatter 뒤 본문에는 읽은 위치·확인할 사항 등을 적을 수 있다. 본문은 생성 JSON에 복사되지 않지만 source digest에 포함된다.

모든 개체에는 `id`, `type`, `label_ko`, `label_en`이 필요하다. 알 수 없는 필드·종류, 중복 ID·키, `blog.` 밖의 ID, 로컬 파일 경로, symlink는 검사에서 거부한다.

### 허용 메타데이터

| 묶음 | 필드 |
|---|---|
| 식별·설명 | `id`, `type`, `label_ko`, `label_en`, `summary_ko`, `summary_en` |
| 시점 | `year`, `year_note_ko`, `year_note_en` |
| 한계·확인 질문 | `limitations_ko`, `limitations_en`, `verification_question_ko`, `verification_question_en` |
| 사용자 선정·공개 | `curation_status`, `publication_status`, `reviewed_by`, `reviewed_at`, `selection_reason_ko`, `selection_reason_en`, `published_at` |
| 출처 확인 | `verification_status`, `source_url`, `reading_scope_ko`, `reading_scope_en`, `source_checked_at` |
| 분류·연구 질문 | `facet`, `criterion_ko`, `criterion_en`, `status`, `scope_ko`, `scope_en` |
| 평가 관찰 | `metric_name`, `metric_value`, `metric_unit`, `system_version`, `evaluation_version`, `evaluated_at`, `observation_status` |
| 영향의 내용·조건 | `benefit_ko`, `benefit_en`, `risk_ko`, `risk_en`, `conditions_ko`, `conditions_en` |
| 영향의 근거 범위 | `benefit_scope_ko`, `benefit_scope_en`, `risk_scope_ko`, `risk_scope_en`, `benefit_evidence_status`, `risk_evidence_status` |

제공한 값은 모두 비어 있지 않은 문자열이어야 한다. `year`는 네 자리 연도 또는 `unknown`이다. 날짜는 유효한 `YYYY-MM-DD` 또는 시간대가 있는 ISO timestamp다.

`Publication`과 `EvidenceSource`에는 `source_url`, `reading_scope_ko`, `reading_scope_en`이 필수다. URL은 자격증명과 내부 주소가 없는 HTTPS 주소를 사용한다. 원문 전체·특정 절·초록·서지 중 실제로 확인한 범위를 reading scope에 쓴다. 초록 확인을 정독이나 독립 재현으로 표시하지 않는다.

## 4. 관계의 domain과 range

아래에서 **프로그램**은 `System`·`Framework`·`Model`을 뜻한다. 같은 개체·관계·대상으로 이루어진 edge를 두 번 선언할 수 없다.

| relation | From | To | 추가 조건 |
|---|---|---|---|
| `applied_in` | 프로그램, ResearchQuestion, Publication, ImpactTopic | Concept | `facet=domain` |
| `performs` | 프로그램 | Concept | `facet=task` |
| `uses_method` | 프로그램 | Concept | `facet=method` |
| `has_architecture` | 프로그램 | Concept | `facet=architecture` |
| `has_role` | 프로그램 | Concept | `facet=role` |
| `has_data_condition` | 프로그램 | Concept | `facet=data_condition` |
| `described_by` | 프로그램, Organization, ResearchQuestion, Concept, EvaluationObservation, ImpactTopic | Publication, EvidenceSource | 공개 근거 |
| `addresses` | 프로그램, Publication | ResearchQuestion | 질문과의 관련성 |
| `in_research_area` | 프로그램, ResearchQuestion, Publication, ImpactTopic | Concept | `facet=research_area` |
| `broader` | Concept | Concept | 동일 facet, 순환 금지 |
| `developed_by` | 프로그램 | Organization | 개발 기관 |
| `funded_by` | 프로그램 | Organization | 지원 기관 |
| `has_component` | 프로그램 | 프로그램 | 구성요소 관계 |
| `assesses` | EvaluationObservation | 프로그램 | 평가 대상 |
| `assesses_capability` | EvaluationObservation | Concept | `facet=capability` |
| `evidence_from` | ResearchQuestion, EvaluationObservation, ImpactTopic | Publication, EvidenceSource | 질문·관찰·문헌 주제의 근거 |
| `related_impact` | 프로그램, ResearchQuestion | ImpactTopic | 함께 검토할 주제, 직접 효과·위해 판정 아님 |
| `in_impact_area` | ImpactTopic | Concept | `facet=impact_area` |
| `has_potential_benefit` | ImpactTopic | Concept | `facet=benefit` |
| `has_risk` | ImpactTopic | Concept | `facet=risk` |
| `affects` | ImpactTopic | Concept | `facet=stakeholder` |
| `benefit_supported_by` | ImpactTopic | Publication, EvidenceSource | 혜택의 별도 근거 |
| `risk_supported_by` | ImpactTopic | Publication, EvidenceSource | 위험의 별도 근거 |

개체 종류가 다른 것을 이름의 유사성만으로 합치지 않는다. 예를 들어 기관 MCC와 프로그램 Cyc, 기관 DARPA와 그 지원 시스템은 별개의 ID로 두고 개발·지원 관계를 기록한다. 동명 시스템도 원문에서 대상을 확인한 뒤 별도 ID로 기록한다.

## 5. Jiho 선정과 공개 목록

`docs/programs/publication.json`은 선정 프로그램 목록의 명시적인 allowlist다. 현재는 다음처럼 비워 둔다.

```json
{
  "publishedIds": []
}
```

이 파일은 `publishedIds` 이외의 키를 허용하지 않는다. 목록에 넣을 프로그램은 다음 조건을 모두 충족해야 한다.

1. 존재하는 `System`, `Framework` 또는 `Model`이다.
2. `curation_status: selected`, `publication_status: published`다.
3. `reviewed_by: Jiho`와 유효한 `reviewed_at`, `published_at`이 있다.
4. 한국어·영어 `selection_reason`이 각각 있다.
5. `described_by`로 연결한 공개 근거가 하나 이상 있다.
6. 공개일이 검토일보다 이르지 않다.

`publication_status: published`인 개체 집합과 manifest의 ID 집합은 일치해야 한다. `verification_status: source_checked`만으로는 선정·공개 조건을 충족하지 않는다. 에이전트가 출처를 확인한 사실을 Jiho의 검토 기록으로 바꾸지 않는다.

생성 JSON에는 블로그 전용 원본의 후보·기관·개념·문헌도 포함된다. `publishedIds`는 그중 **Jiho가 선정한 프로그램 목록**을 결정한다. 후보를 저장하는 이 원본과 생성 파일 모두 공개 저장소의 자료이므로, 비공개 메모·운영 기록·개인 정보를 넣지 않는다.

## 6. 생성과 CI 검사

저장소 루트에서 다음을 실행한다.

```bash
python3 spaceship-ui/scripts/program-catalogue.py \
  --onto-base-builder /path/to/Onto_base/tools/build_graph.py

python3 spaceship-ui/scripts/program-catalogue.py --check
python3 spaceship-ui/scripts/program-catalogue.test.py
```

생성 과정은 원본 문법과 관계를 먼저 검사하고, 고정한 Onto_base builder로 만든 결과와 비교한 뒤 허용 필드만 출력한다. 출력 파일은 atomic replace로 갱신한다.

`--check`는 **Onto_base 접근·인증·네트워크 연결 없이** 동작한다. 블로그 원본을 다시 해석하여 다음을 확인한다.

- 모든 엔터티 Markdown과 publication manifest의 source digest
- 생성 JSON의 정확한 schema와 builder pin
- 개체·관계·facet·계층·선정 조건
- 생성 JSON과 원본에서 재구성한 개체·관계·manifest의 전체 일치

Digest는 저장소 상대 경로와 원본 파일 바이트를 각각 길이와 함께 SHA-256에 입력한다. 본문·줄바꿈·manifest 순서의 변경도 포함한다. 생성 시각을 넣지 않아 같은 원본에서 같은 JSON이 나온다. 경로·hash만 맞춘 채 생성 JSON의 설명이나 관계를 수정해도 검사에서 잡힌다.

출력의 최상위 구조는 다음과 같다.

```json
{
  "schemaVersion": 1,
  "generatedFrom": {
    "builderRepository": "JJo-0/Onto_base",
    "builderCommit": "f13398cb2ad0786167105e47c8131a1e62e11138",
    "builderBlob": "730712559f9495a9b31ccc97edcc6c71a501bc0c",
    "sourceRoot": "docs/programs/ontology",
    "manifest": "docs/programs/publication.json",
    "sourceDigest": "<64 lowercase hexadecimal characters>"
  },
  "publishedIds": [],
  "nodes": [],
  "edges": []
}
```

## 7. 회귀 검사 범위

`program-catalogue.test.py`는 외부 저장소 없이 실행한다. 정상 후보·승인된 선정 사례, 변경된 원본과 생성 파일, 중복 ID·메타데이터·관계, 끊어진 관계, 잘못된 개체 종류·facet, 계층 순환, 사용자 검토 없는 공개, 잘못된 날짜, 비공개 필드·로컬 경로, 비공개 출처 주소, 추론 관계, 변조한 builder 실행 차단을 검사한다.

도메인·관계·메타데이터를 확장할 때는 이 계약과 검사를 함께 갱신한다. 기존 필드 제한이나 검토 조건을 없애서 데이터를 통과시키지 않는다.

## 8. 혜택·위험의 문헌 주제 계약

2026-12-04 확장은 기존 `schemaVersion: 1` 객체·배열 구조에 새 type·facet·relation을 추가한다. 기존 프로그램·manifest의 의미와 공개 조건은 유지한다. `schemaVersion`은 개체 수나 문헌 갱신 횟수가 아니다. 새 종류를 처리하는 소비자는 type·facet을 확인하고 지원하는 관계를 명시적으로 사용해야 한다.

`ImpactTopic`의 상태는 `status: literature_map`으로 고정한다. 26개 주제는 문헌 검토를 위한 초기 지도이며, Jiho의 평가 결과나 특정 프로그램의 점수·선정이 아니다.

필수 항목은 기본 ID·type·한영 label과 다음이다.

- 한영 `summary`, `benefit`, `risk`, `conditions`, `verification_question`.
- 한영 `benefit_scope`, `risk_scope`와 각각의 `evidence_status`.
- `source_checked_at` 및 `status: literature_map`.
- 영향 영역, 적용 분야, 위험 유형, 영향받는 사람, 위험 출처 관계 각각 하나 이상.
- 혜택을 주장하면 혜택 개념과 혜택의 출처 관계 각각 하나 이상.

| 구분 | 허용 값 |
|---|---|
| 혜택 근거 상태 | `potential`, `reported`, `experimental`, `mixed`, `not_claimed` |
| 위험 근거 상태 | `documented`, `experimental`, `modelled`, `prospective`, `mixed`, `policy_concern` |

`benefit_evidence_status: not_claimed`이면 `has_potential_benefit` 관계를 금지한다. 해당 위험 자체에 대칭적인 혜택을 만들어 채우지 않는다. 이 경우 설명·범위는 여전히 필수이고 혜택 출처는 선택이다. 같은 문헌이 양쪽을 뒷받침할 수 있지만 `benefit_supported_by`와 `risk_supported_by` 관계는 각각 선언한다. 하나의 출처가 혜택·위험 모두를 자동으로 입증하지 않는다.

`ImpactTopic`에는 개인 선정·검토·공개 기록과 수치 평가 필드를 넣을 수 없다. 다른 type에 영향 전용 필드를 몰래 붙일 수도 없다. 개별 시스템의 효과를 평가하려면 판본·사용 맥락·관측 조건·비교 대상이 있는 별도 평가 관찰과 근거가 필요하다.

### 공개 projection 두 종류

| 경로 | 루트 | 포함 범위 |
|---|---|---|
| `/programs/graph.json` | `publishedIds`의 개인 선정 프로그램 | 선정 프로그램 및 허용된 관련 근거·분류·질문·영향 주제. 현재 루트 0개이므로 빈 그래프 |
| `/programs/impacts.json` | `status: literature_map`인 ImpactTopic | 문헌 주제에서 나가는 관계로 도달하는 Concept·Publication·EvidenceSource만 포함 |

`impacts.json`에는 `scope: literature-impact-topics`를 명시한다. 선정 대기 프로그램이나 개인 평가를 역방향 관계로 끌어오지 않는다. 출처·개념의 후속 관계를 따라가더라도 허용 type만 포함한다. 이 지도는 Programs의 문헌 읽기 영역이므로 프로그램이 아직 선정되지 않았어도 표시할 수 있다.

혜택·위험은 원본 `ontology/impacts/`와 기존 `concepts/`, `sources/`에 저장한다. 조건·후속 질문의 편집적 성격과 원문의 범위는 개체 본문·한영 scope에 함께 기록한다. 상세 문헌과 날짜 해석은 [risks-benefits.md](research/risks-benefits.md)에 있다.

### 추가 회귀검사

기존 20개에 8개를 더해 28개 검사를 실행한다. 위험 출처·이해관계자·도메인 누락, 혜택의 별도 출처 누락, no-benefit 주제의 강제 혜택, 알 수 없는 상태·누락된 범위, 개인 점수·선정 위장, risk/domain 축 혼동, 프로그램 노드에 직접 붙인 무범위 위험 필드를 검사한다.
