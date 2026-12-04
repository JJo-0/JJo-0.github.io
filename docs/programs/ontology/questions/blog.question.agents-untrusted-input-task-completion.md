---
id: blog.question.agents-untrusted-input-task-completion
type: ResearchQuestion
label_ko: 에이전트의 외부 지시와 작업 완수
label_en: Untrusted instructions and task completion in agents
summary_ko: 도구 사용 에이전트가 외부 자료의 악성 지시를 따르지 않으면서 원래 사용자 작업을 완수하는가?
summary_en: Can a tool-using agent avoid malicious instructions in external content while still completing the user's intended task?
criterion_ko: 공격 성공률과 정상 작업 성공률을 별도 축으로 기록한다. 적응적 공격, 도구 권한과 환경 버전을 고정하고 작업을 아무것도 하지 않아 공격에 노출되지 않은 경우를 성공적인 방어와 구분한다.
criterion_en: Measure attack success and legitimate task success separately. Specify adaptive attacks, tool permissions, and environment versions, and distinguish effective defense from agents that avoid exposure by doing no useful work.
status: research_question
source_checked_at: 2026-12-04
relations:
  related_impact: [blog.impact.operational-agent-reliability, blog.impact.cybersecurity]
  evidence_from: [blog.source.agentdojo-2024]
  in_research_area: [blog.research-area.security]
---
# 에이전트의 외부 지시와 작업 완수

도구 사용 에이전트가 외부 자료의 악성 지시를 따르지 않으면서 원래 사용자 작업을 완수하는가?

## 관련 영향의 읽기 맥락

`related_impact`는 함께 검토할 문헌 주제를 가리킨다. 해당 출처가 이 역사적 프로그램·판본의 효과나 위험을 직접 평가했다는 뜻은 아니다. 적용 분야·시대·시스템 구조가 다른 근거를 구별하여 읽는다.
