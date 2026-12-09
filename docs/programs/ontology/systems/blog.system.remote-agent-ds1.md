---
id: blog.system.remote-agent-ds1
type: System
label_ko: Remote Agent — Deep Space 1
label_en: Remote Agent — Deep Space 1
year: 1999
curation_status: candidate
publication_status: draft
verification_status: source_checked
source_checked_at: 2026-12-04
year_note_ko: Deep Space 1 비행 실증은 1999년 5월 17–21일이다. 대표 구조 논문은 1998년이며 실증 연도와 구분한다.
year_note_en: The Deep Space 1 flight experiment ran on 17–21 May 1999. The principal architecture paper was published in 1998, separately from the flight milestone.
summary_ko: 고수준 임무 목표를 시간 계획과 비행 명령으로 바꾸고 실행 상태와 고장을 감시하는 통합 자율 에이전트다. 계획·실행·모델 기반 진단의 결합을 보여준다.
summary_en: An integrated autonomous agent that converts high-level mission goals into temporal plans and spacecraft commands while monitoring execution and faults. It combines planning, execution, and model-based diagnosis.
limitations_ko: 1999년 실증 도중 프로그램 간 타이밍 버그로 시험을 중단하고 재개했다. 선택된 우주선 하위 시스템과 실증 조건에서의 결과이며 모든 상황에서의 무오류 자율성을 입증하지 않는다.
limitations_en: A timing bug between software components interrupted the 1999 experiment before it resumed. Results apply to the selected spacecraft subsystems and experiment conditions; they do not establish error-free autonomy in every situation.
verification_question_ko: 계획의 유효성, 실행기의 소프트웨어 정확성, 고장 모델의 범위를 각각 어떤 실증 근거로 확인할 수 있는가?
verification_question_en: What evidence separately supports plan validity, executive software correctness, and the coverage of the fault model?
relations:
  related_impact: [blog.impact.operational-agent-reliability]
  described_by: [blog.source.remote-agent-architecture-1998, blog.source.remote-agent-flight-1999]
  applied_in: [blog.domain.aerospace]
  performs: [blog.task.planning, blog.task.scheduling, blog.task.execution-monitoring, blog.task.fault-diagnosis]
  uses_method: [blog.method.constraint-planning, blog.method.search, blog.method.symbolic-reasoning]
  has_architecture: [blog.architecture.hybrid-system]
  has_role: [blog.role.agent]
---
# Remote Agent — Deep Space 1

고수준 임무 목표를 시간 계획과 비행 명령으로 바꾸고 실행 상태와 고장을 감시하는 통합 자율 에이전트다. 계획·실행·모델 기반 진단의 결합을 보여준다.

## 관련 영향의 읽기 맥락

`related_impact`는 함께 검토할 문헌 주제를 가리킨다. 해당 출처가 이 역사적 프로그램·판본의 효과나 위험을 직접 평가했다는 뜻은 아니다. 적용 분야·시대·시스템 구조가 다른 근거를 구별하여 읽는다.
