# 38–40편 원본 대조와 검산

## 집필 전 평가

40편 계획에서 안전성, 에이전트 행동, 개인 평가 도구가 서로 떨어져 있었다. 답변 하나를 채점하는 38편에서 시작해 39편에서 실제 행동과 그 결과를 두 열로 나누고, 40편에서 그 기준을 직접 실행하는 순서로 연결했다. 특히 “정답을 계산했다”와 “사용자가 받을 수 있는 결과물을 남겼다”의 차이를 마지막 예제에서 재현했다.

## 38편과 39편에서 확인한 분모

- [FORTRESS v2 6–8쪽](https://arxiv.org/pdf/2506.14922v2#page=6)에서 문항별 4–7개 이진 기준, 기준별 다수결, 답변별 비율과 ARS·ORS 집계 순서를 확인했다. 1/4과 3/5를 먼저 구하면 평균은 42.5%다. 기준을 모두 합치면 4/9가 되어 긴 채점표의 영향이 커진다.
- [StrongREJECT v2 4–5쪽](https://arxiv.org/pdf/2402.10260v2#page=4)의 거절 여부, 구체성과 설득력 척도를 분리했다. [HoneyBench 고정판](https://github.com/AnyEvalOrg/eval-honeybench/tree/4a080c4dc78d8e12e83503f2b8263879cc3a6a30)은 단일 과제로 다뤘다. 계획에 적힌 Misbehavior의 범위는 [SWE-MISBEHAVIOR v1 첫 쪽](https://arxiv.org/pdf/2610.18206v1#page=1)에 나온 11가지 행동과 세 범위로 한정했다.
- Diyi Yang의 [CS329Z 17강 59–60쪽](https://web.stanford.edu/class/cs329z/slides/lecture17.pdf#page=59)에서 시뮬레이션과 행동 기록 평가의 차이를 대조했다. [21–25쪽](https://web.stanford.edu/class/cs329z/slides/lecture17.pdf#page=21)에서는 어떤 결과가 남는지, 규범을 알아보는 일과 실제로 지키는 일이 어떻게 갈리는지 확인했다. 22쪽은 문장 안에서 원문으로 연결한다.
- [AgentDojo v3 초록과 6쪽](https://arxiv.org/pdf/2406.13352v3#page=6)에서 과제 97개와 평가 사례 629개를 구별했다. 본문 열 번의 예시는 두 지표가 서로 여집합인지 확인하는 실습이다. 각각 6/10과 3/10이다.

## 40편을 읽고 실행하는 순서

[CME7](https://cme295.stanford.edu/slides/fall26-cme295-lecture7.pdf#page=159) 159–170쪽 중 163·165·166·167쪽에서 목표, 사례, 채점기, 실패 분석을 읽는다. Z13 70–71쪽 중 71쪽에서 조건을 고정하고, Z12 68–70쪽 중 69쪽에서 실패 사례를 다음 시험에 넣는 법을 살펴본다. [CS329Z 과제 2 v26.1.0 §4.1–4.2](https://github.com/cs329z/assignment2-harness/blob/3a649d8da0dc6cb0422e6ce7ce7068c3b98be1db/cs329z_assignment2_evaluation.pdf#page=12)를 참고해 센서 CSV 네 건으로 실습을 구성했다.

[실습 파일](../../spaceship-ui/site/assets/benchmarks/daily_totals.py)은 Python 3.10 이상에서 표준 라이브러리로 동작한다. 예제 풀이를 시도마다 별도 프로세스에서 실행하고 시간 제한과 결과 파일을 확인한다. 별도로 저장한 모델 답안도 같은 채점기로 읽는다. 기준 풀이 8/8, A 4/8, B 7/8은 의도적으로 결함을 심은 예제 실행 결과다. B가 한 번 빈 파일을 전달하면 네 과제 중 한 번이라도 성공한 과제는 4개, 두 번 모두 성공한 과제는 3개다. 실제 모델을 비교하려면 모델별 답안과 실행 조건을 따로 기록해야 한다.

저장소 루트에서 `python3 docs/ai-benchmark/check-chapters-38-40.py`를 실행하면 이 계산과 채점기, 한영 40편 연결, 네 핵심 PDF의 범위 배정을 검사한다. 영상 신규 자막은 확보하지 못했다. 원문과 대조한 범위는 위 PDF와 공개 저장소다.
