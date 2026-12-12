# 22–29편 원본과 검산 기록

2026-12-12 기준으로 [집필표](README.md)의 22–29편은 주제, 사용할 시험 이름과 실습만 있고 양쪽 언어 모두 해당 원고가 없었다. 검색을 잘했는데 예약이 안 되는 상황, 예약은 됐는데 장부가 틀린 상황, 문서는 저장됐는데 추천이 틀린 상황을 따라가도록 예제를 만들었다. 독자가 평가할 대상을 바꾸는 순간마다 무엇을 다시 관찰해야 하는지 명시했다.

## 본문과 원자료

쪽수는 표지를 1로 센 PDF 뷰어 기준이다. 묶어 설명한 대목은 괄호 안의 대표 페이지 한 장을 통째로 본문에 보여 주고, 범위의 시작과 해당 페이지를 원본으로 연결한다. 진행 그림에서 추가된 원인 가설과 시험별로 달라진 증거를 본문 순서대로 적었다. 대표 이미지 32개는 언어별 등장 횟수다.

| 글 | 원본에서 확인한 위치 | 본문과 검산 |
|---|---|---|
| 22 | Z13 48, Z03 56·63(인쇄 57·64). [BrowseComp 초록](https://arxiv.org/abs/2504.12516), [DeepSearchQA v4 데이터 설명](https://www.kaggle.com/api/v1/datasets/view/deepmind/deepsearchqa), [WANDR의 출처와 식별자 예](https://huggingface.co/datasets/perplexity-ai/wandr), [구성](https://github.com/perplexityai/wandr/tree/9ea23c7f24d0aaabc2c87b26815a513001b2e7ce) | 답 한 개, 전체 목록, 근거가 붙은 행을 구별. 정밀도 2/3과 재현율 2/4. 근거 유무와 정답 여부를 교차한 10건에서 답이 맞은 6건 중 필수 근거가 있는 사례는 5건 |
| 23 | Z04 58–60(60, 인쇄 59–61), Z12 19. [BFCL V4](https://gorilla.cs.berkeley.edu/leaderboard.html), [MCP Atlas 2026년 4월 변경](https://labs.scale.com/leaderboard/mcp_atlas), [Toolathlon 소개](https://toolathlon.xyz/introduction) | 함수·분 단위 인자·실행·최종 상태. 예약 후보 세 줄은 호출 형태의 예다. 조건부 비율의 곱 6/10 |
| 24 | 아래 연속 범위와 Z04 63–67(64, 인쇄 64·65·68–70). [τ-bench 초록](https://arxiv.org/abs/2406.12045), [AgentBench v3 초록](https://arxiv.org/abs/2308.03688v3), [EnterpriseOps-Gym 소개](https://github.com/ServiceNow/EnterpriseOps-Gym/tree/271f2c357f763376997dfd16807fcde2474ae41b), [Berkeley 54–57](https://rdi.berkeley.edu/agentic-ai/slides/LLM%20Agent%20Evaluations%20%26%20Project%20Overview.pdf#page=54) | 사용자 승인·재시도·중복 환불 모의 실습. 5회 중 4회 성공에서 두 번 모두 성공 6/10, 한 번 이상 10/10. 시각 판정의 평균 차이와 건별 일치 |
| 25 | Z13 43·46, Z15 57. [SeeClick v2 §4·5.1](https://arxiv.org/pdf/2401.10935v2#page=5), [WebArena v4 초록](https://arxiv.org/abs/2307.13854v4), [OSWorld 초기화·실행 검사](https://os-world.github.io/) | 절반 크기 화면의 점 복원. 클릭 8건, 저장 7건, 서로 다른 판정 3건 |
| 26 | Z15 18·52·71. [GDPval 2025년 9월 25일](https://openai.com/index/gdpval/), [AA-Briefcase 2026년 6월 18일](https://artificialanalysis.ai/articles/aa-briefcase), [JobBench main 채점 설명](https://github.com/Job-Bench/job-bench-eval/tree/b6ccd87d5356570c829e75bdd0903c491f895d09), [Agents’ Last Exam v1.1](https://github.com/rdi-berkeley/agents-last-exam/tree/2e91edd3cd26baa35a38127c90c8e5241dfbe62f) | 개별·쌍대 비교, 가중치 묶음, 검토자 카파 11/21, 순서에 따라 판정이 달라진 두 쌍. JobBench의 기본 시험 65건을 기준으로 삼음 |
| 27 | Z15 16·23. [Finance Agent v1.1](https://www.vals.ai/benchmarks/finance_agent), [AA-AnalystAgent 2026년 8월 10일](https://artificialanalysis.ai/articles/aa-analyst-agent), [DiligenceBench 자료 카드](https://huggingface.co/datasets/paperinstruments/diligence-bench), [Tax Agent Bench Scoring](https://www.vals.ai/benchmarks/tax_agent_bench) | 설계표의 포괄적인 Diligence·Tax를 확인 가능한 두 시험으로 구체화. 가상 계약의 손익분기 20%, 필수 항목 통과 후 인용 3/4일 때 92.5% |
| 28 | Z13 67(영상 대응 미확인), CME7 128. [AutomationBench-AA 2026년 7월 6일](https://artificialanalysis.ai/articles/announcing-zapier-automationbench-aa), [Remote Labor Index 집계 기준](https://labs.scale.com/leaderboard/rli), [LifeVal 2026년 11월 2일](https://openai.com/index/lifeval/) | 목표·프로젝트·생활 과제의 차이. 검토 50분과 재작업 64분, 순절약 86분, 실패 비용 포함 성공당 2,400원 |
| 29 | CME7 83, Z13 49. [METR 방법](https://metr.org/time-horizons/), [2026년 11월 20일 후속 분석](https://metr.org/blog/2026-11-20-q4-2026-capability-update/), [Vending-Bench §2.3–2.5·표 1](https://arxiv.org/pdf/2502.15840#page=5) | 연습용 곡선에서 50%·80%·90%에 120분·30분·800초. 현금과 매입가 기준 재고의 합 525달러. 18일에 중단된 30일 시험의 관측 한계 |

## 24편의 연속 구간

| 원본 | 본문 위치와 대표 페이지 | 설명의 순서 |
|---|---|---|
| [CME7 59–84](https://cme295.stanford.edu/slides/fall26-cme295-lecture7.pdf#page=59) | §1. 59–61(61), 62–65(62), 66–68(68), 69–72(71), 73–75(74), 76–79(79), 80–84(80) | 관찰·계획·행동 반복, 곰 인형 검색의 도구 누락·가공 이름·잘못된 호출·잘못된 인자·반환·독해 실패, 모델과 도구 분리, 시간 지평과 목차 전환 |
| [Z13 38–50](https://web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=38) | §2. 38–41(40), 42–46(44), 47–50(49) | 사례 전환에서 TextWorld·ALFWorld·WebShop, 저장소와 웹·상담·터미널·데스크톱, 대회·검색·자판기·연구에 남는 증거를 대조 |
| [Z15 54–68](https://web.stanford.edu/class/cs329z/slides/lecture15.pdf#page=54) | §4. 54–57(57), 58–59(59), 60–63(63), 64–68(65) | 행동 판정으로 전환, WebVoyager 평균과 건별 일치, 화면 판정과 학습 보상, 작업 공간을 탐색하는 판정자와 사이트별 편차 |

원본 PDF의 주소와 해시는 [본문용 슬라이드 명세](../../spaceship-ui/src/data/benchmark-excerpts.json)에 있다. Berkeley 보충 PDF 해시는 `c83ee248428929dde1f2d399cb6a2e3b4d85786d486b881fe901b3ea440802c9`다. Berkeley 전편, 해당 시험의 모델 실행, 비공개 평가 자료의 검토는 이 확인에 포함하지 않았다.

## 영상과 재현 범위

이 작업에서는 YouTube의 Z03·Z04·Z13·Z15·CME7 강의 페이지가 HTTPS 연결 시 403을 반환했다. Z03은 권한을 다시 요청한 뒤에도 같은 응답이었다. 본문의 [Z03 1:15:03](https://www.youtube.com/watch?v=psLc-46GqY0&t=4503s)과 [Z04 1:17:50](https://www.youtube.com/watch?v=s0S38lz6O7M&t=4670s)은 기존 §3.1 자막 기록의 위치다. [CME7 53:34](https://www.youtube.com/watch?v=uoSynlTDyMs&t=3214s)는 기존 §3.2의 장 시작점이다. 이번 작업에서 직접 음성·자막을 대조하지 못했으므로 새 발화 인용이나 프레임별 전환 시각을 추가하지 않았다.

`python3 docs/ai-benchmark/check-chapters-22-29.py`를 실행해 산술, 한영 코드·수식·링크·그림 일치와 24편의 54쪽 연속 구간을 확인했다. 24편에 실린 Python 예제의 두 실제 출력은 `[True, False, False]`와 `[True, True, True]`다.
