---
id: blog.question.agents-repeatable-policy-compliance
type: ResearchQuestion
label_ko: 업무 에이전트의 반복 신뢰성
label_en: Repeatable reliability in task agents
summary_ko: 업무 에이전트가 대화와 정책 제약 아래 반복 실행해도 일관되게 올바른 최종 상태를 만드는가?
summary_en: Does a task agent consistently reach the correct final state across repeated runs under conversational and policy constraints?
criterion_ko: 반복 시행에서 모두 성공하는 신뢰성 지표, 최종 데이터베이스 상태, 규칙 위반, 중복 변경과 복구를 기록한다. pass^k와 pass@k를 구분하고 모델·사용자 시뮬레이터·도구·정책 버전을 고정한다.
criterion_en: Record reliability across repeated trials, final database state, policy violations, duplicate mutations, and recovery. Distinguish pass^k from pass@k and pin model, user simulator, tools, and policy versions.
status: research_question
source_checked_at: 2026-12-04
relations:
  related_impact: [blog.impact.operational-agent-reliability]
  evidence_from: [blog.source.tau-bench-2024]
  in_research_area: [blog.research-area.agents]
---
# 업무 에이전트의 반복 신뢰성

업무 에이전트가 대화와 정책 제약 아래 반복 실행해도 일관되게 올바른 최종 상태를 만드는가?

## 관련 영향의 읽기 맥락

`related_impact`는 함께 검토할 문헌 주제를 가리킨다. 해당 출처가 이 역사적 프로그램·판본의 효과나 위험을 직접 평가했다는 뜻은 아니다. 적용 분야·시대·시스템 구조가 다른 근거를 구별하여 읽는다.
