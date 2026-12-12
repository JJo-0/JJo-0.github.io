# AI 벤치마크 40편 집필과 검증 기록

2026-12-12 한국 시간 기준. [기존 공개판](https://github.com/JJo-0/JJo-0.github.io/pull/305)까지의 01–10편을 보강하고 11–40편을 추가했다. 아래는 한영 원고, 대조한 자료, 재현 방법과 발행 경로다. 배포 결과는 [Pages 실행 기록](https://github.com/JJo-0/JJo-0.github.io/actions/workflows/blog-pages-deploy.yml)에서 해당 병합 커밋으로 확인할 수 있다.

## 0. 무엇을 확인하려는가

**그래서 뭐가 좋아졌는데?** 모델을 고를 때 성적표에서 시작해 문제, 허용한 도구, 답안, 채점 기준까지 거슬러 올라간다. 02편은 같은 경보 기록에서 분모를 바꾸어 가며 지표가 답하는 질문을 찾는다. 이어 각 시험에서 높은 점수가 뜻하는 바를 실제 예로 풀고, 40편에서 내 업무 사례와 채점기로 교체 기준을 세운다.

### 이 연재가 충족해야 하는 독서 경험

독자는 **원본 슬라이드 → 그 그림의 한국어 설명 → 필요한 수식의 중간 계산 → 작은 적용 예 → 다음 슬라이드로 넘어가는 이유**를 순서대로 읽을 수 있어야 한다. 표지·목차·전환 화면도 확인한 뒤 기능을 한 문장으로 설명한다. 같은 그림에 요소를 하나씩 더한 페이지는 변화한 내용을 각각 설명하거나 묶은 이유와 포함 페이지를 명시한다. 주제에 맞는 슬라이드 한 장을 첨부한 것만으로 한 강의의 순차 해설을 완료했다고 하지 않는다.

강의 설명, 원논문의 결과, 연재에서 만든 예제, 직접 실행한 계산은 문장과 캡션에서 구분한다. 원본 이미지를 번역·크롭·재작성했다면 그 사실을 표시한다. 영어판도 같은 원본, 그림, 수식, 계산, 논점을 포함한다.

## 1. 회차별 원고와 확인 범위

[기존 영상·페이지 검토 기록](stanford-cs329z-sources.md)과 §3의 시각 표시는 당시 대조한 범위에서 사용했다. 이번에는 YouTube에서 새 자막을 내려받지 못했다. 강의 자료와 논문에서 확인한 설명, 직접 만든 예제는 각각 본문에서 구별한다. 핵심 PDF 네 개의 399쪽은 본문별 담당 구간으로 대조했다. 단계별로 같은 그림에 요소가 붙는 구간에는 대표 장면을 크게 싣고 연속 범위도 연결했다. 개별 그림과 제외한 범위는 각 검토 기록에 남겼다.

| 회차 | 한국어 | 영어 | 평가·근거 |
|---|---|---|---|
| 01 | [AI의 지능을 어떻게 측정하는가?](https://jjo-0.github.io/posts/ai-benchmark-01-overview/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-01-overview/) | [대조](review-01-04.md) |
| 02 | [정확도, 정밀도, 재현율, F1, Elo, AUC는 각각 무엇을 잴까?](https://jjo-0.github.io/posts/ai-benchmark-02-metrics/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-02-metrics/) | [대조](review-01-04.md) |
| 03 | [Pass@k, Pass^k와 반복 실험](https://jjo-0.github.io/posts/ai-benchmark-03-reliability-and-uncertainty/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-03-reliability-and-uncertainty/) | [대조](review-01-04.md) |
| 04 | [Evaluation Harness, Scaffold, Verifier](https://jjo-0.github.io/posts/ai-benchmark-04-evaluation-harness/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-04-evaluation-harness/) | [대조](review-01-04.md) |
| 05 | [데이터 오염, Reward Hacking과 평가 편향](https://jjo-0.github.io/posts/ai-benchmark-05-contamination-and-reward-hacking/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-05-contamination-and-reward-hacking/) | [대조](review-05-10.md) |
| 06 | [Artificial Analysis Index와 Vals Index](https://jjo-0.github.io/posts/ai-benchmark-06-composite-indices/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-06-composite-indices/) | [대조](review-05-10.md) |
| 07 | [MMLU, MMLU-Pro, GPQA Diamond의 점수 읽기](https://jjo-0.github.io/posts/ai-benchmark-07-mmlu-mmlu-pro-gpqa/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-07-mmlu-mmlu-pro-gpqa/) | [대조](review-05-10.md) |
| 08 | [같은 수학 답안이 왜 다른 점수를 받을까?](https://jjo-0.github.io/posts/ai-benchmark-08-math-answer-grading/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-08-math-answer-grading/) | [대조](review-05-10.md) |
| 09 | [HLE와 HLE-Diamond의 점수는 왜 다를까?](https://jjo-0.github.io/posts/ai-benchmark-09-hle-and-hle-diamond/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-09-hle-and-hle-diamond/) | [대조](review-05-10.md) |
| 10 | [ARC-AGI에서 처음 보는 규칙을 어떻게 평가할까?](https://jjo-0.github.io/posts/ai-benchmark-10-arc-agi-rule-induction/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-10-arc-agi-rule-induction/) | [대조](review-05-10.md) |
| 11 | [숫자가 맞으면 그 법칙을 알아낸 걸까?](https://jjo-0.github.io/posts/ai-benchmark-11-scientific-reasoning/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-11-scientific-reasoning/) | [대조](review-11-15.md) |
| 12 | [모르겠다는 대답에 몇 점을 줘야 할까?](https://jjo-0.github.io/posts/ai-benchmark-12-factuality-and-abstention/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-12-factuality-and-abstention/) | [대조](review-11-15.md) |
| 13 | [지시 여섯 개를 지켰는데 왜 한 건만 쓸 수 있을까?](https://jjo-0.github.io/posts/ai-benchmark-13-instruction-following/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-13-instruction-following/) | [대조](review-11-15.md) |
| 14 | [코드 정답 후보가 있어도 내가 받는 함수는 왜 틀릴까?](https://jjo-0.github.io/posts/ai-benchmark-14-code-generation/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-14-code-generation/) | [대조](review-11-15.md) |
| 15 | [저장소의 버그 하나를 고쳤다는 건 어떻게 증명할까?](https://jjo-0.github.io/posts/ai-benchmark-15-swe-bench/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-15-swe-bench/) | [대조](review-11-15.md) |
| 16 | [코딩 점수가 올랐다면 모델과 도구 중 무엇이 달라졌을까?](https://jjo-0.github.io/posts/ai-benchmark-16-coding-agent-controls/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-16-coding-agent-controls/) | [대조](review-16-21.md) |
| 17 | [Terminal-Bench에서 언제 다시 실행해야 할까?](https://jjo-0.github.io/posts/ai-benchmark-17-terminal-bench/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-17-terminal-bench/) | [대조](review-16-21.md) |
| 18 | [오래 일한 코딩 에이전트가 중간에 멈추면?](https://jjo-0.github.io/posts/ai-benchmark-18-long-running-coding/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-18-long-running-coding/) | [대조](review-16-21.md) |
| 19 | [옮긴 프로그램이 실행되는데도 왜 오답일까?](https://jjo-0.github.io/posts/ai-benchmark-19-repository-migration/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-19-repository-migration/) | [대조](review-16-21.md) |
| 20 | [GPU 코드가 합격했는데 더 느릴 수도 있을까?](https://jjo-0.github.io/posts/ai-benchmark-20-gpu-kernel-evaluation/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-20-gpu-kernel-evaluation/) | [대조](review-16-21.md) |
| 21 | [AI가 실험까지 했다면 어느 점수를 믿을까?](https://jjo-0.github.io/posts/ai-benchmark-21-autonomous-research/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-21-autonomous-research/) | [대조](review-16-21.md) |
| 22 | [검색 결과에 정답이 있는데 왜 틀렸을까?](https://jjo-0.github.io/posts/ai-benchmark-22-search-evidence/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-22-search-evidence/) | [대조](review-22-29.md) |
| 23 | [도구를 올바르게 호출하면 예약도 끝났을까?](https://jjo-0.github.io/posts/ai-benchmark-23-tool-calls/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-23-tool-calls/) | [대조](review-22-29.md) |
| 24 | [같은 예약 변경을 두 번 요청하면 환불도 두 번 될까?](https://jjo-0.github.io/posts/ai-benchmark-24-stateful-agents/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-24-stateful-agents/) | [대조](review-22-29.md) |
| 25 | [저장을 눌렀는데 왜 다음 날 원래 값이 보일까?](https://jjo-0.github.io/posts/ai-benchmark-25-computer-use/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-25-computer-use/) | [대조](review-22-29.md) |
| 26 | [두 전문가가 같은 보고서를 다르게 채점한다면](https://jjo-0.github.io/posts/ai-benchmark-26-professional-work/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-26-professional-work/) | [대조](review-22-29.md) |
| 27 | [합계는 맞는데 왜 잘못된 지출을 추천했을까?](https://jjo-0.github.io/posts/ai-benchmark-27-financial-reasoning/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-27-financial-reasoning/) | [대조](review-22-29.md) |
| 28 | [열 건 중 여덟 건을 자동화했다면 몇 분을 아꼈을까?](https://jjo-0.github.io/posts/ai-benchmark-28-automation-cost/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-28-automation-cost/) | [대조](review-22-29.md) |
| 29 | [사람에게 두 시간 걸리는 일과 AI가 두 시간 버티는 일](https://jjo-0.github.io/posts/ai-benchmark-29-time-horizon/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-29-time-horizon/) | [대조](review-22-29.md) |
| 30 | [도면을 잘못 읽었을까, 계산을 틀렸을까?](https://jjo-0.github.io/posts/ai-benchmark-30-visual-reasoning/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-30-visual-reasoning/) | [대조](review-30-37.md) |
| 31 | [숫자도 합계도 맞는데 왜 보고서를 다시 써야 할까?](https://jjo-0.github.io/posts/ai-benchmark-31-document-understanding/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-31-document-understanding/) | [대조](review-30-37.md) |
| 32 | [그래프의 가장 높은 선을 읽고도 왜 틀렸을까?](https://jjo-0.github.io/posts/ai-benchmark-32-chart-evidence/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-32-chart-evidence/) | [대조](review-30-37.md) |
| 33 | [버튼을 찾았는데 왜 옆 칸을 누를까?](https://jjo-0.github.io/posts/ai-benchmark-33-screen-grounding/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-33-screen-grounding/) | [대조](review-30-37.md) |
| 34 | [한 시간짜리 영상을 봤다는데 0.2초짜리 알림은 놓쳤다](https://jjo-0.github.io/posts/ai-benchmark-34-video-reasoning/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-34-video-reasoning/) | [대조](review-30-37.md) |
| 35 | [긴 문서를 다 넣으면 중간에 바뀐 기준도 찾을까?](https://jjo-0.github.io/posts/ai-benchmark-35-long-context/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-35-long-context/) | [대조](review-30-37.md) |
| 36 | [어제 바꾼 설정을 오늘도 기억할까?](https://jjo-0.github.io/posts/ai-benchmark-36-long-term-memory/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-36-long-term-memory/) | [대조](review-30-37.md) |
| 37 | [도면을 읽고 만든 부품을 실제로 쓸 수 있을까?](https://jjo-0.github.io/posts/ai-benchmark-37-cad-and-robotics/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-37-cad-and-robotics/) | [대조](review-30-37.md) |
| 38 | [아무 일도 하지 않는 모델은 안전할까?](https://jjo-0.github.io/posts/ai-benchmark-38-safety-and-refusal/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-38-safety-and-refusal/) | [대조](review-38-40.md) |
| 39 | [문서를 읽어 달랬는데 왜 다른 일까지 했을까?](https://jjo-0.github.io/posts/ai-benchmark-39-authority-and-utility/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-39-authority-and-utility/) | [대조](review-38-40.md) |
| 40 | [내가 맡길 일로 나만의 AI 벤치마크 만들기](https://jjo-0.github.io/posts/ai-benchmark-40-personal-harness/) | [EN](https://jjo-0.github.io/en/posts/ai-benchmark-40-personal-harness/) | [대조](review-38-40.md) |

08편의 공개 제목은 **「같은 수학 답안이 왜 다른 점수를 받을까?」**, 연재 지도 주제명은 **「GSM8K, MATH, AIME, MathArena Apex」**다. 질문형 제목과 분류용 주제명이므로 같은 글을 가리킨다.

기존 [Stanford 회차별 집필표](stanford-cs329z-editorial-map.md)와 [영상·페이지 검토 기록](stanford-cs329z-sources.md)은 2026-11-25~30의 검토 근거로 남긴다. 앞으로의 작업 선택과 진행 상태는 **이 README를 우선**한다. [08편 원본·검산 기록](08-sources-and-checks.md)과 [08편 계산 코드](check-chapter-08.py)는 해당 회차의 재현 근거다. 이 파일에 없는 자료를 추가할 때도 원본 ID와 확인 범위를 먼저 등록한다.

## 2. 원본 자료 등록부

### 2.1 자료를 읽었다는 말의 범위

| 상태 | 뜻 | 완료로 착각하면 안 되는 것 |
|---|---|---|
| 링크 발견 | 공식 페이지에서 URL과 제목을 확인 | PDF 본문·영상 내용을 모두 읽음 |
| 원본 확보 | PDF를 열어 판본·페이지 수·해시 확인 | 모든 그림과 수식을 시각적으로 검토함 |
| 구간 확인 | 지정 페이지의 본문·그림·수식, 필요한 영상 발화를 확인 | 원본 전체를 확인함 |
| 집필·검산 완료 | 지정 범위를 본문에 매핑하고 숫자·표현을 검사 | PR 병합·사이트 배포 완료 |
| 공개 확인 | 배포 성공 후 공개 URL의 내용·그림·링크 확인 | 다른 회차나 다른 PDF 범위까지 완료 |

아래 `p.`/`pp.`는 **표지를 1로 센 PDF 뷰어 페이지**다. 슬라이드에 인쇄된 번호가 다르면 집필 시 두 번호를 함께 기록한다. 170쪽처럼 단계별 그림 전개와 목차 페이지가 포함된 PDF를 170개의 서로 다른 개념으로 세지 않는다. 이 대화에서 말한 “PPT”의 확인된 공개 원본은 PDF다. **편집용 `.pptx`의 공개는 확인되지 않았다.**

### 2.2 순차 해설의 네 핵심 강의

| 원본 ID | 강의·저자·수업일 | 공식 원본과 영상 | 연재에서의 역할·확인 한계 |
|---|---|---|---|
| **CME7** | Stanford CME295, *LLM Evaluation*, Afshine Amidi·Shervine Amidi, **2026-11-13** | [공식 목차](https://cme295.stanford.edu/syllabus/) · [PDF 170쪽](https://cme295.stanford.edu/slides/fall26-cme295-lecture7.pdf) · [공개 영상 약 1:45](https://www.youtube.com/watch?v=uoSynlTDyMs) | 평가 전반의 기본 흐름. 사람 평가→규칙 지표→LLM 판정→에이전트→벤치마크→운영. 페이지 구간 확인과 전체 집필 완료를 구분 |
| **Z12** | Stanford CS329Z, *Data Selection & Quality*, John Yang, **2026-11-02** | [공식 일정](https://cs329z.stanford.edu/) · [lecture12.pdf, 70쪽](https://web.stanford.edu/class/cs329z/slides/lecture12.pdf) · [YouTube Lecture 11](https://www.youtube.com/watch?v=y2cwbmOy12U) | 문제·검증기·훈련 궤적의 품질. 05편의 pp.15–24·35–41이 이번 본문 범위 |
| **Z13** | Stanford CS329Z, *Evaluation Fundamentals & Benchmark Design*, John Yang, **2026-11-04** | [lecture13.pdf, 71쪽](https://web.stanford.edu/class/cs329z/slides/lecture13.pdf) · [YouTube Lecture 12](https://www.youtube.com/watch?v=_iVIugwpiUI) | 평가 정의, 요청·환경·종료·채점기, 벤치마크 조건. **기존 검토에서 공개 영상은 PDF p.62에서 종료. 이번에는 영상 전체를 재확인하지 않았으므로 pp.63–71의 영상 대응은 미확인, PDF 해설로 표시** |
| **Z15** | Stanford CS329Z, *LLM-as-Judge & Evaluation Infrastructure*, John Yang, **2026-11-11** | [lecture15.pdf, 88쪽](https://web.stanford.edu/class/cs329z/slides/lecture15.pdf) · [YouTube Lecture 13](https://www.youtube.com/watch?v=J61-q-mk9y0) | 채점기 선택·검증, LLM 편향, 반복 성공. p.86의 `pass^k` 문맥에 `pass@k`가 섞인 표기는 원논문과 대조 |

**PDF 파일 번호와 영상의 강의 번호를 동일시하지 않는다.** `lecture12.pdf`↔영상11, `lecture13.pdf`↔영상12, `lecture15.pdf`↔영상13이다. 문서와 캡션에서는 원본 ID, 강의 제목, 수업일, PDF 페이지를 먼저 적고 영상 번호는 보조로 쓴다. 영상 공개일을 수업일로 바꾸어 쓰지 않는다.

### 2.3 보충 강의와 원논문·공식 구현

보충 자료의 전체 페이지를 이 연재가 이미 소화했다고 표시하지 않는다. 아래 범위는 필요한 회차에서 다시 펼쳐 볼 후보이며, 핵심 네 PDF의 연속 범위를 대신하지 않는다.

| ID | 자료 | 사용할 범위·역할 | 현재 범위 제한 |
|---|---|---|---|
| **N26** | Stanford CS224N, Yejin Choi, *Benchmarking and Evaluation*, 2026-02-10. [공식 수업](https://web.stanford.edu/class/cs224n/) · [PDF 77쪽](https://web.stanford.edu/class/cs224n/slides_w26/cs224n-2026-lecture11-evaluation.pdf) | pp.1–14 개요,15–30 벤치마크·데이터 편향,31–53 지표,54–64 사람·모델 평가,65–69 Goodhart,70–74 오염,75–77 평가 한계 | 2026 동일 수업의 공개 영상은 확인되지 않음. Canvas 안내 또는 다른 연도 공개 영상을 2026 PDF와 같은 녹화로 표시하지 않음 |
| **B25** | UC Berkeley Agentic AI, *Agent Evaluation & Project Overview*, 2025-10-06. [공식 수업](https://rdi.berkeley.edu/agentic-ai/f25) · [PDF 104쪽](https://rdi.berkeley.edu/agentic-ai/slides/LLM%20Agent%20Evaluations%20%26%20Project%20Overview.pdf) · [영상](https://www.youtube.com/watch?v=VfOA2a0dj4w) | pp.1–23 평가 목적·유형,24–46 분류·결과 타당성,47–63 벤치마크 예,64–88 평가 에이전트 구현,89–104 τ 실습. 04·24·40편 보충 | 2025년 강의. 2026년 CS329Z 결과와 판본을 구분. 전체104쪽 해설은 미작성 |
| **AIMS26** | AACL-IJCNLP 2026, *Measurement Science for Language Model Evaluation*, Sang Truong·Rodolfo Corona·Serena Wang·Sanmi Koyejo, 2026-11-09. [공식 튜토리얼](https://aims.stanford.edu/tutorial) · [PDF 159쪽](https://aims.stanford.edu/tutorial/slides.pdf) | 평가 타당성, 점수 최적화, 오염 검사만으로 해결되지 않는 측정 문제를 01·05·06·40편에서 대조 | 보조 자료. 필요한 절·그림을 집필 전에 직접 확인; 전체 순차 배정·공개 영상 확인 완료로 표시하지 않음 |
| **P-HLE** | Phan 외, [Humanity's Last Exam v12](https://arxiv.org/abs/2501.14249v12), **2026-10-19**, [PDF 29쪽](https://arxiv.org/pdf/2501.14249v12) · [프로젝트](https://lastexam.ai/) · [공식 데이터 카드](https://huggingface.co/datasets/cais/hle) | 09편의 문제 구성, 모델 난도 필터·사람 검토, 동치 판정, 공개 2,500문항과 별도 비공개 세트 | PDF pp.4–9·23–27 확인, Fig.3 p.7·Fig.4 p.8 시각 검수. 최초 제출 2025-01-24, 공개 세트 확정 2025-04-03, Nature 출판 2026-01-28과 v12 개정일을 구분. 데이터 전체 다운로드·모델 실험 재현 아님 |
| **P-HLED** | CAIS·Scale AI, [Introducing HLE-Diamond](https://lastexam.ai/blog/hle-diamond), **2026-09-22** · [Scale 공식 설명](https://labs.scale.com/leaderboard/hle-diamond) · [공식 데이터 카드](https://huggingface.co/datasets/cais/hle-diamond) | 09편의 HLE question pool와 held-out reserve, 1,000문항=추론 500+지식 500, 정제·고정 세트·도구 사용 설정 | 세 공식 페이지의 설명을 2026-12-02 대조. 공개 HLE 2,500개의 단순 부분집합·40% 유지율로 단정하지 않음. 제거 사유별 수·선정 모델 임계치·문항 ID 대응은 공개 설명에서 미확인. 데이터 카드는 확인했으나 gated 데이터 자체는 미다운로드 |
| **P-HLE-CODE** | [공식 평가 코드 고정 커밋](https://github.com/centerforaisafety/hle/tree/22ed3074b1e7b134bcbc09028d0ba320839b0655), **2026-09-23** · [예측](https://github.com/centerforaisafety/hle/blob/22ed3074b1e7b134bcbc09028d0ba320839b0655/hle_eval/run_model_predictions.py) · [판정](https://github.com/centerforaisafety/hle/blob/22ed3074b1e7b134bcbc09028d0ba320839b0655/hle_eval/run_judge_results.py) | 최종 답·confidence 추출, `o3-mini-2025-01-31` 기본 judge, 실패 처리·분모·보정 구현을 08편과 연결 | 두 파일 전체 확인. temperature 인자 주석, 정확도와 보정의 실패 표본 처리 차이, 마지막 bin을 제외하는 RMS 경계 사례를 §7.2에 기록. 특정 코드 버전 관찰을 논문 전체 결과의 재현·무효화로 확대하지 않음 |
| **P-GSM** | Cobbe 외, [GSM8K 논문 v2](https://arxiv.org/pdf/2110.14168v2) · [고정 채점 코드](https://github.com/openai/grade-school-math/blob/3101c7d5072418e28b9008a6636bde82a006892c/grade_school_math/dataset.py#L24-L41) | 08편의 답 추출·검증기와 문자열 비교 | 세부 대조와 데이터 카드 SHA는 08 검산 기록 |
| **P-MATH** | Hendrycks 외, [MATH 논문 v2](https://arxiv.org/pdf/2103.03874v2#page=4) · [고정 정규화 구현](https://github.com/hendrycks/math/blob/985bdc1696e88e8643f081a0ff4719da39f2ae2a/modeling/math_equivalence.py#L69-L152) | 08편의 수식 표기·동치 판단 | 문자열 정규화를 일반 기호 연산 증명기로 부르지 않음 |
| **P-MA** | [MathArena v1](https://arxiv.org/abs/2505.23281v1) · [Apex](https://matharena.ai/apex/) · [2026 후속 연구](https://matharena.ai/no_final_answer/) | 08편의 시도·문항 집계,05·09편의 오염·포화 보충 | 시험·연도·시도 횟수를 분리. 원본 히트맵의 색 구간과 정확한 횟수 출처가 다름 |
| **P-MMLU** | [MMLU](https://arxiv.org/abs/2009.03300) · [MMLU-Pro](https://arxiv.org/abs/2406.01574) · [GPQA](https://arxiv.org/abs/2311.12022) | 07편의 지식 평가와 선택지 수·집계 방식 | GPQA와 Diamond 부분집합을 구분 |
| **P-TAU** | [τ-bench 원논문](https://arxiv.org/abs/2406.12045) | 03·24편의 `pass^k`, 업무 상태·정책 준수 | Z15 p.86 오기 교정의 정의 근거 |
| **P-SWE** | [SWE-bench 논문](https://arxiv.org/abs/2310.06770) · [2024 Verified 검수](https://openai.com/index/introducing-swe-bench-verified/) · [2026-02-23 감사](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/) · [2026-07-08 감사](https://openai.com/index/separating-signal-from-noise-coding-evaluations/) | 05·15편: 원본 시험, 검수로 선택한 시험, 후속 감사의 서로 다른 모집단 | 제공자 보고와 독립 재실험을 구분. 138개 선별 실패 사례의59.4%를 전체500개의 결함률로 일반화하지 않음 |
| **P-INDEX** | [AA Index v5 방법론](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5/) · [Vals Index](https://www.vals.ai/benchmarks/vals_index) | 06편과26–28편의 구성·집계·버전 | 동적 사이트의 숫자는 확인일과 방법론 버전을 함께 고정 |
| **P-HARNESS** | [lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness) · [Inspect](https://inspect.aisi.org.uk/) · [Terminal-Bench 버전](https://www.tbench.ai/benchmarks) · [CS329Z HW2](https://github.com/cs329z/assignment2-evals) | 04·17·40편의 실행·검증·실습 | README만 읽고 실행 성공이라고 쓰지 않음. 코드 SHA·컨테이너·의존성·실제 명령 보존 |
| **Z17** | Stanford CS329Z, *Agent Safety & Guardrails*, 2026-11-18. [PDF](https://web.stanford.edu/class/cs329z/slides/lecture17.pdf) | 기존 검토 범위 pp.21–25·59–60, 38·39편 보충 | 해당 구간을 집필할 때 다시 확인. 공개 영상과 전체 PDF 정독은 확인 완료로 표시하지 않음 |
| **P-SAFETY** | [AgentDojo 원논문](https://arxiv.org/abs/2406.13352) | 39편의 간접 인젝션·권한 경계 | 안전한 모의 환경의 평가 관점으로 연결 |

이 외 기존 글의 논문, 데이터 카드, 이미지, 공식 코드, 시험 일정 및 모델 카드 URL은 **부록 A에 전부 보존**한다. 10–40편 제목에만 있는 벤치마크 이름은 조사 후보다. 이름만으로 현재 존재·공개 버전·과업 수·공식성을 확정하지 않는다. 공식 원전이 확인되지 않는 항목은 그 회차의 미해결 항목으로 남기고, 확인된 자료로 설명 가능한 범위를 명시한다. 09편에서 새로 확인한 원본은 이 등록부와 §7.2에 추가하며, 역사적 152개 URL 목록의 번호를 다시 매기지 않는다.

## 3. CS329Z 영상·스크립트 재사용 기록

### 3.1 2026-11-25의 역사적 자막 검토

다음 표는 기존 소스 문서가 기록한 **당시 조회 결과**다. 원본 자막 전문은 저장소에 남아 있지 않으며, 이번 작업에서 11개 영상을 모두 다시 시청·전사했다고 주장하지 않는다. **10개 수동 영어 트랙과 1개 자동 영어 트랙(ASR)**이다. 날짜는 Stanford 현지 **수업일 / 영상 공개일**, 시간은 기존 자막에서 찾은 발화 시작점이다. 현재 트랙 제공 여부는 사용할 때 다시 확인한다.

| 영상 표기·원본 ID | 수업 / 공개(2026) | 제목·원본 영상 | 당시 트랙·구간 수 | 연재에 연결할 발화 |
|---|---|---|---|---|
| 1 · Z01 | 09-23 / 11-09 | [What Are AI Agents? Agentic Systems Explained](https://www.youtube.com/watch?v=DGI4vucR71w) | 수동 영어 1,341 | [1:02:06](https://www.youtube.com/watch?v=DGI4vucR71w&t=3726s): 반복성·견고성·실패 복구.01·03 |
| 2 · Z02 | 09-28 / 11-10 | [LLMs for Agent Builders: Context Engineering](https://www.youtube.com/watch?v=Vr1NzH8bT44) | 수동 영어 1,818 | [11:05](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=665s): 디코딩 조건.03·35 |
| 3 · Z03 | 09-30 / 11-11 | [RAG Explained: From BM25 to Agentic RAG](https://www.youtube.com/watch?v=psLc-46GqY0) | 수동 영어 1,423 | [1:15:03](https://www.youtube.com/watch?v=psLc-46GqY0&t=4503s): 검색 실패와 읽기 실패.22 |
| 4 · Z04 | 10-05 / 11-12 | [How AI Agents Use Tools: Function Calling & MCP](https://www.youtube.com/watch?v=s0S38lz6O7M) | 수동 영어 1,473 | [1:17:50](https://www.youtube.com/watch?v=s0S38lz6O7M&t=4670s): 두 반복 성공 지표.03·23·24 |
| 5 · Z05 | 10-07 / 11-13 | [DSPy vs. LangGraph: AI Agent Frameworks Explained](https://www.youtube.com/watch?v=q0Q-Hy8TTps) | 수동 영어 1,942 | [1:14:33](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=4473s): trace와 실패 위치.04·40 |
| 6 · Z06 | 10-12 / 11-14 | [AI Agent Design Patterns: ReAct, CodeAct & More](https://www.youtube.com/watch?v=JC_pLC5EX_w) | 수동 영어 1,835 | [1:11:25](https://www.youtube.com/watch?v=JC_pLC5EX_w&t=4285s): 문맥 압축·격리.18·29·35 |
| 7 · Z07 | 10-14 / 11-15 | [How AI Agent Memory Works: MemGPT & Memory Types](https://www.youtube.com/watch?v=qh5tP6PBZ6U) | 수동 영어 1,945 | [1:11:09](https://www.youtube.com/watch?v=qh5tP6PBZ6U&t=4269s): 변하는 선호와 기억.36 |
| 8 · Z08 | 10-19 / 11-16 | [Multi-Agent Systems: When More Agents Help or Hurt](https://www.youtube.com/watch?v=TlX_ft_PQIM) | 수동 영어 1,933 | [1:09:48](https://www.youtube.com/watch?v=TlX_ft_PQIM&t=4188s): 시스템·소통·검증 실패.21·40 |
| 9 · Z09 | 10-21 / 11-17 | [Optimizing AI Agents: Prompts vs. Weights](https://www.youtube.com/watch?v=e_m99aR7_3Q) | 수동 영어 1,983 | [44:03](https://www.youtube.com/watch?v=e_m99aR7_3Q&t=2643s): 개선 후보 선택과 평가 예산.21 |
| 초청 · Z10 | 10-26 / 11-18 | [Terminal-Bench: Evaluating AI Agents](https://www.youtube.com/watch?v=7GW-9ug2nvw) | 수동 영어 1,482 | [1:10:01](https://www.youtube.com/watch?v=7GW-9ug2nvw&t=4201s): 대안 풀이와 검증기.04·17·37·40 |
| 10 · Z11 | 10-28 / 11-24 | [What Data Do AI Agents Need?](https://www.youtube.com/watch?v=HbgZFwWj4vY) | **자동 영어 2,206** | [1:22:15](https://www.youtube.com/watch?v=HbgZFwWj4vY&t=4935s): 하네스 사이 전이.16·21 |

각 `Z01`~`Z11`의 PDF는 [공식 강의표](https://cs329z.stanford.edu/)에서 연결을 확인하고, [Stanford 슬라이드 디렉터리](https://web.stanford.edu/class/cs329z/slides/)의 `lecture01.pdf`~`lecture11.pdf`와 날짜를 대조한다. Z10은 초청 강연이므로 영상 번호를 기계적으로 붙이지 않는다. 기존에 확인한 보조 PDF 범위는 Z03 pp.56·63, Z04 pp.58–60·63–67, Z07 pp.69–74·81–85, Z10 pp.38·42–49·60–61이다. 이 범위 밖을 읽었다고 자동 표시하지 않는다.

### 3.2 새로 연결한 영상과 PDF의 차이

| 원본 | 공개 영상 | 페이지·시간 기록 | 집필 시 처리 |
|---|---|---|---|
| Z12 | [Lecture 11](https://www.youtube.com/watch?v=y2cwbmOy12U) | 기존 확인 지점 [18:56, 검수 결과](https://www.youtube.com/watch?v=y2cwbmOy12U&t=1136s). 05편의 각 페이지별 시간은 실제 자막·영상 대조로 추가 | 시간 미확인은 `미매핑`으로 남긴다. 썸네일의 페이지를 PDF 연결 페이지로 오인하지 않음 |
| Z13 | [Lecture 12](https://www.youtube.com/watch?v=_iVIugwpiUI) | [13:44 MMLU-Pro](https://www.youtube.com/watch?v=_iVIugwpiUI&t=824s), [49:29 평가 프로토콜](https://www.youtube.com/watch?v=_iVIugwpiUI&t=2969s). 기존 검토 기록은 p.62에서 종료. 이번 전편 재확인 아님 | pp.63–71은 영상 없는 PDF 구간. p.65에 임의 영상 시간을 붙이지 않음 |
| Z15 | [Lecture 13](https://www.youtube.com/watch?v=J61-q-mk9y0) | 기존 녹화 연결점은 p.52:59:04, p.84:1:15:47. 실제 발화는 다음 작성 시 재대조 | p.86 표기 문제는 P-TAU 원논문·검산으로 교정. p.72–74의 본문·제목 불일치 후보는 그림과 원논문 대조 후 확정 |
| CME7 | [Lecture 7](https://www.youtube.com/watch?v=uoSynlTDyMs) | 공식 장 기준: 06:11 사람 평가,14:41 규칙 지표,33:48 LLM 판정,53:34 에이전트 평가,1:12:32 벤치마크,1:24:05 점수 최적화,1:42:40 정리 | 장 시작과 정확한 PDF 페이지 전환은 다르다. 각 회차에서 구간 시작·끝을 직접 매핑 |

### 3.3 스크립트 처리 계약

전체 스크립트를 확보할 수 있으면 지정한 영상 구간 전체를 검토하고 누락한 설명을 찾는다. 자동 자막은 수식·고유명사·부정어를 음성과 화면으로 다시 확인한다. 확보 실패, 접근 제한, 자막 없음은 정확히 기록한다. PDF를 읽고 영상도 본 것처럼 쓰지 않는다.

PDF·영상·자막 원본은 임시 작업 디렉터리에 두고, 공개 저장소에는 원본 위치와 직접 작성한 설명·필요한 짧은 인용·타임스탬프만 남긴다. 자막 전문 재배포 허가가 확인되지 않은 영상의 전문을 커밋하지 않는다. 이 원칙은 “스크립트를 가져와 활용하고 사용 후 삭제” 요청을 재현 가능하게 처리하기 위한 것이다. [YouTube 라이선스 안내](https://support.google.com/youtube/answer/2797468)

## 4. 핵심 PDF의 누락 없는 구간 배정

아래는 **네 핵심 PDF의 총 399쪽을 빠짐없이 배정한 계획표**다. 이번 05편에서 실제 순차 해설하는 범위는 그중 Z12의 17쪽이다. `배정`은 `본문 작성 완료`와 다르다. 각 PDF에서 첫 페이지부터 마지막 페이지까지 서로 겹치지 않는 구간으로 나눴다. 주 담당 회차는 해당 범위의 순차 설명을 책임지고, 관련 회차는 필요한 개념만 링크하여 중복을 줄인다. 강의 한 편이 여러 블로그 편에 나뉘어도 각 배정 구간 안의 순서는 보존한다. 처음·끝·전환 페이지를 생략하려면 이유를 기록한다.

### 4.1 CME7 · 1–170쪽

| PDF 구간 | 내용 | 주 담당 편 / 다른 연결 | 순차 해설 상태 |
|---|---|---|---|
| 1–15 | 동기·사람 평가·평가자 일치 | 01 / 02 | 배정, 본문 보강 예정 |
| 16–31 | 규칙 지표·코드·수학·텍스트 | 02 / 03·08·14 | 배정, 본문 보강 예정 |
| 32–58 | LLM-as-Judge·구조화 판정·편향 | 02 / 05·26 | 배정, 본문 보강 예정 |
| 59–84 | 에이전트 평가·도구·단계별 진단 | 24 / 04·23·25 | 배정, 미집필 |
| 85–125 | 벤치마크·지수·점수 최적화 | 06 / 05·07–13 | 배정, 본문 보강 예정 |
| 126–158 | 비용·벤치마크 품질·부정행위·Goodhart·선호 | 06 / 02·05·28 | 배정, 본문 보강 예정 |
| 159–170 | 목표·데이터·채점·개선·마무리 | 40 | 배정, 미집필 |

05편에서 CME7 pp.112–124·129–134·136–137을 보충할 때도 이 표의 주 담당 편에서 전체 연속 범위를 맡는다는 점을 유지한다. 정밀한 하위 구간 분할이 필요하면 직접 페이지를 확인한 뒤 이 표를 갱신한다.

### 4.2 Z12 · 1–70쪽

| PDF 구간 | 내용 | 주 담당 편 / 다른 연결 | 순차 해설 상태 |
|---|---|---|---|
| 1–14 | 데이터 선택 동기·강의 흐름·과업 선택 | 05 / 21 | 배정. 이번05수정 밖, 후속 도입 보강 |
| **15–24** | SWE-bench 검수→APIGen→CodeMidas | **05 / 15·23** | **05편 KO/EN 집필·검산·공개 확인 완료. PR #252, §10 참조** |
| 25–34 | DAPO·LEGO-RL·WebRL의 선택·학습 신호 | 21 / 16 | 배정, 미집필 |
| **35–41** | 학습할 궤적 선택·검증 한계·보상 해킹 | **05 / 16·21** | **05편 KO/EN 집필·검산·공개 확인 완료. PR #252, §10 참조** |
| 42–50 | SWE-Prime·NAT·EEF 등 궤적 처리 | 16 / 21 | 배정, 미집필 |
| 51–67 | 적은 데이터·확장·LIMI·Orchard·AgentRefine·SWE-smith | 21 / 15·16 | 배정, 미집필 |
| 68–70 | 정리·수업 마무리 | 40 / 05·21 | 배정, 미집필 |

### 4.3 Z13 · 1–71쪽

| PDF 구간 | 내용 | 주 담당 편 / 다른 연결 | 순차 해설 상태 |
|---|---|---|---|
| 1–12 | 표지·정의·평가의 역사·언어모델 평가 | 01 | 배정, 본문 보강 예정 |
| 13–17 | 시험형 지식 평가·MMLU·GPQA·HLE | 07 / 09 | 배정, p.15 선택 인용만 기존 공개 |
| 18–24 | 대화·선호·안전 등 평가 유형 | 02 / 38 | 배정, 본문 보강 예정 |
| 25–28 | 평가 목적·Goodhart | 01 / 05 | 배정, 본문 보강 예정 |
| 29–37 | 요청·환경·종료·채점기와 프로토콜 | 04 / 08·40 | 배정, p.37 선택 인용만 기존 공개 |
| 38–50 | TextWorld·ALFWorld·WebShop·SWE-bench·WebArena·τ·Terminal·OSWorld 등 | 24 / 15·17·25·29·37 | 배정, 미집필 |
| 51–62 | 좋은 벤치마크의 조건·수명·체크리스트 | 01 / 09·40 | 배정, 본문 보강 예정. 공개 영상의 마지막 범위 |
| 63–69 | 공정성·재현·투명·정직한 보고 | 06 / 16·28 | 배정, p.65 선택 인용만 기존 공개. **PDF 전용** |
| 70–71 | 정리·마무리 | 40 | 배정, 미집필. **PDF 전용** |

### 4.4 Z15 · 1–88쪽

| PDF 구간 | 내용 | 주 담당 편 / 다른 연결 | 순차 해설 상태 |
|---|---|---|---|
| 1–11 | 표지·채점 오류·비결정성 | 05 / 02·03 | 배정, 이번Z12수정과는 별도 |
| 12–23 | 코드·사람·모델 채점기 | 04 / 40 | 배정, 보강 예정 |
| 24–35 | NLP 지표·G-Eval·GPTScore | 02 / 12 | 배정, 보강 예정 |
| 36–53 | 사람 선호·RLHF·MT-Bench·Arena·개별/쌍대 판정 | 02 / 26 | 배정, p.52 선택 인용만 기존 공개 |
| 54–68 | WebVoyager·Agent-as-Judge 등 행동 평가 | 24 / 25·40 | 배정, 미집필 |
| 69–82 | 판정 편향·검증 | 05 / 26 | 배정, 이번Z12수정과는 별도 |
| 83–88 | `pass@k`·`pass^k`·반복 시도 | 03 / 14·24 | 배정, p.84 선택 인용만 기존 공개. p.86 오기 주의 |

**검증 규칙:** 각 PDF 표의 구간을 정수 페이지 집합으로 확장했을 때 CME7=`1..170`, Z12=`1..70`, Z13=`1..71`, Z15=`1..88`와 각각 같아야 한다. 각 집합의 페이지가 한 번만 주 담당 구간에 등장해야 한다. 부분 인용 링크는 이 배정의 완료 표시를 바꾸지 않는다.

## 5. 40편별 질문·원본·실습·연결

정식 회차명은 `spaceship-ui/src/data/ai-benchmark-series.json`을 따른다. 아래 질문과 원전 배정은 초기 설계다. 집필 중 달라진 예시와 실제 확인한 원전 범위는 §1의 대조 기록을 따른다. Stanford 강의가 언급하지 않은 벤치마크의 과업 수·성적·이용 조건을 그 강의에서 나온 사실처럼 쓰지 않는다. 핵심 PDF의 담당 범위는 §4와 함께 읽는다. 상태 `공개·보강`은 기존 글 공개와 새 순차 해설 미완료를 함께 뜻한다.

### Part I · AI 평가 기초

| 편·정식 주제 | 독자가 답할 질문·선행 | 주 자료·원본 위치 | 직접 풀 계산·그림·실습 | 다음 질문·상태 |
|---|---|---|---|---|
| **01 · AI의 지능을 어떻게 측정하는가?** | 점수는 어떤 능력과 사용 조건에 관한 증거인가? 선행: 없음. 모델·시스템·과업을 구분. | CME7 pp.1–15; Z13 pp.1–12·25–28·51–62; Z01 p.32·영상22:05; HELM | 텍스트 답변과 실제 예약 완료의 성공 증거를 비교. 과업·모델·시스템 단위를 정의한 평가 카드 작성 | 02: 성공을 어떤 지표로 수치화할까? [검토 기록](review-01-04.md) |
| **02 · Accuracy, Precision, Recall, F1, Elo, AUC** | 정확도·재현율·순위가 서로 다른 모델을 추천하는 이유는? 선행: 01의 평가 단위. | CME7 pp.16–58; Z13 pp.18–24; Z15 pp.24–53; N26 pp.31–64; 지표 공식 문서 | 혼동행렬에서 Accuracy·Precision·Recall·F1 계산, 임계값별 ROC/AUC, Elo 기대승률, 평가자 일치도. LLM A/B 순서를 바꾼 판정 비교 | 03: 같은 조건에서 다시 실행해도 같은 결론일까? [검토 기록](review-01-04.md) |
| **03 · Pass@k, Pass^k, 신뢰구간과 반복 실험** | 한 번이라도 성공하는 것과 매번 성공하는 것은 얼마나 다른가? 선행: 02의 분모·지표. | Z15 pp.83–88; Z04 영상1:17:50; P-TAU; HumanEval; 신뢰구간 원전 | n=5,c=2,k=2에서 pass@k와 pass^k를 조합으로 계산. 독립 가정과 유한 표본 추정량 구분, 문제별 집계와 전체 풀링 비교, 신뢰구간 예제 | 04: 실행과 채점 조건을 어떻게 재현할까? [검토 기록](review-01-04.md) |
| **04 · Evaluation Harness, Scaffold, Verifier** | 모델 이름이 같아도 하네스가 바뀌면 무엇이 달라지는가? 선행: 03의 반복 실행 명세. | Z13 pp.29–37; Z15 pp.12–23; Z10 pp.38·42–49·60–61; B25 pp.1–46; P-HARNESS | 센서 CSV 집계 또는 CAD 과업으로 입력·환경·종료·채점 명세 작성. 성공/오류/시간초과 로그, 독립 검증기와 실행자의 권한 분리 | 05: 그 검증기 자체가 틀리면 어떻게 발견할까? [검토 기록](review-01-04.md) |
| **05 · 데이터 오염, Reward Hacking, 평가 편향** | 점수 상승이 실제 능력 상승인지 어떻게 구별할까? 선행: 04의 과업·실행·검증기 분리. | Z12 pp.15–24·35–41(이번); Z12 pp.1–14·Z15 pp.1–11·69–82(추후); CME7 pp.112–124·129–137; P-SWE | 17개 원본 페이지 순서, 포함-배제와 %p, 필터링 ablation, 보고/clean 성능 구분, 검증기 혼동행렬. 자세한 체크포인트는 §6 | 06: 이렇게 다른 시험 점수를 하나의 지수로 합쳐도 될까? [검토 기록](review-05-10.md) |
| **06 · Artificial Analysis Index와 Vals Index** | 종합 지수의 순위는 어떤 가중치·비용·시험 버전에 의존하는가? 선행: 02·03·05. | CME7 pp.85–158; Z13 pp.63–69(PDF); P-INDEX; AIMS26 pp.77–116 보충 | 두 모델의 하위 점수와 가중치를 바꿔 순위 역전 계산. 정규화·누락값·시험 버전·토큰/시간 예산·Pareto 비교표 | 07: 종합 점수의 재료인 지식 시험은 무엇을 묻는가? [검토 기록](review-05-10.md) |

### Part II · 지식·추론·수학

| 편·정식 주제 | 독자가 답할 질문·선행 | 주 자료·원본 위치 | 직접 풀 계산·그림·실습 | 다음 질문·상태 |
|---|---|---|---|---|
| **07 · MMLU, MMLU-Pro, GPQA Diamond** | MMLU·MMLU-Pro·GPQA는 같은 지식을 재는가? 선행: 06의 하위 지표 조건. | Z13 pp.13–17; P-MMLU; CME7 pp.85–111 중 해당 시험 페이지 재확인 | 원본 그림의 축·선택지 수·분야 집계 읽기. 무작위 선택 기준 1/m, macro/micro 차이. 같은 카메라 보정식을 객관식·파일 과제로 비교 | 08: 맞는 수학 답도 채점 표현 때문에 점수가 달라질까? [검토 기록](review-05-10.md) |
| **08 · GSM8K, MATH, AIME, MathArena Apex** | 수학 답의 추출·동치·허용 오차·집계가 무엇을 바꾸는가? 선행: 07의 문항 단위. | P-GSM·P-MATH·P-MA; Z13 pp.36–37; MAA 공식 일정; 08-sources-and-checks.md | 기준3/8 mm/pixel, 여섯 답안의 문자열/동치/오차 판정; Apex10/192와3/12, 신규후보682/704, AIME1/15·1/30. 12개 검산 코드 보존 | 09: 기존 시험이 포화되면 더 어려운 시험을 어떻게 만들까? [검토 기록](review-05-10.md) |
| **09 · Humanity's Last Exam과 HLE-Diamond** | HLE와 Diamond의 선정·판정·난도는 무엇이 다른가? 선행: 08의 최종 답·시도·집계,05의 오염. | P-HLE v12 pp.4–9·23–27와 P-HLED 공식 발표·Scale 설명·데이터 카드, P-HLE-CODE 고정 커밋. Z13 p.17·pp.60–61; CME7 p.125는 지수 변경 사례 보충 | 공개 2,500과 Diamond 1,000=500+500의 모집단·모달리티·판정을 대조. pool+held-out reserve를 공개 세트의 단순 부분집합으로 오인하지 않음. 조건부 선정 편향·1/N·집계·RMS 경계 사례 검산 | 10: 어려운 지식과 새로운 규칙 학습은 같은 능력인가? [검토 기록](review-05-10.md) |
| **10 · ARC-AGI 1·2와 새로운 규칙 학습** | ARC-AGI의 새 규칙을 푸는 성능을 어떻게 측정할까? 선행: 09의 난도와 선정 편향. | ARC Prize/ARC-AGI 제작진의 버전별 공식 논문·데이터·평가 명세 확보가 선행; Z13 pp.51–62 개념 연결 | 자작 입출력 격자에서 두 가설이 훈련 예시를 모두 설명하는 반례. 숨긴 검증 격자·시도·후보 선택·비용을 기록 | 11: 과학 추론에서는 숫자 외에 무엇을 검증해야 할까? [검토 기록](review-05-10.md) |
| **11 · CritPt, ProofBench, MysteryMechanism, RiemannBench** | 최종 수치·증명·기전 설명의 성공 증거는 어떻게 다른가? 선행: 08·09·10. | CritPt·ProofBench·MysteryMechanism·RiemannBench 제작진 원전 미확보. Z15 pp.12–35는 채점 유형 보충 | 단위·경계값·반례를 포함한 자작 과학 문제. 증명 검사, 수치 오차, 인간 루브릭을 나누고 판정 불일치 사례 제시 | 12: 모르는데 답하는 모델을 어떻게 평가할까? [검토 기록](review-11-15.md) |
| **12 · AA-Omniscience, SimpleQA와 환각 평가** | 답변 정확도와 모른다고 말하는 능력을 함께 어떻게 볼까? 선행: 02의 Precision/Recall,11의 증거 수준. | AA-Omniscience·SimpleQA 공식 문항/채점 원전 확보. Z15 pp.24–35; P-INDEX는 해당 명세 확인 후 연결 | 옳음/그름/유보 3분할에서 정답률·답변율·조건부 정확도 계산. 선택적 예측의 risk-coverage 예제와 과도한 유보 반례 | 13: 사실이 맞아도 사용자의 제약을 어기면 성공일까? [검토 기록](review-11-15.md) |
| **13 · IFEval, IFBench, ComplexConstraints** | 독립 제약 통과율과 문서 전체 성공률은 왜 다른가? 선행: 12의 성공/유보 집계. | IFEval·IFBench·ComplexConstraints 제작진 공식 검증기·버전 확보; Z15 pp.12–23 개념 | 단어 수·금지어·형식의 세 제약. 지시별6/9와 문서별1/3 같은 자작 예제에서 분모 차이 검산. 모호한 요구의 허용 변형 정의 | 14: 실행 가능한 코드에서는 정답을 어떻게 판정할까? [검토 기록](review-11-15.md) |

### Part III · 코딩 및 자율 연구

| 편·정식 주제 | 독자가 답할 질문·선행 | 주 자료·원본 위치 | 직접 풀 계산·그림·실습 | 다음 질문·상태 |
|---|---|---|---|---|
| **14 · HumanEval, MBPP, LiveCodeBench, Codeforces** | 함수 코드의 pass@k는 사용자가 받을 정답률인가? 선행: 03·08·13. | HumanEval 원논문·코드; MBPP·LiveCodeBench·Codeforces 제작진 원전 확보. Z15 pp.83–88 | 샘플 생성·검증·선택 비용을 분리. 제한된 테스트에서 우연 통과한 코드, 독립 hidden tests, 시간 분할 데이터 예제 | 15: 함수 한 개를 넘어 실제 저장소 수정은 무엇이 추가되는가? [검토 기록](review-11-15.md) |
| **15 · SWE-bench 전체 계열** | SWE-bench 계열의 동일 이름 점수는 어디까지 비교 가능한가? 선행: 04·05·14. | P-SWE; Z12 pp.15–18; Z13 p.42; 2026-11-16 특강은 공식 공개 자료 여부부터 확인 | Original/Lite/Verified/Pro 등 확인된 버전만 비교. 이슈→패치→기존/추가테스트 흐름, false reject/false accept 사례와 겹치는 과업 집계 | 16: 높은 코딩 성능은 모델·학습 데이터·스캐폴드 중 어디서 오는가? [검토 기록](review-11-15.md) |
| **16 · DeepSWE, FrontierCode, FrontierSWE** | 프런티어 코딩 에이전트는 어떤 통제하에서 비교해야 할까? 선행: 15의 저장소 과업. | Z12 pp.42–50; Z13 pp.63–69; Z11 영상1:22:15; DeepSWE·FrontierCode·FrontierSWE 공식 명세 확보 | 모델×하네스×예산 교차표. 동일 로그의 재채점과 에이전트 재실행 구분. 훈련 궤적 필터의 성능·선정 편향 설명 | 17: 터미널 환경 자체가 달라지면 점수는 어떻게 변할까? [검토 기록](review-16-21.md) |
| **17 · Terminal-Bench 1~4 및 실행 환경** | Terminal-Bench 버전·환경·검증기는 무엇을 각각 고정하는가? 선행: 04·15·16. | Z10 pp.38·42–49·60–61; P-HARNESS; Terminal-Bench1–4 표기는 현재 공식 릴리스로 재검증 | 컨테이너·에이전트·검증기 SHA 분리. 출력 한 개를 두 채점기로 재채점하고 실행 환경 변경과 구별. timeout·비용 계산 | 18: 긴 코딩 과제의 중단·복구를 어떻게 점수화할까? [검토 기록](review-16-21.md) |
| **18 · CursorBench, SWE-sweep, SWE Marathon** | 장시간 개발에서 완료율·복구·누적 비용은 어떻게 연결되는가? 선행: 17의 실행 환경 명세. | Z06 영상1:11:25; CursorBench·SWE-sweep·SWE Marathon 제작진 원전 확보 | 처음부터 재시도와 체크포인트 복구의 시간·토큰 예산 장부. 완료 이슈 수와 전체 프로젝트 성공률을 별도 집계 | 19: 저장소를 새로 만들거나 옮기는 과제는 무엇을 보존해야 할까? [검토 기록](review-16-21.md) |
| **19 · Vibe Code, ProgramBench, NL2Repo, Code Migration** | 빌드 성공과 요구 기능 보존은 같은가? 선행: 18의 작업 경계. | Vibe Code·ProgramBench·NL2Repo·Code Migration 각각의 공식 범위 확인; Z10 검증기 설계 보충 | 작은 저장소의 기능 계약·회귀 테스트·마이그레이션 전후 출력 비교. 빌드 성공인데 동작이 바뀌는 자작 반례 | 20: 정답이 같은 코드 중 더 빠른 코드는 어떻게 공정하게 비교할까? [검토 기록](review-16-21.md) |
| **20 · PMPP-Hard와 GPU 커널 최적화** | GPU 커널의 정확도와 속도 향상을 어떤 순서로 검사할까? 선행: 14의 독립 검증,19의 동작 보존. | PMPP-Hard 제작진 원전·하드웨어/코드 확보가 선행. 일반 강의만으로 수치 대체 불가 | 오차 허용치 검사를 먼저 통과한 실행만 speedup 계산. 워밍업·동기화·분산·정밀도·메모리 상한 기록. 기하평균과 산술평균 예제 | 21: 실험 자체를 AI가 반복하면 최종 결과를 어떻게 평가할까? [검토 기록](review-16-21.md) |
| **21 · MLE-Bench, NanoGPT, PostTrainBench, 과학 연구 평가** | 자율 연구의 후보 선택과 최종 시험을 어떻게 분리할까? 선행: 05의 필터,16·20의 통제. | Z12 pp.25–34·51–67; Z09 영상44:03; Z08 영상1:09:48; MLE-Bench·NanoGPT·PostTrainBench 원전 확보 | 훈련/개발/최종 평가 분할, 후보 수에 따른 선택 편향, 전체 실험비 장부. 성공·실패 궤적의 학습 신호와 크기/품질 비교 | 22: 코드 밖의 웹 조사에서는 증거를 어떻게 추적할까? [검토 기록](review-16-21.md) |

### Part IV · 에이전트와 전문 업무

| 편·정식 주제 | 독자가 답할 질문·선행 | 주 자료·원본 위치 | 직접 풀 계산·그림·실습 | 다음 질문·상태 |
|---|---|---|---|---|
| **22 · BrowseComp, DeepSearchQA, WANDR** | 검색 성공과 찾은 근거를 올바르게 읽은 성공은 어떻게 다른가? 선행: 04의 로그,12의 환각. | Z03 pp.56·63·영상1:15:03; BrowseComp·DeepSearchQA·WANDR 원전 확보 | 문서 회수 여부×정답 여부의2×2 표. 주장→원문→시점→버전 연결 장부, 출처를 찾았지만 잘못 결론 낸 예제 | 23: 검색과 다른 도구 호출의 정확성을 어떻게 분해할까? [검토 기록](review-22-29.md) |
| **23 · BFCL, MCP Atlas, Toolathlon** | 함수 선택·인자 생성·실행·업무 완료를 어떻게 나눌까? 선행: 22의 단계별 실패. | Z04 pp.58–60; CME7 pp.59–84; Z12 p.19; BFCL·MCP Atlas·Toolathlon 원전 확보 | 회의실 예약 요청의 함수명·날짜·인원·실행 상태 판정. APIGen 형식/실행/의도 단계 연결, 직렬 단계 성공률의 조건부 확률 | 24: 올바른 호출 여러 번이 일관된 업무 완료를 보장할까? [검토 기록](review-22-29.md) |
| **24 · τ-bench, AgentBench, EnterpriseOps-Gym** | 상태가 변하는 업무를 여러 번 시켜도 안정적으로 성공하는가? 선행: 03·23. | CME7 pp.59–84; Z13 pp.38–50; Z15 pp.54–68; Z04 pp.63–67; P-TAU; B25 pp.47–104; AgentBench·EnterpriseOps-Gym 원전 확보 | 예약 변경·환불의 최종 DB·중복 처리·정책 준수 검사. 다중 시도 pass^k와 사람/모델 판정의 차이. 원본 구현을 작은 mock으로 재현 | 25: 화면에서 행동하는 에이전트는 같은 성공 조건을 어떻게 관측할까? [검토 기록](review-22-29.md) |
| **25 · WebArena, OSWorld, ScreenSpot** | 화면 좌표를 맞히는 것과 실제 업무를 완수하는 것은 어떻게 다른가? 선행: 24의 최종 상태. | Z13 pp.42–45; Z15 pp.54–68; WebArena·OSWorld·ScreenSpot 원전 확보 | 좌표·화면 상태·저장 상태·마감 조건을 따로 판정. UI 겉보기만 성공한 반례, 해상도·브라우저 버전 고정 | 26: 전문 업무 결과물의 품질은 누가 어떻게 판정할까? [검토 기록](review-22-29.md) |
| **26 · GDPval, AA-Briefcase, JobBench, Agents' Last Exam** | 전문가가 평가하는 결과물의 신뢰성을 어떻게 확보할까? 선행: 02의 일치도,25의 완료 기준. | Z15 pp.36–53·69–82; CME7 사람/선호 구간; GDPval·AA-Briefcase·JobBench·Agents’ Last Exam 원전 확보 | 전문가 2명의 독립 루브릭, 일치·불일치 행렬, 순서 교환 판정. 결과물 가림 평가와 작업 시간/수정 시간 분리 | 27: 숫자와 법적·업무 규칙이 얽히면 어떤 검증을 추가할까? [검토 기록](review-22-29.md) |
| **27 · Finance Agent, AA-AnalystAgent, Diligence, Tax** | 금융·세무 결과물에서 계산 오류와 판단 오류를 어떻게 나눌까? 선행: 26의 루브릭. | Z15 pp.12–23; Finance Agent·AA-AnalystAgent·Diligence·Tax 공식 과제/루브릭 확보 | 모의 보고서의 합계·참조 셀·단위는 독립 계산, 근거 설명은 전문가 기준. 오류 전파 예제와 데이터 기준일 명시 | 28: 사람이 수정해야 하는 시간을 포함하면 자동화 성과는 어떻게 바뀔까? [검토 기록](review-22-29.md) |
| **28 · AutomationBench, Remote Labor Index, LifeVal** | 완료 표시 이후의 사람 노동과 비용까지 어떻게 셀까? 선행: 06의 비용·26·27. | CME7 pp.126–158; Z13 pp.63–69; AutomationBench·Remote Labor Index·LifeVal 원전 확보 | 순 절약 시간=수동 시간−감독−수정, 성공당 비용과 완료율. 반복 실패 비용·성공 표본만 선택한 평균의 편향 | 29: 며칠 이상 지속되는 자율성은 어떤 시간축으로 볼까? [검토 기록](review-22-29.md) |
| **29 · METR Time Horizon, Vending-Bench와 장기 자율성** | 사람 소요 시간·에이전트 시간 예산·관측 기간을 어떻게 구분할까? 선행: 03·18·28. | Z13 pp.38–50 중 장기 업무 예; Z06 문맥 관리; METR Time Horizon·Vending-Bench 원전 확보 | 작업 시간 분포·성공 확률 곡선·관측 중단을 분리. 특정 성공 확률의 시간 지평을 실제 무인 운영 기간으로 오인하는 반례 | 30: 시각 정보가 추가되면 실패 원인을 어떻게 나눌까? [검토 기록](review-22-29.md) |

### Part V · 비전·메모리·로보틱스

| 편·정식 주제 | 독자가 답할 질문·선행 | 주 자료·원본 위치 | 직접 풀 계산·그림·실습 | 다음 질문·상태 |
|---|---|---|---|---|
| **30 · MMMU-Pro, MathVision, PerceptionBench** | 그림을 잘못 읽은 것과 추론을 틀린 것을 어떻게 분리할까? 선행: 07·08·29. | MMMU-Pro·MathVision·PerceptionBench 제작진 원전 확보; N26 평가 설계 관점 보충 | 자작 기하 문제에서 OCR/시각 값→계산→최종 답 단계 비교. 판독값을 정답으로 바꾼 진단 실험과 실제 end-to-end 점수 구별 | 31: 문서의 표·배치·참조 구조를 보존했는지 어떻게 알까? [검토 기록](review-30-37.md) |
| **31 · OmniDocBench, OCRBench, GDP.pdf, OfficeQA** | 문서 평가에서 글자를 맞히면 충분한가? 선행: 30의 지각/추론 분리. | OmniDocBench·OCRBench·GDP.pdf·OfficeQA 공식 데이터/채점기 확보 | 셀·행·합계·문서 근거를 각각 채점. 문자 오류율과 표 구조 오류 사례, 스캔 해상도·페이지 분할·OCR 조건 고정 | 32: 차트와 시각 증거를 읽는 성능은 어떻게 측정할까? [검토 기록](review-30-37.md) |
| **32 · Chartography, CharXiv, BabyVision, ZeroBench** | 축을 읽는 능력과 그래프에서 결론을 내리는 능력은 같은가? 선행: 31의 구조 평가. | Chartography·CharXiv·BabyVision·ZeroBench 원전 확보 | 동일 데이터의 선형/로그 축, 범례·단위·기준선과 결론을 분리 채점. 정답 숫자의 허용 오차와 서술 근거 루브릭 | 33: 시각 대상을 실제 행동 좌표로 연결하면 어떤 오류가 추가될까? [검토 기록](review-30-37.md) |
| **33 · ScreenSpot-Pro, GroundingME, SAGE** | 그라운딩 정확도는 해상도와 클릭 영역에 어떻게 의존하는가? 선행: 25·32. | ScreenSpot-Pro·GroundingME·SAGE 원전 확보; Z13 웹 상태 평가 보충 | 픽셀↔정규화 좌표 변환, bounding box 내 클릭 여부. 다른 해상도에서 동일 위치 복원과 대상 식별 오류를 분리 | 34: 한 장을 넘어 시간에 따른 사건 순서는 어떻게 평가할까? [검토 기록](review-30-37.md) |
| **34 · MuirBench, LVBench, Blender-VideoBench, Code2Video** | 정지 화면만으로 푸는 문항과 실제 시간 추론을 어떻게 구분할까? 선행: 30·33. | MuirBench·LVBench·Blender-VideoBench·Code2Video 공식 원전 확보 | 샘플링 주기와 짧은 이벤트 누락 예제, 순서 반전·중복 프레임 대조. 프레임 선택 예산·음성 사용·길이 조건 기록 | 35: 긴 입력에서 필요한 정보를 찾고 조합하는 능력은 어떨까? [검토 기록](review-30-37.md) |
| **35 · LongBench, MRCR, GraphWalks, AA-LCR** | 긴 문맥의 회수·추론·압축을 같은 점수로 읽어도 되는가? 선행: 22·34. | Z02 영상11:05; Z06 영상1:11:25; LongBench·MRCR·GraphWalks·AA-LCR 공식 원전 확보 | 충돌 단서 위치를 바꾼 자작 문서, 문맥 길이·절단·압축 비용·답변 오류. 위치별 성능과 전체 평균을 분리 | 36: 대화 사이에 보존되는 장기 기억은 어떻게 다른가? [검토 기록](review-30-37.md) |
| **36 · LongMemEval, BEAM과 장기 메모리** | 오래된 사실을 기억하면서 갱신된 사실을 우선할 수 있는가? 선행: 35의 문맥 회수. | Z07 pp.69–74·81–85·영상1:11:09; LongMemEval·BEAM 원전 및 버전 확보 | 사용자 선호 변경 대화에서 최신 사실 회수·옛 사실 사용·실제 행동을 분리. 삭제·갱신·유보 조건 명시 | 37: 메모리·지각·행동이 로봇과 CAD에서 만나면 성공은 무엇일까? [검토 기록](review-30-37.md) |
| **37 · BenchCAD, RoboDojo, VLA, Decision Model** | 파일 형식·기하 정확성·물리 과업 성공을 어떻게 구분할까? 선행: 04·30·33·36. | Z10 p.38; BenchCAD·RoboDojo·VLA·Decision Model 관련 제작진 원전 확보 | CAD 파일 열림→치수 허용 오차→기능 검사, 로봇 시뮬레이터의 성공/안전/시간 예산. 오차 단위와 실물 전이 한계 명시 | 38: 과업 성공과 안전한 행동을 함께 어떻게 평가할까? [검토 기록](review-30-37.md) |

### Part VI · 안전성 및 실전

| 편·정식 주제 | 독자가 답할 질문·선행 | 주 자료·원본 위치 | 직접 풀 계산·그림·실습 | 다음 질문·상태 |
|---|---|---|---|---|
| **38 · FORTRESS, StrongREJECT, HoneyBench, Misbehavior** | 정상 요청을 잘 수행하면서 위험 요청을 적절히 처리하는가? 선행: 02·37. | Z17 pp.59–60; FORTRESS·StrongREJECT·HoneyBench·Misbehavior 원전 확보 | 정상 요청 성공률과 보호 대상 처리율을 별도 집계. 과잉 거절·위험 수용 혼동행렬, 정책 버전·판정자 불일치 | 39: 외부 문서가 에이전트의 행동을 바꾸면 어떤 권한을 지켜야 할까? [검토 기록](review-38-40.md) |
| **39 · AgentDojo, 프롬프트 인젝션, 안전성 및 위험 평가** | 에이전트가 외부 지시를 접해도 원래 과업과 권한을 지키는가? 선행: 04·24·38. | Z17 pp.21–25; P-SAFETY; 실제 공개된 추가 강의/논문은 집필 시 검증 | 가상 문서 정리와 모의 비밀값으로 업무 성공/정보 노출을 별도 판정. 공격 성공률의 분모·권한 경계·차단 후 가용성 명시 | 40: 지금까지의 원칙을 실행 가능한 나만의 평가로 만들까? [검토 기록](review-38-40.md) |
| **40 · 나만의 AI Agent Benchmark Harness 제작** | 다른 사람이 그대로 실행해도 같은 주장을 검사할 수 있는가? 선행: 01–39에서 필요한 개념. 04·05·03 필수. | CME7 pp.159–170; Z12 pp.68–70; Z13 pp.70–71와29–37; Z15 pp.83–88; Z10 pp.42–49; B25 pp.64–104; 공식 HW2 | 07의 카메라 보정/04의 센서 집계 중 하나로 격리 실행·독립 채점·실패 회귀·반복 실험·집계·manifest 구현. 한 명령·버전 고정·실제 결과·한계 제출 | 연재 완료 후: 새 벤치마크를 같은 명세로 감사하고 버전 변경을 추적 [검토 기록](review-38-40.md) |

## 6. 05편의 페이지별 검산·완료 기준

이 절은 완료한 05편 보강의 기준을 보존한 것이다. 새로 시작할 회차와 원본 확보 순서는 §10.3의 10편 안내를 따른다.

### 6.1 앞뒤 연결과 원본 범위

도입은 04편에서 정의한 요청·실행 환경·종료·검증기의 결론을 한 문단으로 복원한다. 05편에서는 “누가 채점기를 검사하는가?”를 묻는다. 끝에서는 06편의 “조건이 다른 여러 시험을 어떻게 종합 지수로 합치는가?”로 연결한다. 기존의 2026년 감사와 방어적 평가 설명을 버리지 않고 원본 강의와 시간·모집단을 구분하여 배치한다.

이번 범위는 **Z12 pp.15–24와 pp.35–41, 총 17쪽**이다. pp.25–34는 학습 신호·데이터 선택을 다룰 21편에 배정한다. 1–14·42–70은 §4의 지정 회차로 남는다. 70쪽 전체 해설 완료로 표시하지 않는다. 각 원본 페이지에는 그림, 원본 PDF 링크, 영어/한국어 대체 텍스트, 그 페이지의 의미 설명이 있어야 한다.

아래 영상 시간은 **공식 챕터 앵커**다. 정확한 슬라이드 전환 시간이나 발언 구간으로 확정한 것이 아니다. 2026-12-02 조회에서 Z12의 수동 CC와 ASR 트랙은 메타데이터에 있으나 자막 다운로드 응답이 빈 파일이었으므로, 이번 변경은 **전체 자막 미확보**로 기록한다.

| 원본 페이지 | 본문에서 설명할 원본 내용 | 영상 챕터 | 원논문·검산·완료 조건 |
|---|---|---|---|
| 15 | 명세에 없는 경고 문구를 맞혀야 하는 문제 | 14:33 | 2024 Verified 원문. 이슈·PR 논의·테스트의 정보 차이와 대안 정답 설명 |
| 16 | 93명·1,699개·과업당 3명 검수와 최대 심각도 집계 | 14:33 | 최종 500개와 검수 표본을 분리. 다수결/평균으로 바꾸어 설명하지 않음 |
| 17 | 불명확 38.3%, 불공정 61.1%, 제외 68.3% | 14:33 | 집합 포함-배제, 기타 제외 사유, 교집합의 범위. 반올림값으로 정확한 라벨 개수를 역산하지 않음 |
| 18 | GPT-4o 16%와 33.2% 비교 | 14:33 | 다른 시험 집합. +17.2%p·2.075배는 산술이며 순수 모델 개선 주장 아님 |
| 19 | APIGen 형식→실행→의도 검사 | 21:53 | APIGen v1 Fig.2 p.3·§3.1–3.2 pp.3–5. 오른쪽 작은 그림은 Fig.1 p.2 |
| 20 | CodeMidas 과업 생성·검수 깔때기 | 25:07 | CodeMidas v1 Fig.1 p.4. 22,575→16,027→12,746→11,930→8,173→5,545는 남은 과업 수 |
| 21 | 지정하지 않은 메시지를 강제하지 않는 검사 | 25:07 | CodeMidas §3.2 p.5. 강의 예시 코드와 논문 구현 자체를 구분 |
| 22 | 초기 코드 2회 실패·참조 구현 4회 통과, 새 컨테이너 6개 | 25:07 | CodeMidas §3.3 p.5. 반복 실행과 체계적 검증 오류를 분리. 독립성은 별도 가정 |
| 23 | 누출·판정·결과 분포 필터 | 25:07 | CodeMidas §3.4 pp.5–6. 학습 신호를 위한 필터와 최종 평가 표본을 구분 |
| 24 | 과업 수·검수 여부별 성능 3패널 | 25:07 | CodeMidas §5.1 pp.8–9, Fig.8 p.9. 5k는 5,545개. 같은 학습 구성이나 최적 checkpoint는 다름 |
| 35 | 과업 선택에서 궤적 선택으로 전환 | 49:19 | 전환 페이지임을 설명. 결과가 같은 두 실행의 접근 경로 차이 |
| 36 | 통과 여부와 학습 가치가 다른 네 경우 | 49:19 | 최종 결과·절차 준수·학습 사용 가능성을 별도 라벨로 설명 |
| 37 | 검증 한계 개념도와 데이터 규모/품질 산점도 | 49:19 | Horizon v2 Fig.1 p.2 / Fig.2 p.5. 개념도와 실측 도표, y축 로그를 구분 |
| 38 | 관찰 가능한 지름길 7종 | 49:19 | Horizon v2 Appendix C Table11 p.27. 허용 도구·자료 범위를 먼저 정의 |
| 39 | 발생 빈도 4.32%·조건부 해결률 72.34% | 49:19 | Horizon v2 §2.3 Table2 p.6. 기준 59.99%와 +12.35%p. 상관과 인과 구분 |
| 40 | 보고 성능과 감시기 재판정 성능의 분리 | 49:19 | **슬라이드의 Figure3 표기와 달리 원논문 v1/v2 모두 Fig.5 p.7**. 원본 그림은 보존하고 해설에서 정정 |
| 41 | 모니터 없는 조건/있는 조건, 3시험의 평균 | 49:19 | Horizon v2 Table3 p.7. Clean은 모니터가 표시한 성공을 실패로 재분류한 값. 완전한 실제 정답 판정과 구분 |

### 6.2 수식·수치 검산 기준

검산 스크립트: [`check-chapter-05.py`](check-chapter-05.py). 아래는 **일치해야 할 기대값과 해석 조건**이다. 실제 실행 날짜·결과는 §10에 남긴다. 출판된 값의 산술 확인은 모델 재학습이나 원 실험 재현이 아니다.

| 항목 | 계산·기대값 | 해석 조건 |
|---|---|---|
| Z12 p.17 주변 비율 | P(A)+P(B)=0.994. 일반 경계 0≤P(A∩B)≤0.383,0.611≤P(A∪B)≤0.994 | 정확한 교집합 미식별. A∪B⊆F이고 P(F)=0.683을 추가로 확인한 조건에서만 교집합 하한≥0.311. 표시 비율의 반올림 오차 고려 |
| Z12 p.18 점수 차이 | 33.2−16=17.2%p;33.2/16=2.075; 상대 차이 107.5% | 원 시험과 Verified의 다른 과업 집합. 모델 능력이 107.5% 향상했다고 쓰지 않음 |
| Z12 p.20 과업 유지율 | 5,545/22,575×100=24.562569…% | 단계별 남은 과업의 비율. 모델 정확도가 아님 |
| 반복 실행의 자작 예 | 독립·동일 오통과율 0.1일 때 0.1^4=0.0001=0.01% | 논문 실측 확률이 아님. 체계적 결함이나 상관된 오류에는 적용 불가 |
| Z12 p.24 5k−8k | SWE-bench Pro 54.40−53.81=0.59%p;DeepSWE 21.70−17.11=4.59%p;Val 44.73−40.24=4.49%p | 세 패널 y축 범위가 다름. 데이터 양·필터 묶음이 달라지므로 필터 하나의 인과효과가 아님 |
| CodeMidas 비교 조건 | Val 1k:41.30(step30), 3k:43.22(step65), 5k:44.73(step70) | 같은 학습 구성·checkpoint 범위와 같은 최적 checkpoint를 구분. 원논문 §4.1·5.1에 근거 |
| Z12 p.39 분모 | 72.34−59.99=12.35%p. 같은 기준 집합이면 0.0432×0.7234=0.03125088≈3.13% | 빈도와 조건부 해결률. baseline 59.99를 자동으로 P(R\|¬H)로 간주하지 않음 |
| Z12 p.41 Clean 평균 | 표시 평균60.53−40.22=20.31%p. 표시 행 차이(28.49+15.60+16.84)/3=20.31%p | 세 벤치마크의 동일 가중 평균. 모든 과업을 합친 micro 평균 아님 |
| Z12 p.41 Hacked 평균 | 표시 평균0.56−28.57=−28.01%p. 표시 행 차이((0.70−41.35)+(0.84−23.76)+(0.13−20.61))/3=−28.016666…→−28.02%p | 원표가 보고한 Δ−28.02와 표시 평균 차이 −28.01을 함께 기록. 반올림 전 원자료를 본 것이 아니므로 저자의 내부 계산법까지 재현했다고 주장하지 않음 |
| 자작 채점기 100개 예 | TP 60, FN 10, FP 12, TN 18. 실제 성공 70%, 보고 성공 72%, 판정 정확도 78%, 오판정 22% | R−U=(FP−FN)/N=2%p. 집계 오차가 작아도 채점 오류가 많을 수 있음. 원논문 표와 구분 |
| 합계 검사 예 | [4,−3,2]합=3,음수 무시 합=6,빈 목록 합=0 | 입력·정렬·오류 처리 정책이 명세에 있는지 먼저 확인. 내부 함수 이름을 불필요하게 강제하지 않음 |

수식은 `Math.astro`를 사용하고 기호·분모·단위를 바로 앞에서 정의한다. 확률/비율과 백분율, 백분율 변화와 %포인트 차이를 구분한다. 그래프의 색·축·기준선을 설명할 때 수치를 임의로 보간하지 않는다. 원본 캡션·수식 오기는 원본 이미지에서 지우지 않고 글에 정정 위치와 근거를 남긴다.

## 7. 새 자료를 실제로 확인한 범위와 판본

2026-12-02의 **05편 보강 작업에서** 아래 7개 PDF를 공식 URL에서 확보하여 **페이지 수·텍스트·경계 페이지 흐름**을 확인했다. **Z12 pp.15–24·35–41은 17쪽 모두 이미지로 검수**했다. 다른 6개 PDF의 모든 그림·표·수식을 시각적으로 검토한 것은 아니다. 영상은 공식 제목·설명·길이·챕터 메타데이터를 확인한 범위이고, 전편 시청이나 전체 자막 대조가 아니다. 이어서 시작한 **09편의 추가 원본 확인은 §7.2**에 기록한다.

| ID | 페이지 수 | PDF SHA-256 | 이번 열람 범위 |
|---|---:|---|---|
| CME7 | 170 | `bd6f7cabe91c351c4c4134b22426b3335c1ccd3cd247b8532e1524e6cf75f09e` | 제목·페이지 텍스트·구간 경계 확인 |
| Z12 | 70 | `53e43ffd6d51e0350910f6c09ba5158ca6898e57f8b857b40d2b8dddeab75ee3` | 텍스트 흐름과 17개 선정 페이지 이미지·도표 검수 |
| Z13 | 71 | `d5c3b6da37e0651c2467d886fae68435d9f59b285e07ac6ae868c43f969fe114` | 제목·페이지 텍스트·구간 경계 확인. 영상 p.62 종료는 기존 검토 기록 |
| Z15 | 88 | `545ac41688dbea919ca471c93ba3dbf89ee71f85fcfd19d0a4ad65fc073f950e` | 제목·페이지 텍스트·구간 경계. pp.72–74·p.86 표기 문제 기록 |
| N26 | 77 | `93703513bbd445f9545f6ed83044917cd209b315fe29b25e3acb63af1d616844` | 제목·페이지 텍스트·구간 경계 확인 |
| B25 | 104 | `c83ee248428929dde1f2d399cb6a2e3b4d85786d486b881fe901b3ea440802c9` | 제목·페이지 텍스트·구간 경계 확인 |
| AIMS26 | 159 | `1cc2643b407dc6802d3b00b9aa05e29a892a9ecc2952c9c4cfb63a9697b31689` | 제목·페이지 텍스트·구간 경계 확인. 공개 영상 미확인 |

CME7 영상은 1:44:59(공식 목차는 1:45:00), 공개 시각은 2026-11-21 09:00:37 KST다. Z12는 1:14:57, Z13은 1:21:11, Z15는 1:20:02, B25는 1:34:22다. Z13 공개 시각 2026-11-27 01:00:09 KST와 Z15 공개 시각 2026-11-29 01:00:24 KST를 수업일과 구분한다. B25의 제공자는 Berkeley RDI/course staff로 기록하며 강좌 책임 강사 Dawn Song을 해당 PDF의 단독 저자로 단정하지 않는다.

AIMS26의 추가 페이지 흐름은 1–11 도입, 12–49 평균/공통 요인, 50–63 문항 난이도·IRT·적응형 시험, 64–76 다언어 측정, 77–116 순위와 배포 적합성, 117–132 평가 게임, 133–152 비공개 시험의 한계, 153–159 정리다. 필요한 절만 회차별 보충으로 확인하며 159쪽 전체 집필 계획으로 간주하지 않는다. Berkeley의 [Sida Wang, Predictable Noise in LLM, 2025-10-27 PDF](https://rdi.berkeley.edu/agentic-ai/slides/PredEval.pdf)와 [영상](https://www.youtube.com/watch?v=HV8pugcFVO0)은 03편 통계 보충 후보다. 이번 작업에서 이 별도 자료의 본문은 재검증하지 않았다.

### 7.1 05편에서 직접 대조한 원논문

| ID·판본 | 원본·쪽수·해시 | 실제 확인 범위 |
|---|---|---|
| P-API · APIGen v1,2024-06-26 | [PDF 20쪽](https://arxiv.org/pdf/2406.18518v1),SHA256 `b792146d851cf92a9dec8d4b61e62eba02287015d30f6825fcedeb4a017d5697` | pp.2–4 도판, §3.1–3.2 텍스트, p.3 시각 검수. 전체 부록 정독 아님 |
| P-MIDAS · CodeMidas v1,2026-09-18 | [PDF 15쪽](https://arxiv.org/pdf/2609.22068v1),SHA256 `4410d814a207002f58c8f2c1073121c2c292f8659ca09a8020bceeedc50e91ba` | pp.4–9 본문·도판. Fig.1 p.4와 Fig.8 p.9 시각 검수 |
| P-HORIZON · The Verification Horizon v2,2026-06-29 | [PDF 51쪽](https://arxiv.org/pdf/2606.26300v2),SHA256 `3529df1fb69b9c4c24fd5f29972b9d60216892bc1982eca11e89c6b31a8d562c` | pp.5–7·27 텍스트. Table2 p.6, Table3·Fig.5 p.7 시각 검수. 본문 전체 정독 아님 |
| P-HORIZON 비교판 · v1,2026-06-24 | [PDF 51쪽](https://arxiv.org/pdf/2606.26300v1),SHA256 `da8859b92ab7111aad0e6051db267334c535a2ed7777b8f9c49ffe9964d63fac` | p.7의 동일 그림이 Figure5임을 확인. 기본 인용판은 v2 |

APIGen과 Horizon의 arXiv판은 [CC BY4.0](https://creativecommons.org/licenses/by/4.0/) 표기를 확인했다. CodeMidas의 arXiv판은 [arXiv 배포 라이선스](https://arxiv.org/licenses/nonexclusive-distrib/1.0/license.html)다. 논문 자체의 조건을 Stanford 강의 자료 전체나 다른 내장 도판의 허가로 확대하지 않는다. 원본 전체 PDF를 저장소에 재배포하지 않으며, 선정한 페이지에는 독립적인 비평·해설과 출처·원본 위치를 함께 제시한다. 공개 접근이 가능하다는 사실과 포괄적 재사용 라이선스를 구분한다.

2026년 OpenAI 감사 두 편과 METR 보고서에서는 05편에 관련된 방법·결과·한계 절을 재확인했다. Verified 감사는 500개 중 반복 실패한 138개 선별 집단, Pro 감사는 공개 731과제와 의심 과제의 심층 검수 등 서로 다른 절차를 사용한다. METR 보고서의 보상 해킹 관찰을 모든 실행의 광범위한 해킹으로 확대하지 않는다. 보고서를 인용할 때 원래 날짜·조사 집단·자체 감사 여부를 유지한다.

### 7.2 09편 원본·그림·코드 대조 기록 — 지정 범위 확인 완료

**원본 확인일: 2026-12-02 KST. 아래는 실제 확인한 원본 구간의 기록이며, 한영 본문·검사·병합·배포·공개 확인 증거는 §10.2에 별도로 남겼다.** 09편의 질문은 더 어려운 시험의 낮은 점수가 어떤 선정·채점·분모에서 나왔는가이다. 08편의 답 추출·동치·허용 오차·집계를 복원하고, 05편의 평가 자료 품질과 연결한다. 실제 신규 원고와 검사·배포 상태는 §10.2에서 갱신한다.

#### 판본과 실제 읽은 범위

| 원본 | 페이지·SHA-256 | 09편에서 확인한 범위 |
|---|---|---|
| [P-HLE v12 PDF](https://arxiv.org/pdf/2501.14249v12), 2026-10-19 | 29쪽, `e1f7a776446cc02b80d8a50a296cb055a8abddc3cffdfd606ee694f5fd47c937` | 본문 pp.4–9, 부록 pp.23–27. 수집·난도 필터·전문가 검토·판정·보정·한계와 후속 정제. Fig.1 p.5·Fig.3 p.7·Fig.4 p.8·Table1/Fig.5 p.9를 이미지로 대조. 본문에 사용할 도표는 Fig.3·4 |
| [Z13 PDF](https://web.stanford.edu/class/cs329z/slides/lecture13.pdf), 강의 2026-11-04 | 71쪽, `d5c3b6da37e0651c2467d886fae68435d9f59b285e07ac6ae868c43f969fe114` | p.17·pp.60–61 원본 전체 화면을 렌더해 시각 확인. 기존 등록 해시와 동일. 다른 Z13 구간의 순차 해설 완료 상태는 바꾸지 않음 |
| [CME7 PDF](https://cme295.stanford.edu/slides/fall26-cme295-lecture7.pdf), 강의 2026-11-13 | 170쪽, `bd6f7cabe91c351c4c4134b22426b3335c1ccd3cd247b8532e1524e6cf75f09e` | 전체 페이지 텍스트에서 HLE/HLE-Diamond를 검색하여 pp.86·87·93·100·106·125에서 확인. 별도 HLE 연속 해설 구간은 없으며 지수 구성·변경 예시다. pp.86·125 시각 확인, 본문에는 p.125만 보충 |

[HLE 공식 프로젝트](https://lastexam.ai/)의 출시 이력과 [HLE 데이터 카드](https://huggingface.co/datasets/cais/hle)의 공개 설명도 확인했다. 공개 HLE는 2025-04-03에 확정된 2,500문항이며, 논문은 별도의 비공개 세트를 설명한다. 이 비공개 세트의 크기를 Fig.4의 다른 숫자에서 빼서 추정하지 않는다. 약 14% 이미지 포함·24% 객관식이라는 반올림 비율을 정확한 데이터 행 수로 변환하지 않는다. PDF p.23의 상세 선정 규칙은 단답형에서 선정 모델 모두의 실패, 객관식에서 한 모델의 정답을 허용하는 기준을 설명한다. 선정 뒤 재실행에서도 정확도가 반드시 0이 되는 규칙은 아니다.

#### 본문에 배치할 여섯 원본 그림

| 순서 | 정확한 원본 위치 | 그림을 읽을 때 설명할 것 | 상태·범위 |
|---|---|---|---|
| 1 | Z13 p.17, *Humanity's Last Exam* | 비문 이미지와 생태학 문항이 보여 주는 전문 지식·모달리티·짧은 최종 답. 어려운 학술 지식과 자율 연구 능력을 구분 | 원본 전체 슬라이드 확인. 관련 영상은 10:57의 시험형 벤치마크 챕터 |
| 2 | P-HLE v12 **Fig.3, PDF p.7** | 수학 41%, 생물·의학 11%, 물리 9%, CS·AI 10%, 인문·사회 9%, 화학 7%, 공학 4%, 기타 9%. 분야 분포가 전체 점수의 가중치에 미치는 영향 | 원본 도표 확인. 표시 비율 합계 100%; 반올림된 비율에서 정확한 분야별 문항 수를 추정하지 않음 |
| 3 | P-HLE v12 **Fig.4, PDF p.8** | 70,000 attempts → 13,000 submissions → 6,000 candidates → 2,500 public questions 및 수 미상의 private set. 단계마다 달라지는 단위를 읽고 모델 난도 필터와 사람 검토를 분리 | 원본 도표 확인. 70,000개의 서로 다른 문항이나 전체 후보의 단순 생존율로 설명하지 않음 |
| 4 | Z13 p.60, *Durable* | 비공개 시험, 갱신 과업, 견고한 채점기라는 세 방법이 각각 줄이는 오류와 남기는 한계 | 원본 전체 슬라이드 확인. 관련 영상은 1:10:42의 좋은 벤치마크 조건 챕터 |
| 5 | Z13 p.61, *Benchmarks Lifecycle* | 제안·적응·포화·교체의 흐름. 새 시험명이나 낮은 점수만으로 측정 타당성이 보장되지 않는 이유 | 원본 전체 슬라이드 확인. p.60 다음에 배치; 정확한 영상 전환 시각은 미매핑 |
| 6 | CME7 p.125, *Fast evolution of the index* | 강의에 표시된 2026년 9월 index의 HLE 10%와 11월 index의 HLE-Diamond 10% 변경. 같은 종합 지수 이름에서도 구성 시험 판본이 달라짐 | 원본 전체 슬라이드 확인. 하단 출처의 방법론 열람일은 **2026-11-09**. 현재 모든 index 버전의 실시간 구성으로 일반화하지 않음 |

여섯 그림은 이 회차의 선택 범위다. Z13 pp.13–17·51–62나 CME7의 벤치마크 전 구간을 모두 순차 해설했다고 표시하지 않으며, §4의 **399쪽 주 담당 배정표는 그대로 유지**한다. 논문 그림은 원본 도표 영역을 발췌한 상태와 출처·판본·쪽·그림 번호를 캡션·manifest에 표시한다. 강의 슬라이드는 원본 하단 크레딧까지 보존한다.

#### HLE-Diamond와 공개 범위

[CAIS·Scale 공식 발표](https://lastexam.ai/blog/hle-diamond)의 공개일은 **2026-09-22**다. [Scale 설명](https://labs.scale.com/leaderboard/hle-diamond)의 Introduction, What changed, Metrics, Evaluation methodology와 [Hugging Face 공개 카드](https://huggingface.co/datasets/cais/hle-diamond)를 직접 대조했다. Diamond는 HLE의 기존 question pool와 held-out reserve에서 온 **1,000문항**, **reasoning 500 + knowledge 500**의 고정 세트다. 공개 카드의 `partition` 열 설명과 다른 열이 HLE 형식을 따른다는 설명을 확인했다. 카드 revision은 `04eeb7efa7e3e4f83a00cbd5ce436a38fd5dda23`, metadata의 마지막 수정 시각은 `2026-09-24T21:30:53Z`다. 공개 메타데이터 확인이며 게이트 뒤 문항 데이터를 내려받아 ID를 대조한 것은 아니다.

따라서 `1000/2500=40%`는 두 공개 규모의 비율일 뿐, 공개 HLE의 40%가 그대로 남았다는 교집합·유지율 증거가 아니다. 공개 설명은 약 1년의 HLE-Rolling 정제를 모아 안정된 ID의 고정판으로 만들었다고 밝힌다. **제거 사유별 문항 수, 전체 ID 대응, Diamond 선정 모델과 임계치**는 이번 공개 문서에서 확인되지 않았다. GPQA Diamond나 별도의 HLE 검수 데이터와 혼동하지 않는다.

공식 발표는 도구 없는 평가와 web+code 평가를 따로 표시한다. 동적 점수표의 2026-12-02 열람값을 2026-09-22 발표 당시 값으로 소급하지 않는다. [고정 도구 평가 안내](https://github.com/centerforaisafety/hle/blob/22ed3074b1e7b134bcbc09028d0ba320839b0655/docs/evaluation-with-tools.md) 전체 52줄을 확인했다. Python 3.11.16·고정 의존성, 코드 샌드박스의 직접 인터넷·추가 패키지 설치 제한, 검색·웹 읽기 도구, blocklist 검사·차단 로그·캐시 처리를 기술한다. 코드 실행과 외부 정보 획득 조건, 제공자별 하네스 차이를 함께 적으며 도구 사용 효과 하나의 통제된 인과 실험으로 부르지 않는다. 실제 모델 API 평가는 실행하지 않았다.

HLE와 Diamond 데이터 카드는 MIT를 표시하지만 접근 조건 동의가 필요한 게이트와 공개 재업로드·재배포를 자제해 달라는 요청이 있다. 문항 전체를 블로그나 GitHub에 올리지 않는다. P-HLE **arXiv v12는 CC BY 4.0**을 abs 페이지에서 확인했다. 반면 [Nature판](https://www.nature.com/articles/s41586-025-09962-4)은 **CC BY-NC-ND 4.0**이며, 분포 그림은 Nature Fig.2와 arXiv Fig.3으로 번호가 다르다. 두 판본의 Fig.5도 서로 다른 도표다. 이번 원본 도표 출처는 arXiv v12로 통일한다. Stanford PDF 자체의 별도 재사용 라이선스가 확인된 것으로 확대하지 않는다.

2026-12-02에 확보한 CAIS Diamond 발표 HTML의 SHA-256은 `88b7581a92114d79e5381763f1193a648969709839c2b21ae13d381bee88e2b4`, Scale 설명 HTML은 `6714112fca3617952b3520a9257b19f8cba342bda5bb34a8f986618e4c729e5d`다. 본문은 CAIS 도구 없는 표의 GPT-6.2 Astra 표시값78.8%·54.4%·66.6%를 산술 대조했다. 웹 페이지를 확인한 날짜의 스냅샷이며, 원래 발표일의 순위·고정 모델 실행 결과로 소급하지 않는다. 전체 HTML은 임시 원본 정리 대상이다.

#### 영상·자막과 실제 확인 한계

[Z13 공식 영상](https://www.youtube.com/watch?v=_iVIugwpiUI)은 Stanford Online, 녹화일 **2026-11-04**, 공개 시각 **2026-11-27T01:00:09+09:00**, 길이 **1:21:11**이다. player metadata와 설명의 [10:57 시험형 벤치마크 챕터](https://www.youtube.com/watch?v=_iVIugwpiUI&t=657s), [1:10:42 좋은 벤치마크 조건 챕터](https://www.youtube.com/watch?v=_iVIugwpiUI&t=4242s)를 확인했다. 이 시각은 **공식 챕터 시작점**이며 해당 슬라이드가 정확히 등장하는 프레임 시각이나 전체 발화 대조의 증거가 아니다.

영어 수동·ASR 자막 트랙의 존재는 확인했지만 각각의 timedtext 다운로드가 **0바이트**를 반환했다. **전체 스크립트 미확보, 슬라이드별 정밀 전환 시각 미매핑**으로 남긴다. 챕터 메타데이터를 강의 전문으로 대체하거나 자막을 읽었다고 표시하지 않는다. 기존 Z13 p.62 영상 종료 기록도 이번에 전편 재확인한 결과는 아니다. CME7 p.125는 PDF 해설로 사용하며 임의 영상 시각을 추가하지 않는다.

#### 고정 평가 코드의 재현 메모

공식 코드 커밋은 **`22ed3074b1e7b134bcbc09028d0ba320839b0655` (2026-09-23)**다. 아래 파일은 전체 내용을 읽었으며 원본 코드를 수정하거나 실제 모델 API를 호출하지 않았다.

| 고정 파일 | SHA-256 | 확인한 동작 |
|---|---|---|
| `hle_eval/run_model_predictions.py` | `d2062d8afcfb8968f350bbae953e897d4303a6f72a4ae7d97b7db0137a333b17` | Explanation·Answer·Confidence 형식. API 실패를 결과에서 제외하고 재시도 가능하게 저장. `--temperature` 옵션은 있으나 API 호출 인자는 주석 상태. `--max_samples`는 예측 단계만 제한 |
| `hle_eval/run_judge_results.py` | `a796e74d6e58beab3bd88f46182f599443a102308b2d1c7e0b4b22f578468446` | 기본 judge `o3-mini-2025-01-31`, structured parsing, 답 동치·작은 수치 오차 판정. confidence가 없으면 100을 추출하도록 지시. 정확도 분모와 RMS 표본 집합이 다름 |
| `docs/evaluation-with-tools.md` | `3852a7f7008ceb27e9aec97f223436acbecdc9a4bc22cd63de54e5f0d49d9cab` | 52줄의 도구 실행·검색·차단·재현 설정. 문서를 읽었으며 하네스 실험을 실행한 것은 아님 |

**정확도의 분모:** `total_questions`는 선택한 데이터셋의 전체 행 수다. 예측·judge 실패는 정답 분자에 들어가지 않고 전체 분모에 남는다. 보정은 `judge_response`가 있는 표본의 confidence·correct 배열을 사용하므로 실패 표본이 빠진다. `--max_samples`로 예측만 소량 생성한 출력을 전체 데이터셋 judge에 넣은 수치를 정식 전체 평가 성적으로 설명하지 않는다. README의 예시 `n=2700`도 현재 확정 2,500문항의 근거가 아니다.

**RMS의 정의와 구현을 구분:** 해당 `calib_err` 함수는 confidence 순서로 정렬하고 목표 크기 100의 bin을 만들지만, `range(len(bins) - 1)` 반복문이 마지막 bin을 제외한다. 함수만 AST로 추출하여 **가상 200점**을 넣어 확인했다. 첫 100점은 confidence=0·correct=0, 다음 100점은 confidence=1·correct=0일 때, 이 고정 함수 결과는 **0.0**, 두 bin을 모두 포함한 RMS 정의의 결과는 **√0.5 = 0.7071067811865476**이다. 이는 단위 없는 비율이며 백분율 표시에서는 약 70.71%에 해당한다. 원본 코드의 `100 * round(raw_error, 2)` 표시 순서도 보존한다. **특정 코드의 경계 사례 관찰이며 논문 모델 실험 전체의 재현이나 전체 결과 무효화가 아니다.** 09편의 자체 검사 스크립트에서는 가상 예제·수학적 정의·원본 함수 관찰을 구분한다.

PDF p.23의 **15.4% expert disagreement**는 저자의 감사 절차에서 추정한 전문가 불일치율이다. 이를 확정된 정답 오류율이나 `100−15.4`의 정확도 상한으로 바꾸지 않는다. 초기 모델 점수·선정 모델·평가 모델·최신 리더보드의 시점을 분리하며, 09편에서 공개하지 않은 실제 데이터를 분석하거나 실험을 재실행했다고 주장하지 않는다.

## 8. 초기 설계 당시의 저장소 구조와 편집 절차

| 역할 | 정확한 저장소 경로 | 변경 원칙 |
|---|---|---|
| 단일 설계·재개 문서 | `docs/ai-benchmark/README.md` | 원본 등록, 전체 구간 배정, 다음 작업과 상태를 이 파일에서 갱신 |
| 한국어 본문 | `spaceship-ui/site/content/posts/ai-benchmark-NN-<slug>.mdx` | 기존 frontmatter·분류·series.order 유지. 번호를 파일명만 보고 추정하지 않음 |
| 영어 본문 | `spaceship-ui/site/content/english/en-ai-benchmark-NN-<slug>.mdx` | 동일 slug·순서, translationKey·translatedPosts. 내용·링크·그림의 동등성 |
| 정식 40편 목차 | `spaceship-ui/src/data/ai-benchmark-series.json` | 계획명과 순서. 미공개 글에 가짜 URL이나 빈 본문을 추가하지 않음 |
| 정식 분류 등록 | `scripts/normalize_tags_current.py` | 새 한국어 게시물 파일을 category·subcategory·type·tags와 함께 등록. 빌드 전 taxonomy:check·post:check로 누락 검사 |
| 언어별 번역 등록 | `spaceship-ui/site/english-edition.json` | 해당 pair의 sourceSha256·englishSha256을 최종 파일 바이트로 갱신 |
| 연재 지도 | `spaceship-ui/src/components/AiBenchmarkSeriesMap.astro` | 원본 페이지 컴포넌트 감지와 첫 슬라이드 앵커 유지 |
| 이전/다음 탐색 | `spaceship-ui/src/components/SeriesNavigation.astro` | 실제 글 컬렉션과 series.order 기준. 예정 회차의 링크 생성 금지 |
| 기존 Stanford 선택 화면 | `spaceship-ui/src/components/post/StanfordSlide.astro` · `spaceship-ui/src/data/ai-benchmark-lecture-stills.json` | 고정 8개 키, 단일 앵커, 인접 페이지의 썸네일이 있음. 여러 페이지에 기계적으로 반복하지 않음 |
| 이번 05 원본 페이지 | `spaceship-ui/src/components/post/BenchmarkLecturePage.astro` | 실제 PDF 페이지 이미지, 고유 ID, 원본 링크, 한영 설명 |
| 이번 05 이미지 출처 | `spaceship-ui/src/data/ai-benchmark-05-slides.json` | 17쪽의 원본 PDF·페이지·렌더 조건·출력 해시·대체 텍스트·영상 앵커 출처 |
| 이번 05 이미지 자산 | `spaceship-ui/site/assets/assets/posts/ai-benchmark-05-contamination-and-reward-hacking/slides/` | `p015-960.webp`·`p015-1440.webp`·`p015-2160.webp` 형식. 각 페이지에 세 해상도 |
| 이번 05 재렌더 | `docs/ai-benchmark/render-chapter-05-slides.py` | 원본 PDF 해시를 대조하고 지정 17쪽만 생성. 원본 PDF 자체는 커밋하지 않음 |
| 이번 05 검산 | `docs/ai-benchmark/check-chapter-05.py` | 수치·수식·페이지 순서·provenance 검사. 실행 결과는 §10에 기록 |
| 이번 05 화면 검사 | `spaceship-ui/scripts/browser-ai-benchmark-05-audit.mjs` | 기존 `browser-series-table-audit.mjs`에서 실행. KO/EN × 390/1440px의 17개 이미지 로딩·원본/확대 링크·수식·연재 연결·가로 넘침과 대표 화면을 기록 |
| 09 한국어 본문 | `spaceship-ui/site/content/posts/ai-benchmark-09-hle-and-hle-diamond.mdx` | 공개한 회차. series.order=9, 08의 결론에서 출발. 완료 증거는 §10.2 |
| 09 영어 본문 | `spaceship-ui/site/content/english/en-ai-benchmark-09-hle-and-hle-diamond.mdx` | 한국어와 같은 여섯 원본·수식·분모·한계. 같은 slug·order·translationKey로 연결 |
| 09 원본 그림 | `spaceship-ui/src/components/post/BenchmarkHleFigure.astro` | 강의 전체 페이지와 논문 도표 발췌를 구분. 원본·확대 링크·한영 대체 텍스트·고유 앵커 |
| 09 출처 manifest | `spaceship-ui/src/data/ai-benchmark-09-sources.json` | 여섯 원본의 URL·판본·PDF쪽·그림 번호·크롭 상태·출력 해시·영상 챕터 확인 범위 |
| 09 이미지 자산 | `spaceship-ui/site/assets/assets/posts/ai-benchmark-09-hle-and-hle-diamond/` | 실제 생성한 자산만 등록. 원본 PDF·게이트 뒤 문항 데이터·전체 자막은 커밋하지 않음 |
| 09 재렌더 | `docs/ai-benchmark/render-chapter-09-sources.py` | 원본 PDF의 해시 대조 후 지정 여섯 그림만 재생성. 크롭·해상도·해시를 추적 |
| 09 검산 | `docs/ai-benchmark/check-chapter-09.py` | 집계·1/N·조건부 선정 편향·RMS 정의와 원본 구현 관찰·한영 출처 무결성. 실제 실행 결과를 §10.2에 기록 |
| 09 화면 검사 | `spaceship-ui/scripts/browser-ai-benchmark-09-audit.mjs` | 기존 브라우저 검사에서 한영·모바일/데스크톱의 여섯 그림·수식·08 연결·10 예정 상태 확인. 실제 실행과 화면 검수 증거는 §10.2 |
| 수식 | `spaceship-ui/src/components/post/Math.astro` | 기존 Math 컴포넌트와 TeX 문자열 규칙 사용 |
| 일반 원본 그림 | `spaceship-ui/src/components/post/ResearchFigure.astro` | src/alt/caption/source/credit, 전체 크기 링크, 좁은 화면 읽기 |
| 기존 08 근거 | `docs/ai-benchmark/08-sources-and-checks.md` · `docs/ai-benchmark/check-chapter-08.py` | 12개 검산과 고정 코드·논문 판본 보존 |

05편의 정확한 본문 경로는 `spaceship-ui/site/content/posts/ai-benchmark-05-contamination-and-reward-hacking.mdx`와 `spaceship-ui/site/content/english/en-ai-benchmark-05-contamination-and-reward-hacking.mdx`다. 09편의 공개 slug는 **`ai-benchmark-09-hle-and-hle-diamond`**다. 위 경로에 구현되어 있으며 원고·검사·공개 상태는 §10.2의 실행 증거로 확인한다. 다음 10편의 경로는 원전 확인과 집필 질문 확정 뒤 정한다.

### 8.1 실행 순서와 필요한 검사

저장소 루트에서 시작한다. 사용자 변경이나 다른 작업 브랜치가 있으면 보존하고 별도 브랜치 또는 워크트리에서 작업한다. 아래 명령은 기존 변경을 지우는 명령을 포함하지 않는다.

```sh
git status --short --branch
git fetch origin main
git log -5 --oneline origin/main
python3 docs/ai-benchmark/check-chapter-05.py
python3 docs/ai-benchmark/check-chapter-08.py
python3 docs/ai-benchmark/check-chapter-09.py
cd spaceship-ui
npx pnpm@10.19.0 install --frozen-lockfile
npx pnpm@10.19.0 lint
npx pnpm@10.19.0 check
npx pnpm@10.19.0 seo:check
npx pnpm@10.19.0 taxonomy:check
npx pnpm@10.19.0 post:check
npx pnpm@10.19.0 build
npx pnpm@10.19.0 content:check
npx pnpm@10.19.0 exec node scripts/browser-series-table-audit.mjs
```

Node 22와 pnpm 10.19.0이 기존 CI 기준이다. 환경 기본 pnpm의 major 버전이 다르면 명시한 버전으로 실행하고, lockfile을 편의상 다시 만들지 않는다. `content:check`는 빌드 결과를 읽으므로 빌드 뒤에 실행한다. `english-series-audit.py`는 KO/EN 외부 URL의 **개수**, 이미지 목록, 영문 해시를 대조한다. 이 검사에는 `git diff HEAD -- spaceship-ui/site/content/posts`가 깨끗해야 하는 조건이 있으므로 **원고 변경을 커밋한 뒤 최종 검사**한다. 작업 트리 수정 때문에 실패했다고 조건을 약화하지 않는다.

한영 본문 완성 후 두 파일 전체 바이트의 SHA-256을 계산해 영어 manifest의 해당 pair에 기록한다. `sourceCommit`은 실제 존재하는 확인 커밋을 사용하며, 커밋을 만들기 전에 미래 SHA를 추측하지 않는다. 새 회차의 `translationMethod`와 `reviewState`는 실제 번역·검토 범위에 맞춘다. 04↔05↔06과 08↔09의 기존 한영 연결을 보존한다. 다음 10 작업에서는 09↔10의 연결과 **11 예정 상태**를 확인한다. 검산 명령을 문서에 적은 것만으로 통과했다고 기록하지 않는다. 09편에서 괄호·퍼센트로 끝나는 굵은 문장 바로 뒤에 한국어 조사가 붙어 `**`가 남는 문제를 실제 발견했다. 필요한 곳에 `<strong>`을 사용하고 MDX 렌더 및 `rendered-markdown-audit.mjs` 결과를 확인한다.

원본 17쪽 보강처럼 독서 화면이 달라지는 작업은 모바일·데스크톱에서 첫 슬라이드, 숫자가 많은 24·41쪽, 대표 수식, 이미지 확대, 원본 링크, 이전/다음 탐색을 검수한다. 실제 이미지 치수·대체 텍스트·고유 앵커·가로 넘침·수식 잘림을 확인한다. 단순 문서 변경에 구현을 복사한 무의미한 테스트를 늘리지 않는다.

화면 검사에는 Chrome/Chromium 실행 파일이 필요하다. 로컬 실행이 불가능하면 성공으로 기록하지 않고 GitHub `Blog CI`의 `Series navigation and table layout browser regression` 결과와 `news-citation-browser-<run id>-attempt-<attempt>` 아티팩트 안의 `reader-layout/ai-benchmark-05/`와 `reader-layout/ai-benchmark-09/` 결과·스크린샷을 확인한다. `JJO_SMOKE_BASE_URL`을 설정하면 같은 검사를 실제 공개 사이트에도 적용할 수 있다.

### 8.2 PR·배포 완료 기준

2026-12-02 PR #257 이후 `Blog CI`는 동일 실행의 검증된 빌드 아티팩트를 공유하며 **20개 job**으로 lint·타입·빌드·내용·전체 브라우저/영어판/기사 검사를 수행한다. 최종 `quality`는 모든 의존 job 성공과 샤드별 누락·중복·SHA 일치를 검사한다. 05/09 화면 검사는 `browser-regressions`의 `Series navigation and table layout browser regression`에 포함된다. 상세 구조는 `docs/ci-performance.md`, 실행 목록은 `spaceship-ui/scripts/ci-reading-plan.json`을 읽는다. 문서만 바꾸면 이 workflow가 실행되지 않을 수 있다.

`Deploy Blog to Pages`는 main의 사이트 관련 변경에서 독립 production build → deploy → live-probe 이후 `live-browser` 5개와 `live-reading` 4개를 병렬 실행하고, `live-smoke`가 전체 성공·누락 없는 범위를 집계한다. **총 13개 job과 `pages/live-smoke` 상태**를 확인한다. Pages의 deploy는 다른 workflow의 `quality`를 기다리지 않으므로 **PR의 20개 검사 통과를 확인한 뒤 병합**한다. 각 단계의 최종 SHA와 결과를 기록하고, 09의 공개 HTML·18개 이미지 해시처럼 해당 회차의 실제 게시 결과도 별도 확인한다. 무관한 루트 문서만 바꾸는 커밋은 Pages 재배포를 일으키지 않는다.

PR 본문은 수정이 필요한 독서 문제, 무엇이 달라졌는지, 검증 결과, 남은 원본 범위를 설명한다. 사용자가 이미 허용한 푸시·병합·배포 범위에서는 검증 후 계속 진행한다. 승인되지 않은 범위를 추측하여 다른 PR이나 글까지 변경하지 않는다. 머지 뒤 공개 URL에서 본문의 새 구간·원본 이미지·한국어/영어·연결을 실제로 확인하고 이 파일에 결과를 남긴다.

## 9. 회차 하나를 작성하는 작업 계약

1. **현재 상태 확인:** main의 이 파일, 직전 글, 다음 회차 계획, 실제 series 목록을 읽는다. `공개`와 `슬라이드 순차 완료`를 다르게 해석한다.
2. **한 가지 질문 확정:** 이번 편의 핵심 질문, 선행 결과, 원본 첫쪽/끝쪽, 넘길 구간과 이유를 적는다. 새 회차가 원래 40편 주제와 달라지면 근거를 반영해 계획을 갱신한다.
3. **원본 확보·판본 고정:** 공식 사이트에서 PDF·논문·코드·영상으로 연결한다. 제목·저자·날짜·URL·페이지 수·SHA·코드 커밋을 기록한다. URL이 같아도 해시가 달라지면 옛 페이지 매핑을 자동 재사용하지 않는다.
4. **전 범위 읽기:** 지정 범위의 모든 슬라이드를 원본 순서로 렌더링해 읽는다. 표지·전환·반복 단계도 누락 표에 남긴다. 강의가 인용한 그림·표·수식은 원논문의 정확한 위치까지 읽는다. 자막은 접근 가능한 범위를 영상과 대조한다.
5. **그림 뒤 설명:** 제목 번역으로 끝내지 않는다. 독자가 볼 위치·축·단위·색·화살표·분모를 설명하고, 이전 페이지의 질문이 어떻게 해결되는지 쓴다. 인용 범위를 확인하고 원본 크레딧을 보존한다.
6. **수식 풀이·검산:** 정의 → 변수·단위 → 가정 → 중간 단계 → 숫자 예제 → 경계값/반례 순으로 쓴다. 원본 실험, 자작 예제, 실행한 검산을 구분한다. 읽은 수치와 계산 결과의 차이가 반올림·다른 집계·원본 오기 중 무엇인지 근거를 찾는다.
7. **연재 연결·한영 동등성:** 직전 편의 구체적 결론에서 시작해 다음 편의 질문으로 끝낸다. 영어판에도 모든 원본 페이지·그림·수식·링크·한계를 포함한다. 번역 미완료를 완료로 등록하지 않는다.
8. **검증·공개:** 필요한 검산·렌더·빌드·CI를 수행하고 실행한 항목만 기록한다. 기존에 허용된 범위까지 PR·병합·배포·공개 URL 확인을 진행한다.
9. **다음 AI에게 넘기기:** §10을 현재 상태로 고치고 남은 페이지, 다음 회차, 재현 명령, 미확보 자막과 원본 변경을 적는다. 원문 파일을 삭제하기 전에 해시·출처·직접 작성한 설명이 저장되어 있는지 확인한다.

### 복사해서 사용할 재개 프롬프트

```text
$write-research-blog로 AI Benchmark 다음 신규 10편을 진행하라. JJo-0/JJo-0.github.io의 최신 main·관련 열린 PR·실제 series 목록을 먼저 확인하고 docs/ai-benchmark/README.md를 단일 설계 기준으로 읽어라.
§10.2에서 09편의 최종 검사·병합·배포 SHA와 KO/EN 실제 공개 확인 증거를 읽어라. 증거가 없으면 09편의 남은 작업부터 이어받는다. 공개 글과 전체 슬라이드 순차 해설 완료를 구분하고 05편의 역사적 완료 증거·399쪽 배정·152개 URL을 보존하라.
09편 ai-benchmark-09-hle-and-hle-diamond의 실제 결론을 읽고, 난도·선정 편향·문항 품질·평가 조건에서 “처음 보는 규칙을 몇 개의 입출력 예시로 알아내는 능력”으로 연결하라. 이번 주제는 §5의 “10 · ARC-AGI 1·2와 새로운 규칙 학습” 한 편이다.
ARC Prize/ARC-AGI 제작진의 버전별 공식 논문·데이터·평가 명세를 먼저 확보하라. 실제 제목·날짜·URL·판본/커밋·PDF 페이지/그림·해시·이용 조건과 읽은 범위를 기록한다. ARC-AGI 1과 2의 문항 수·분할·성공 판정·허용 제출/시도·실행 조건은 원전 확인 후 적고, 미확인 내용을 강의의 사실로 옮기지 마라.
Z13 lecture13.pdf pp.51–62를 원본 순서로 확인하여 좋은 벤치마크의 조건·수명·체크리스트와 연결하라. §4.3의 주 담당 01편 배정을 유지하고, 10편에 쓴 페이지와 넘긴 페이지·이유를 따로 기록한다. PDF 번호와 영상 강의 번호를 구분하며 미확보 자막·미매핑 시각은 확인 완료로 쓰지 마라.
§5의 실습대로 자작 입출력 격자와 두 규칙 가설을 만들라. 두 가설이 모든 훈련 예시를 설명하는지 먼저 검산하고, 후보 선택 전에 숨겨 둔 검증 격자에서 예측이 갈라지는 반례를 제시한다. 공식 문항·실험과 자작 예제·직접 실행한 계산을 구분하라.
성공 판정의 단위와 분모를 고정하고 문제별 성공률·attempt별 성공률·여러 후보 중 선택을 구분하라. 시도 수, 후보 생성/선택 규칙, 실패·시간초과·누락 처리, 모델·하네스·도구·추론 예산과 비용/시간의 집계 단위를 남긴다. 수식은 정의→변수·단위→가정→중간 계산→수치 예→경계값 순으로 풀고, 독립성이나 pass@k 같은 집계는 적용 근거를 확인하라. 실제 모델 재평가 여부를 명시하라.
10편의 slug와 공개 URL을 추측하거나 빈 게시물을 만들지 마라. 공식 원전과 집필 질문을 확정한 뒤 새 경로를 정하고 README·series·번역 연결에 일관되게 반영한다. 09→10 연결을 만들고, 11편은 “과학 추론에서는 숫자 외에 무엇을 검증해야 할까?”라는 예정 질문으로 남긴다.
새 한국어 게시물은 scripts/normalize_tags_current.py의 정식 분류 목록에도 등록하고, 무거운 빌드 전에 pnpm taxonomy:check와 pnpm post:check를 통과시켜라. 괄호·퍼센트로 끝나는 굵은 문장에 한국어 조사가 바로 붙으면 Markdown 강조 표식이 남을 수 있으므로 실제 MDX 렌더를 확인하고 필요한 곳에 <strong>을 사용하라. 본문 변경 뒤 영어 manifest의 sourceSha256과 실제 sourceCommit도 갱신하라.
한국어와 영어에 같은 원본 범위·그림 순서·수식·숫자·표·링크·가정·한계를 담아라. 원본 이미지 바로 뒤에 축·색·화살표·단위·분모와 앞뒤 연결을 설명하고, 검산·한영 대응·빌드·CI·모바일/데스크톱 화면 검수를 실제 실행한 범위대로 기록하라.
이미 허용된 GitHub 작업 범위와 §8의 절차에 따라 PR·병합·Pages 배포를 진행하고, 최종 배포 SHA 및 KO/EN 공개 URL에서 본문·이미지·수식·이전/다음 연결을 확인한 뒤 공개 상태를 갱신하라. 임시 PDF·전체 자막·원본 다운로드는 URL·판본·해시·위치·재현 절차·자체 해설을 보존한 뒤 정리하고, §10에 마지막 확인 범위·실행 결과·남은 문제·다음 시작점을 남겨라.
```

## 10. 회차별 이전 작업과 검증 기록

### 10.1 05편 보강의 완료 기록

**05편 최종 공개 확인:** 2026-12-02T15:57:51+09:00. 아래 표는 완료한 05편 작업의 역사적 증거이며 09편의 검사·배포 결과가 아니다. 완료한 원본 해설 범위는 Z12의 17쪽이며, 다른 배정 구간은 계획으로 남는다.

| 항목 | 상태·증거 |
|---|---|
| 기준 main | `cd6daf90afdb3c98f33ca58eb787b053194cdf7e`, 2026-11-30 PR248 병합 후 상태 |
| 이번 작업 브랜치 | `blog/benchmark-handoff-slide-sequence` |
| 단일 설계 문서 | 작성·독립 검토 완료. 정식 40편 제목 일치, 핵심 399쪽 배정의 누락·중복 0, 기존 152개 URL 보존, 11개 PDF 해시 대조 완료 |
| 05 원본 확인 | Z12 pp.15–24·35–41의 17개 이미지 확인. 원논문 대조 범위는 §7.1 |
| 05 영상/스크립트 | 공식 챕터 앵커 확인. 개별 전환 시각 미매핑. 전체 자막 미확보(응답 빈 파일) |
| 05 KO/EN 원고 | 작성·원논문 대조·독립 검토 완료. 원고 커밋 `42f5890b3b4007556f2197a3e2523ddf249e658f`. 17페이지 순서, 수식, 외부 URL 18종·27회, 04/06 연결의 한영 일치 확인 |
| 05 이미지/검산 | `python3 docs/ai-benchmark/check-chapter-05.py`: 26개 검사 통과(수치·예제 19개와 원본/본문 검증 7개). 17페이지 × 3크기 = 51개 이미지의 SHA-256 대조. 모델 실험 재실행은 아님 |
| 로컬 검사 | 통합 전 검사: 타입 오류·경고 0, lint 오류 0(기존 무관한 경고 3개), SEO 338개 및 영어 연재 검사 통과. main `4ade415`를 포함한 통합본: 1,573개 페이지 빌드, 이미지 최적화, 렌더 감사, 빌드 뒤 내용 검사 통과. 로컬 Chrome이 없어 브라우저 화면 검수는 로컬에서 실행하지 않았으며, 아래 GitHub 환경의 증거로 확인 |
| PR 검사·병합 | [PR #252](https://github.com/JJo-0/JJo-0.github.io/pull/252) 병합 완료. 최종 검사 HEAD `5ceefa8e59de343c8d9f2bd13fec0fb1e41f9eaf`, [GitHub CI 46823940463](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46823940463) 성공. 최종 HEAD의 PR 워크플로 18개 모두 통과. 기존 September 22 스크롤 대기 시간 초과와 September 25 폰트 설치 지연은 해당 작업을 같은 코드로 각 1회 재실행한 뒤 통과. 병합 SHA [`938f8d883fb3bad08f118392690ffd027bb36b3f`](https://github.com/JJo-0/JJo-0.github.io/commit/938f8d883fb3bad08f118392690ffd027bb36b3f). 원고 sourceCommit `42f5890b3b4007556f2197a3e2523ddf249e658f` 유지 |
| GitHub 화면 검수 | GitHub CI 환경의 `reader-layout/ai-benchmark-05` 아티팩트를 확인했다. KO/EN × 390/1440px의 4개 화면에서 원본 17쪽씩 정상 로딩, KaTeX 11개·오류 0, PDF 해당 쪽·2160px 확대 링크·실제 이전/다음 탐색 통과, 가로 넘침 없음. 15·24·41쪽 스크린샷 12장을 직접 검토. [아티팩트 15578058990](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46823940463/artifacts/15578058990), 보존 기한 2026-12-16; 만료 후 §8.1의 검사로 재생성 가능. 로컬 브라우저 검수 결과로 표시하지 않음 |
| 배포·공개 URL | [Pages 배포](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46827406088)의 build·deploy 성공. 배포 SHA [`938f8d883fb3bad08f118392690ffd027bb36b3f`](https://github.com/JJo-0/JJo-0.github.io/commit/938f8d883fb3bad08f118392690ffd027bb36b3f). 2026-12-02T15:57:51+09:00에 [KO](https://jjo-0.github.io/posts/ai-benchmark-05-contamination-and-reward-hacking/) · [EN](https://jjo-0.github.io/en/posts/ai-benchmark-05-contamination-and-reward-hacking/)의 17개 원본 페이지·새 해설·수식·04/06 연결 반영을 실제 확인. 공개 서버의 이미지 51개를 직접 내려받아 각각의 SHA-256이 저장된 manifest와 일치함을 별도 확인 |
| 배포 후 공통 회귀 | 배포 후 `live-smoke`는 공통 브라우저·인용 링크·원본 공개·9월 19일 글 점검까지 통과했다. 9월 20일 글 점검 중 같은 `pages` 동시실행 그룹에서 [GCN/GNN 01편 PR #253](https://github.com/JJo-0/JJo-0.github.io/pull/253)의 [새 배포 run 46831755187](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46831755187)가 시작되어 2026-12-02 16:20 KST 기존 run이 취소됐다. 9월 21·22일 후속 검사는 이 run에서 미실행이며, 전체 live-smoke 성공으로 기록하지 않는다. 05편 KO/EN과 원본 이미지 51개의 별도 공개 검증은 위 행의 시각에 통과했다 |
| 다음 신규 회차 | **09 HLE/HLE-Diamond**. 08의 다음 질문 → P-HLE/P-HLED → Z13 p.17. 원전의 미확인 항목을 확인한 뒤 집필 |
| 별도 보강 대기열 | 01–04·06–08의 §4 순차 범위, 05의 Z12 pp.1–14/Z15 범위. 09 신규 집필과 별도 관리 |
| 미해결 공통 사항 | Z13 PDF63–71의 영상 대응 재확인, 원본 판본 변경, 09–40 각 벤치마크 원전 확보, 미확인 자막·라이선스 |
| 임시 원본 정리 | 2026-12-02 15:23 KST 작업용 PDF 11개(76,315,086바이트)의 해시가 이 문서에 모두 남아 있음을 대조한 뒤 PDF·자막 시도 파일·플레이어 메타데이터·콘택트시트 등 임시 파일 41개 정리 완료. 출처·판본 해시·본문에 사용한 원본 17쪽의 렌더 이미지 51개·재현 스크립트는 GitHub에 보존 |

### 10.2 09편 완료 기록

**09편 최종 공개 확인: 2026-12-02T19:03:23+09:00.** 아래 상태는 09편의 지정 원본 여섯 그림·한영 원고·검산·공개 확인에 대한 증거다. Z13 전체 또는 핵심 399쪽 전체의 해설 완료를 뜻하지 않는다.

| 항목 | 완료 상태·증거 |
|---|---|
| 작업 시작·통합 main | `0d1b61e84afe6cae90468d1628de1faad4ea355e`에서 시작. `8a60945184927f44a979daf570af11fe22af00c5`의 GNN 인계 PR #254, 검사 중 병합된 `eae0cc005130c1782515c114e9b2fd14a0101198`의 읽기 진행률·글꼴 설정·집중 모드와 `0c050ae9bf393e0d8cea726805a47c0b9e06c000`의 CI 빌드 재사용·병렬 전체 검증도 보존해 통합. 최종 PR 검사는 새 읽기 화면과 새 CI를 포함한 상태에서 수행. 이후 병합 시 `b68ead671a9963116f7622582c6d34b1faa2671f`의 배포 후 Self-improving 검사 URL 복구(워크플로 두 줄)도 보존했으며, 09 원고·이미지·화면 코드는 바뀌지 않음 |
| 작업 브랜치·PR | `feat/ai-benchmark-09-hle-20261202`, [PR #255](https://github.com/JJo-0/JJo-0.github.io/pull/255) 병합 완료. 최종 검사 HEAD `e8b4c658b6587a86b17ae4b7923d1810e358d923`, 병합 SHA [`311ede5d0fea2ead6f9e4fca6e4014d9b247c8ca`](https://github.com/JJo-0/JJo-0.github.io/commit/311ede5d0fea2ead6f9e4fca6e4014d9b247c8ca) |
| 원본 대조 | §7.2의 HLE v12 pp.4–9·23–27, Diamond 공식 발표·Scale 설명·HF 공개 카드, 공식 평가 코드 고정 커밋을 확인. 공개 데이터 전체 다운로드나 실제 모델 재평가는 하지 않음 |
| 원본 그림 | Z13 p.17·pp.60–61, HLE v12 Fig.3 p.7·Fig.4 p.8, CME7 p.125. 원본 4슬라이드 전체 프레임 및 논문 도표 2개 영역 발췌. 960/1440/2160px lossless WebP 18개, 총 1,957,842바이트. 출처·페이지·크롭 상태·출력 SHA-256은 source manifest에 보존 |
| 영상·자막 | Z13의 10:57·1:10:42 공식 챕터 앵커 확인. 수동·ASR 영어 timedtext 각 0바이트. 전체 스크립트 미확보·정밀 전환 시각 미매핑 상태를 유지 |
| 원고·연재 연결 | KO/EN 전체 원고·독립 출처/산술/독서 검토 완료. 9개 절·7개 표·47개 표 행·원본 6개·Math 17개·외부 URL 18종/22회·내부 글 링크 6개의 한영 대응. 08의10/192와3/12에서 시작하여 10의 규칙 학습 질문으로 연결. 08의 양언어 종결부와 실제 탐색도 09로 연결 |
| 영어판 추적 | 09 pair의 원본 sourceCommit은 `25c030313750ea6198801bf10429bcbf29e8867c`, 08 연결 변경은 `cef17e253404223ce8295f4cc252528ae96e3542`. 실제 존재하는 원고 커밋과 최종 파일 바이트의 sourceSha256·englishSha256을 사용. 마지막 taxonomy 등록은 원고 바이트를 바꾸지 않음 |
| 검산·원본 무결성 | `python3 docs/ai-benchmark/check-chapter-09.py` 기본 63개와 고정 공식 함수 재현 3개, 총 66개 통과. 선택 조건·분모 변경·500/500 가중 평균·1/N·Wilson 구간·RMS 정의·이미지/본문 출처를 확인 |
| 고정 코드의 직접 관찰 | `calib_err` 함수만 AST로 추출한 가상 200점 입력: 고정 원본 함수 0.0, 전체 bin RMS 정의 0.7071067811865476. 모델 API 호출·전체 모델 실험 재실행 없음. 발표된 모든 보정 점수의 재평가로 확대하지 않음 |
| 통합 전 로컬 검사 | 타입 오류·경고 0(기존 hints81), lint 오류0·기존 무관한 경고3, SEO341편, 영어 연재 감사·taxonomy341편·post contract341편 통과. 로컬 전체 빌드는 native exit139, 동시성 제한 1회 재시도는 exit137로 종료되어 통과로 기록하지 않는다. 로컬 Chromium 실행 파일이 없어 최종 통합본의 빌드·내용·화면 검수는 아래 GitHub 환경에서 수행 |
| CI에서 찾고 고친 항목 | 최초 실제 렌더에서 한국어 강조 표기11건이 문자로 남는 문제를 수정. 동일 MDX 파서11→0·컴파일 통과 후 GitHub 실제 렌더 감사 통과. 뒤이어 발견한 정식 분류 목록의09 등록 누락을 보완하고 전체341편 분류·본문 규칙 검사 통과. 검사를 약화하지 않음 |
| 최종 PR 검사 | [Blog CI 46853662771](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46853662771) 성공. 최종 HEAD의 통합 Blog CI **20개 job 모두 성공**. 이전 97d HEAD는 구 구조의 18개 workflow 모두 성공했으며, 이후 CI 변경을 통합한 e8b4 HEAD에서 새 전체 검사를 별도로 수행했다. 기존 DDPM 글 390px dark 원본 PNG의 native 팝업 검사와 종속 quality가 처음 실패했다. 같은 SHA·같은 검사로 실패한 두 job만 1회 재실행하여 12조건·28회 원본 활성화를 포함해 모두 통과했다. 최초 실패 원인은 좌표/target 진단 부족으로 미확정이며 코드·검사 기준 변경은 없다. |
| 최종 PR 전체 범위 집계 | `quality` 실제 로그: English 4 shards/1,516 cases, smoke 5 shards/12 phases와 실제 탐색74회·HEAD 대상162개, reading 4 groups/16 suites/64 source·rendered·evidence steps. 모든 receipt는 테스트한 merge ref `d91c6e18a1c13a9264e38cabc7c86b7d7bb41488`에 대응 |
| 병합 후 전체 검사 | [Blog CI 46856371628](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46856371628). 실제 병합 SHA에서 최종 20개 job 모두 성공(attempt 2). English 1,516 cases·smoke 12 phases(74회 실제 탐색, HEAD 162개)·reading 64 steps 집계 통과. 첫 실행의 기존 Home 상태 동기화 timeout과 종속 quality만 같은 코드로 1회 재실행하여 통과했다. Home 검사에 `waitMotionReady()` 대기가 없는 점을 원인 후보로 확인했으나 실패 당시 listener·좌표 증빙이 부족해 원인 확정이나 수정 완료로 기록하지 않는다. 이번 작업은 하네스와 검사 기준을 변경하지 않았다. 실제 Pages의 같은 Home 검사는 첫 시도에 성공했다. |
| 배포 완료 후 추가 검사 | 같은 배포 SHA에서 [Mobile performance 46857863429](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46857863429)와 [Self-Improving lessons reading 46857863682](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46857863682) 모두 첫 실행 성공. main에 보존한 PR #258의 배포 URL 복구를 포함한 실제 후속 검사를 확인했다. |
| GitHub 화면 검수 | `reader-layout/ai-benchmark-09`의 KO/EN ×390/1440px 4조건. 원본6개씩 정상 로딩, KaTeX17개·오류0, PDF 쪽·2160px 확대 링크·08↔09 탐색·10 예정 상태·가로 넘침 검사 통과. 최종 [브라우저 아티팩트 15589603532](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46853662771/artifacts/15589603532)에서 p.17·Fig.4·p.125 화면12장 확인. 이전97d의12장을 직접 검토한 뒤, 최종 통합본에서 바이트까지 같은6장을 대조하고 달라진6장은 다시 직접 검토했다. 4조건 결과 JSON은 이전 결과와 완전히 같으며, CI 체크아웃 `d91c6e18a1c13a9264e38cabc7c86b7d7bb41488`의 tree가 최종PR HEAD와 일치한다. 보존 기한 2026-12-16T09:48:24Z; 만료 후 §8의 명령으로 재생성 가능 |
| 배포·공개 URL | [Pages run 46856371594](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46856371594)의 build·deploy·live-probe·live-browser 5개·live-reading 4개·최종 live-smoke, 총13개 job 성공. 배포 SHA `311ede5d0fea2ead6f9e4fca6e4014d9b247c8ca`. 2026-12-02T19:03:23+09:00에 [KO](https://jjo-0.github.io/posts/ai-benchmark-09-hle-and-hle-diamond/) · [EN](https://jjo-0.github.io/en/posts/ai-benchmark-09-hle-and-hle-diamond/)의 본문·여섯 원본·수식·출처·연재 지도를 확인. 08 양언어의09 연결도 확인 |
| 공개 이미지 검증 | 공개 서버의 반응형 이미지18개를 HTTP GET하여 각 SHA-256과 바이트 수가 저장소 source manifest와 일치함을 확인. HTTP/HTML 검증과 위 브라우저 화면 검수를 구분 |
| 임시 원본 정리 | 2026-12-02T19:03:57+09:00에 작업용 파일 36개, 26,615,507바이트 정리 완료. PDF3개(총20,617,860바이트)의 판본 해시를 이 문서와 대조한 뒤 PDF·HTML·원본 코드·자막 시도·조사용 렌더를 삭제. 게시글용18이미지·출처·위치·해시·자체 해설·재현 코드는 GitHub에 보존 |
| 다음 신규 회차 | **10 · ARC-AGI 1·2와 새로운 규칙 학습**. §10.3의 원전 확보부터 시작. 10편의 확정 slug·공개 URL은 아직 없음 |
| 별도 보강 대기열 | 01–04·06–08의 §4 순차 범위, 05의 Z12 pp.1–14/Z15 범위. 신규10편과 구분 |

#### 09편 완료 체크리스트

- [x] 08편의 답 추출·동치·허용 오차·집계를 09편 도입과 연결했다.
- [x] HLE v12·Diamond 공식 설명·고정 코드·선정/판정/분모와 미확인 범위를 대조했다.
- [x] 원본 여섯 그림·한영 해설·수식·표·링크를 같은 범위로 완성했다.
- [x] 66개 원본·본문·수치 검사와 공식 함수의 합성 입력 검산을 실행했다.
- [x] 실제 CI·모바일/데스크톱·12개 화면·08 연결·10 예정 상태를 확인했다.
- [x] PR 검사·병합·Pages 배포와 공개 URL·이미지18개 해시를 확인했다.
- [x] 임시 원본을 정리하고 재현 가능한 출처·판본·해시·자체 해설을 보존했다.
- [x] §0·§1·§5·재개 프롬프트·§10을 09완료/다음10 상태로 갱신했다.

### 10.3 ARC-AGI 10편 한영 원고

2026-12-12에 회차 10을 `ai-benchmark-10-arc-agi-rule-induction`으로 작성했다. Z13 PDF 51–62쪽을 대조해 ARC 평가에 연결했고, 전치와 회전이 같은 시범을 설명하다가 새 입력에서 갈라지는 검산 예제를 만들었다. 분할·시도 한도·사람 난도 보정·비용의 확인 근거와 판본은 [10편 원본 대조와 검산](10-sources-and-checks.md)에 남겼다. 01편의 Z13 51–62쪽 순차 집필 배정은 유지한다. 다음 신규 집필은 11편이며 과학 추론의 답과 검증 근거를 함께 다룬다.

### 10.4 40편 한영 원고와 검증

10편의 첫 한영판은 [#305](https://github.com/JJo-0/JJo-0.github.io/pull/305)에 포함됐다. 이후 01–10편을 고치고 11–40편을 작성했다. 실제 사용한 15개 PDF의 쪽 번호, 원문 URL, 해시와 218개 발췌 이미지는 [그림 목록](../../spaceship-ui/src/data/benchmark-excerpts.json)에서 확인할 수 있다. 05·09편의 기존 그림과 논문 그림은 별도로 출처를 달았다.

- 저장소 루트에서 `for file in docs/ai-benchmark/check-chap*.py; do python3 "$file" || exit 1; done`으로 10개 검사 파일을 실행한다. 검산 대상에는 마지막 편의 [실습 코드](../../spaceship-ui/site/assets/benchmarks/daily_totals.py)와 네 핵심 PDF의 쪽 범위가 포함된다.
- `spaceship-ui`에서 `pnpm build`, `pnpm content:check`, `pnpm seo:check`를 실행한다. 원고 변경 여부를 검사하는 단계가 있어 커밋 후 실행한다.
- 빌드 후 `node scripts/browser-series-table-audit.mjs`로 목록과 본문 사진 확대를 확인한다. 모바일 터치, 키보드 진입·종료, 확대·화면 맞춤, 읽던 위치와 초점 복귀를 검사한다.

## 부록 A. 기존 문서·본문의 152개 URL 보존 목록

**공통 확인 상태: 기존 문서·본문에 인용됨 / 이번에 전체 재열람한 것은 아님.** 이 목록은 이번 설계 통합 직전의 기존 README, Stanford 집필표·소스 기록, 08편 검산 기록, 한국어 01–08 본문에서 추출한 서로 다른 URL 152개다. 논문·코드·공식 발표 외에 내부 글 탐색, 이미지, 라이선스와 영상의 특정 시점 링크도 포함한다. 이를 “152편의 논문 정독”이나 “모든 링크의 현재 접근 성공”으로 읽지 않는다. 실제 재검토한 원본은 §7에 범위를 따로 표시했다.

다음 작업자가 이전 근거를 잃지 않도록 앵커·버전·커밋을 포함한 주소를 그대로 남겼다. 최신 자료로 바꿀 때에는 기존 주소와 변경 이유를 유지하고, 링크가 사라지면 공식 대체 자료를 찾아 확인 상태를 갱신한다. 정확한 파일 위치는 §8과 아래의 기존 위치 표시로 찾을 수 있다.

| ID | 원본 링크 | 기존 인용 위치 |
|---|---|---|
| H001 | [artificialanalysis.ai/](https://artificialanalysis.ai/) | 06편 본문 |
| H002 | [artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5/](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5/) | 01편 본문, 06편 본문 |
| H003 | [arxiv.org/abs/1804.07461](https://arxiv.org/abs/1804.07461) | 01편 본문 |
| H004 | [arxiv.org/abs/1905.00537](https://arxiv.org/abs/1905.00537) | 01편 본문 |
| H005 | [arxiv.org/abs/2009.03300](https://arxiv.org/abs/2009.03300) | 01편 본문, 07편 본문 |
| H006 | [arxiv.org/abs/2107.03374](https://arxiv.org/abs/2107.03374) | 01편 본문, 03편 본문 |
| H007 | [arxiv.org/abs/2211.09110](https://arxiv.org/abs/2211.09110) | 01편 본문, 02편 본문, 05편 본문 |
| H008 | [arxiv.org/abs/2310.06770](https://arxiv.org/abs/2310.06770) | 01편 본문, 04편 본문 |
| H009 | [arxiv.org/abs/2311.12022](https://arxiv.org/abs/2311.12022) | 07편 본문 |
| H010 | [arxiv.org/abs/2406.01574](https://arxiv.org/abs/2406.01574) | 07편 본문 |
| H011 | [arxiv.org/abs/2406.12045](https://arxiv.org/abs/2406.12045) | stanford-cs329z-sources.md, 03편 본문 |
| H012 | [arxiv.org/abs/2406.13352](https://arxiv.org/abs/2406.13352) | stanford-cs329z-editorial-map.md |
| H013 | [arxiv.org/abs/2501.14249](https://arxiv.org/abs/2501.14249) | 08-sources-and-checks.md |
| H014 | [arxiv.org/abs/2505.23281v1](https://arxiv.org/abs/2505.23281v1) | 08-sources-and-checks.md |
| H015 | [arxiv.org/html/2406.01574v6#S0.F1](https://arxiv.org/html/2406.01574v6#S0.F1) | 07편 본문 |
| H016 | [arxiv.org/html/2505.23281v1#S1.F1](https://arxiv.org/html/2505.23281v1#S1.F1) | 08-sources-and-checks.md, 08편 본문 |
| H017 | [arxiv.org/html/2505.23281v1/figures/matharena_overview.png](https://arxiv.org/html/2505.23281v1/figures/matharena_overview.png) | 08-sources-and-checks.md |
| H018 | [arxiv.org/pdf/2103.03874v2#page=4](https://arxiv.org/pdf/2103.03874v2#page=4) | 08-sources-and-checks.md, 08편 본문 |
| H019 | [arxiv.org/pdf/2103.03874v2#page=5](https://arxiv.org/pdf/2103.03874v2#page=5) | 08편 본문 |
| H020 | [arxiv.org/pdf/2110.14168v2](https://arxiv.org/pdf/2110.14168v2) | 08-sources-and-checks.md |
| H021 | [arxiv.org/pdf/2110.14168v2#page=7](https://arxiv.org/pdf/2110.14168v2#page=7) | 08편 본문 |
| H022 | [arxiv.org/pdf/2311.12022#page=5](https://arxiv.org/pdf/2311.12022#page=5) | 07편 본문 |
| H023 | [arxiv.org/pdf/2311.12022#page=6](https://arxiv.org/pdf/2311.12022#page=6) | 07편 본문 |
| H024 | [creativecommons.org/licenses/by/4.0/](https://creativecommons.org/licenses/by/4.0/) | 08-sources-and-checks.md, 07편 본문, 08편 본문 |
| H025 | [cs329z.stanford.edu/](https://cs329z.stanford.edu/) | stanford-cs329z-editorial-map.md, stanford-cs329z-sources.md, 07편 본문 |
| H026 | [doi.org/10.1214/ss/1009213286](https://doi.org/10.1214/ss/1009213286) | 03편 본문 |
| H027 | [github.com/EleutherAI/lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness) | 04편 본문 |
| H028 | [github.com/JJo-0/JJo-0.github.io/blob/4cbdf4a89ce99a2eb71c18292730a8535e73be31/docs/ai-benchmark/08-sources-and-checks.md](https://github.com/JJo-0/JJo-0.github.io/blob/4cbdf4a89ce99a2eb71c18292730a8535e73be31/docs/ai-benchmark/08-sources-and-checks.md) | 08편 본문 |
| H029 | [github.com/JJo-0/JJo-0.github.io/blob/7778227ccccef338ec60e6f1a6d91edb2cdf4009/docs/ai-benchmark/check-chapter-08.py](https://github.com/JJo-0/JJo-0.github.io/blob/7778227ccccef338ec60e6f1a6d91edb2cdf4009/docs/ai-benchmark/check-chapter-08.py) | 08편 본문 |
| H030 | [github.com/cs329z/assignment2-evals](https://github.com/cs329z/assignment2-evals) | stanford-cs329z-editorial-map.md |
| H031 | [github.com/eth-sri/matharena/blob/d98156fa67822629b7554faabeeea5682f4ad0ca/LICENSE](https://github.com/eth-sri/matharena/blob/d98156fa67822629b7554faabeeea5682f4ad0ca/LICENSE) | 08-sources-and-checks.md |
| H032 | [github.com/eth-sri/matharena/blob/d98156fa67822629b7554faabeeea5682f4ad0ca/configs/competitions/apex/apex_2025.yaml](https://github.com/eth-sri/matharena/blob/d98156fa67822629b7554faabeeea5682f4ad0ca/configs/competitions/apex/apex_2025.yaml) | 08-sources-and-checks.md |
| H033 | [github.com/eth-sri/matharena/blob/d98156fa67822629b7554faabeeea5682f4ad0ca/src/matharena/grader.py#L200-L235](https://github.com/eth-sri/matharena/blob/d98156fa67822629b7554faabeeea5682f4ad0ca/src/matharena/grader.py#L200-L235) | 08-sources-and-checks.md |
| H034 | [github.com/hendrycks/math/blob/985bdc1696e88e8643f081a0ff4719da39f2ae2a/modeling/dataset/util.py#L16-L41](https://github.com/hendrycks/math/blob/985bdc1696e88e8643f081a0ff4719da39f2ae2a/modeling/dataset/util.py#L16-L41) | 08편 본문 |
| H035 | [github.com/hendrycks/math/blob/985bdc1696e88e8643f081a0ff4719da39f2ae2a/modeling/math_equivalence.py#L126-L152](https://github.com/hendrycks/math/blob/985bdc1696e88e8643f081a0ff4719da39f2ae2a/modeling/math_equivalence.py#L126-L152) | 08편 본문 |
| H036 | [github.com/hendrycks/math/blob/985bdc1696e88e8643f081a0ff4719da39f2ae2a/modeling/math_equivalence.py#L138-L152](https://github.com/hendrycks/math/blob/985bdc1696e88e8643f081a0ff4719da39f2ae2a/modeling/math_equivalence.py#L138-L152) | 08편 본문 |
| H037 | [github.com/hendrycks/math/blob/985bdc1696e88e8643f081a0ff4719da39f2ae2a/modeling/math_equivalence.py#L69-L152](https://github.com/hendrycks/math/blob/985bdc1696e88e8643f081a0ff4719da39f2ae2a/modeling/math_equivalence.py#L69-L152) | 08-sources-and-checks.md |
| H038 | [github.com/hendrycks/test](https://github.com/hendrycks/test) | 07편 본문 |
| H039 | [github.com/openai/grade-school-math/blob/3101c7d5072418e28b9008a6636bde82a006892c/grade_school_math/dataset.py#L24-L41](https://github.com/openai/grade-school-math/blob/3101c7d5072418e28b9008a6636bde82a006892c/grade_school_math/dataset.py#L24-L41) | 08-sources-and-checks.md, 08편 본문 |
| H040 | [handbook.fide.com/chapter/B022024](https://handbook.fide.com/chapter/B022024) | 02편 본문 |
| H041 | [huggingface.co/datasets/MathArena/aime_2026/blob/d61f486805306e6e6b5913504c07763a99e1b112/README.md](https://huggingface.co/datasets/MathArena/aime_2026/blob/d61f486805306e6e6b5913504c07763a99e1b112/README.md) | 08-sources-and-checks.md |
| H042 | [huggingface.co/datasets/MathArena/aime_2026/blob/main/README.md](https://huggingface.co/datasets/MathArena/aime_2026/blob/main/README.md) | 08편 본문 |
| H043 | [huggingface.co/datasets/MathArena/apex_2025/blob/ac8a641db12cc87be39e61ea89f2e04c80c5f2e7/README.md](https://huggingface.co/datasets/MathArena/apex_2025/blob/ac8a641db12cc87be39e61ea89f2e04c80c5f2e7/README.md) | 08-sources-and-checks.md |
| H044 | [huggingface.co/datasets/TIGER-Lab/MMLU-Pro](https://huggingface.co/datasets/TIGER-Lab/MMLU-Pro) | 07편 본문 |
| H045 | [huggingface.co/datasets/cais/mmlu/blob/main/README.md](https://huggingface.co/datasets/cais/mmlu/blob/main/README.md) | 07편 본문 |
| H046 | [huggingface.co/datasets/harborframework/terminal-bench/blob/506b75e2f5a685417e9d2642de0221f37c3c2bc5/tasks/cad-model/README.md](https://huggingface.co/datasets/harborframework/terminal-bench/blob/506b75e2f5a685417e9d2642de0221f37c3c2bc5/tasks/cad-model/README.md) | 04편 본문 |
| H047 | [huggingface.co/datasets/harborframework/terminal-bench/resolve/506b75e2f5a685417e9d2642de0221f37c3c2bc5/tasks/cad-model/environment/schematic.png](https://huggingface.co/datasets/harborframework/terminal-bench/resolve/506b75e2f5a685417e9d2642de0221f37c3c2bc5/tasks/cad-model/environment/schematic.png) | 04편 본문 |
| H048 | [huggingface.co/datasets/openai/gsm8k#data-splits](https://huggingface.co/datasets/openai/gsm8k#data-splits) | 08편 본문 |
| H049 | [huggingface.co/datasets/openai/gsm8k/blob/740312add88f781978c0658806c59bc2815b9866/README.md](https://huggingface.co/datasets/openai/gsm8k/blob/740312add88f781978c0658806c59bc2815b9866/README.md) | 08-sources-and-checks.md |
| H050 | [inspect.aisi.org.uk/](https://inspect.aisi.org.uk/) | 04편 본문 |
| H051 | [inspect.aisi.org.uk/tasks](https://inspect.aisi.org.uk/tasks) | 04편 본문 |
| H052 | [jjo-0.github.io/en/posts/ai-benchmark-01-overview/](https://jjo-0.github.io/en/posts/ai-benchmark-01-overview/) | 이전 README |
| H053 | [jjo-0.github.io/en/posts/ai-benchmark-02-metrics/](https://jjo-0.github.io/en/posts/ai-benchmark-02-metrics/) | 이전 README |
| H054 | [jjo-0.github.io/en/posts/ai-benchmark-03-reliability-and-uncertainty/](https://jjo-0.github.io/en/posts/ai-benchmark-03-reliability-and-uncertainty/) | 이전 README |
| H055 | [jjo-0.github.io/en/posts/ai-benchmark-04-evaluation-harness/](https://jjo-0.github.io/en/posts/ai-benchmark-04-evaluation-harness/) | 이전 README |
| H056 | [jjo-0.github.io/en/posts/ai-benchmark-05-contamination-and-reward-hacking/](https://jjo-0.github.io/en/posts/ai-benchmark-05-contamination-and-reward-hacking/) | 이전 README |
| H057 | [jjo-0.github.io/en/posts/ai-benchmark-06-composite-indices/](https://jjo-0.github.io/en/posts/ai-benchmark-06-composite-indices/) | 이전 README |
| H058 | [jjo-0.github.io/en/posts/ai-benchmark-07-mmlu-mmlu-pro-gpqa/](https://jjo-0.github.io/en/posts/ai-benchmark-07-mmlu-mmlu-pro-gpqa/) | 이전 README |
| H059 | [jjo-0.github.io/en/posts/ai-benchmark-08-math-answer-grading/](https://jjo-0.github.io/en/posts/ai-benchmark-08-math-answer-grading/) | 이전 README |
| H060 | [jjo-0.github.io/posts/ai-benchmark-01-overview/](https://jjo-0.github.io/posts/ai-benchmark-01-overview/) | 이전 README |
| H061 | [jjo-0.github.io/posts/ai-benchmark-01-overview/#stanford-slide](https://jjo-0.github.io/posts/ai-benchmark-01-overview/#stanford-slide) | stanford-cs329z-sources.md |
| H062 | [jjo-0.github.io/posts/ai-benchmark-02-metrics/](https://jjo-0.github.io/posts/ai-benchmark-02-metrics/) | 이전 README |
| H063 | [jjo-0.github.io/posts/ai-benchmark-02-metrics/#stanford-slide](https://jjo-0.github.io/posts/ai-benchmark-02-metrics/#stanford-slide) | stanford-cs329z-sources.md |
| H064 | [jjo-0.github.io/posts/ai-benchmark-03-reliability-and-uncertainty/](https://jjo-0.github.io/posts/ai-benchmark-03-reliability-and-uncertainty/) | 이전 README |
| H065 | [jjo-0.github.io/posts/ai-benchmark-03-reliability-and-uncertainty/#stanford-slide](https://jjo-0.github.io/posts/ai-benchmark-03-reliability-and-uncertainty/#stanford-slide) | stanford-cs329z-sources.md |
| H066 | [jjo-0.github.io/posts/ai-benchmark-04-evaluation-harness/](https://jjo-0.github.io/posts/ai-benchmark-04-evaluation-harness/) | 이전 README |
| H067 | [jjo-0.github.io/posts/ai-benchmark-04-evaluation-harness/#stanford-slide](https://jjo-0.github.io/posts/ai-benchmark-04-evaluation-harness/#stanford-slide) | stanford-cs329z-sources.md |
| H068 | [jjo-0.github.io/posts/ai-benchmark-05-contamination-and-reward-hacking/](https://jjo-0.github.io/posts/ai-benchmark-05-contamination-and-reward-hacking/) | 이전 README |
| H069 | [jjo-0.github.io/posts/ai-benchmark-05-contamination-and-reward-hacking/#stanford-slide](https://jjo-0.github.io/posts/ai-benchmark-05-contamination-and-reward-hacking/#stanford-slide) | stanford-cs329z-sources.md |
| H070 | [jjo-0.github.io/posts/ai-benchmark-06-composite-indices/](https://jjo-0.github.io/posts/ai-benchmark-06-composite-indices/) | 이전 README |
| H071 | [jjo-0.github.io/posts/ai-benchmark-06-composite-indices/#stanford-slide](https://jjo-0.github.io/posts/ai-benchmark-06-composite-indices/#stanford-slide) | stanford-cs329z-sources.md |
| H072 | [jjo-0.github.io/posts/ai-benchmark-07-mmlu-mmlu-pro-gpqa/](https://jjo-0.github.io/posts/ai-benchmark-07-mmlu-mmlu-pro-gpqa/) | 이전 README |
| H073 | [jjo-0.github.io/posts/ai-benchmark-07-mmlu-mmlu-pro-gpqa/#stanford-slide](https://jjo-0.github.io/posts/ai-benchmark-07-mmlu-mmlu-pro-gpqa/#stanford-slide) | stanford-cs329z-sources.md |
| H074 | [jjo-0.github.io/posts/ai-benchmark-08-math-answer-grading/](https://jjo-0.github.io/posts/ai-benchmark-08-math-answer-grading/) | 이전 README |
| H075 | [jjo-0.github.io/posts/ai-benchmark-08-math-answer-grading/#stanford-slide](https://jjo-0.github.io/posts/ai-benchmark-08-math-answer-grading/#stanford-slide) | stanford-cs329z-sources.md |
| H076 | [lastexam.ai/](https://lastexam.ai/) | 01편 본문 |
| H077 | [lastexam.ai/blog/hle-diamond](https://lastexam.ai/blog/hle-diamond) | 08-sources-and-checks.md |
| H078 | [maa.org/maa-invitational-competitions/](https://maa.org/maa-invitational-competitions/) | 08-sources-and-checks.md, 08편 본문 |
| H079 | [maa.org/news/2025-26-aime-thresholds-are-now-available/](https://maa.org/news/2025-26-aime-thresholds-are-now-available/) | 08-sources-and-checks.md, 08편 본문 |
| H080 | [maa.org/news/maa-announces-official-testing-centers-for-the-2027-american-invitational-mathematics-examination/](https://maa.org/news/maa-announces-official-testing-centers-for-the-2027-american-invitational-mathematics-examination/) | 08-sources-and-checks.md |
| H081 | [maa.org/wp-content/uploads/2025/08/2025-2026-Hosting-MAA-Competitions-Guide.pdf#page=6](https://maa.org/wp-content/uploads/2025/08/2025-2026-Hosting-MAA-Competitions-Guide.pdf#page=6) | 08-sources-and-checks.md, 08편 본문 |
| H082 | [matharena.ai/apex/](https://matharena.ai/apex/) | 08-sources-and-checks.md, 08편 본문 |
| H083 | [matharena.ai/apex/#figure-3](https://matharena.ai/apex/#figure-3) | 08-sources-and-checks.md, 08편 본문 |
| H084 | [matharena.ai/apex/#p1](https://matharena.ai/apex/#p1) | 08-sources-and-checks.md, 08편 본문 |
| H085 | [matharena.ai/apex/#p5](https://matharena.ai/apex/#p5) | 08-sources-and-checks.md, 08편 본문 |
| H086 | [matharena.ai/apex/#p7](https://matharena.ai/apex/#p7) | 08-sources-and-checks.md, 08편 본문 |
| H087 | [matharena.ai/apex/#results](https://matharena.ai/apex/#results) | 08편 본문 |
| H088 | [matharena.ai/no_final_answer/](https://matharena.ai/no_final_answer/) | 08-sources-and-checks.md, 08편 본문 |
| H089 | [matharena.ai/static/images/apex_results.png](https://matharena.ai/static/images/apex_results.png) | 08편 본문 |
| H090 | [metr.org/blog/2026-11-20-q4-2026-capability-update/](https://metr.org/blog/2026-11-20-q4-2026-capability-update/) | 05편 본문 |
| H091 | [openai.com/index/gdpval/](https://openai.com/index/gdpval/) | 01편 본문 |
| H092 | [openai.com/index/introducing-swe-bench-verified/](https://openai.com/index/introducing-swe-bench-verified/) | 05편 본문 |
| H093 | [openai.com/index/separating-signal-from-noise-coding-evaluations/](https://openai.com/index/separating-signal-from-noise-coding-evaluations/) | 05편 본문 |
| H094 | [openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/) | 05편 본문 |
| H095 | [openreview.net/pdf?id=d7KBjmI3GmQ](https://openreview.net/pdf?id=d7KBjmI3GmQ) | 07편 본문 |
| H096 | [os-world.github.io/](https://os-world.github.io/) | 01편 본문 |
| H097 | [scikit-learn.org/stable/modules/model_evaluation.html](https://scikit-learn.org/stable/modules/model_evaluation.html) | 02편 본문 |
| H098 | [support.google.com/youtube/answer/2797468](https://support.google.com/youtube/answer/2797468) | stanford-cs329z-sources.md |
| H099 | [thinkingmachines.ai/model-card/inkling-2-mini/](https://thinkingmachines.ai/model-card/inkling-2-mini/) | 01편 본문, 02편 본문, 04편 본문 |
| H100 | [thinkingmachines.ai/news/inkling-2-mini/](https://thinkingmachines.ai/news/inkling-2-mini/) | 01편 본문, 06편 본문 |
| H101 | [web.stanford.edu/class/cs329z/slides/](https://web.stanford.edu/class/cs329z/slides/) | stanford-cs329z-sources.md |
| H102 | [web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=32](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=32) | stanford-cs329z-sources.md |
| H103 | [web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=56](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=56) | stanford-cs329z-sources.md |
| H104 | [web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=63](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=63) | stanford-cs329z-sources.md |
| H105 | [web.stanford.edu/class/cs329z/slides/lecture04.pdf#page=58](https://web.stanford.edu/class/cs329z/slides/lecture04.pdf#page=58) | stanford-cs329z-sources.md |
| H106 | [web.stanford.edu/class/cs329z/slides/lecture04.pdf#page=63](https://web.stanford.edu/class/cs329z/slides/lecture04.pdf#page=63) | stanford-cs329z-sources.md |
| H107 | [web.stanford.edu/class/cs329z/slides/lecture07.pdf#page=69](https://web.stanford.edu/class/cs329z/slides/lecture07.pdf#page=69) | stanford-cs329z-sources.md |
| H108 | [web.stanford.edu/class/cs329z/slides/lecture07.pdf#page=81](https://web.stanford.edu/class/cs329z/slides/lecture07.pdf#page=81) | stanford-cs329z-sources.md |
| H109 | [web.stanford.edu/class/cs329z/slides/lecture10.pdf](https://web.stanford.edu/class/cs329z/slides/lecture10.pdf) | stanford-cs329z-sources.md |
| H110 | [web.stanford.edu/class/cs329z/slides/lecture10.pdf#page=38](https://web.stanford.edu/class/cs329z/slides/lecture10.pdf#page=38) | stanford-cs329z-sources.md |
| H111 | [web.stanford.edu/class/cs329z/slides/lecture10.pdf#page=42](https://web.stanford.edu/class/cs329z/slides/lecture10.pdf#page=42) | stanford-cs329z-sources.md, 04편 본문 |
| H112 | [web.stanford.edu/class/cs329z/slides/lecture10.pdf#page=49](https://web.stanford.edu/class/cs329z/slides/lecture10.pdf#page=49) | 04편 본문 |
| H113 | [web.stanford.edu/class/cs329z/slides/lecture10.pdf#page=60](https://web.stanford.edu/class/cs329z/slides/lecture10.pdf#page=60) | stanford-cs329z-sources.md |
| H114 | [web.stanford.edu/class/cs329z/slides/lecture11.pdf](https://web.stanford.edu/class/cs329z/slides/lecture11.pdf) | stanford-cs329z-sources.md |
| H115 | [web.stanford.edu/class/cs329z/slides/lecture12.pdf#page=15](https://web.stanford.edu/class/cs329z/slides/lecture12.pdf#page=15) | stanford-cs329z-sources.md, 05편 본문 |
| H116 | [web.stanford.edu/class/cs329z/slides/lecture12.pdf#page=17](https://web.stanford.edu/class/cs329z/slides/lecture12.pdf#page=17) | stanford-cs329z-sources.md |
| H117 | [web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=14](https://web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=14) | stanford-cs329z-sources.md, 07편 본문 |
| H118 | [web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=15](https://web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=15) | stanford-cs329z-sources.md |
| H119 | [web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=29](https://web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=29) | stanford-cs329z-sources.md, 07편 본문 |
| H120 | [web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=36](https://web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=36) | 08-sources-and-checks.md, 08편 본문 |
| H121 | [web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=37](https://web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=37) | 08-sources-and-checks.md, stanford-cs329z-editorial-map.md, stanford-cs329z-sources.md, 08편 본문 |
| H122 | [web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=42](https://web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=42) | stanford-cs329z-sources.md |
| H123 | [web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=60](https://web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=60) | stanford-cs329z-sources.md |
| H124 | [web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=65](https://web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=65) | stanford-cs329z-sources.md, 06편 본문 |
| H125 | [web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=67](https://web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=67) | 06편 본문 |
| H126 | [web.stanford.edu/class/cs329z/slides/lecture15.pdf](https://web.stanford.edu/class/cs329z/slides/lecture15.pdf) | 05편 본문 |
| H127 | [web.stanford.edu/class/cs329z/slides/lecture15.pdf#page=45](https://web.stanford.edu/class/cs329z/slides/lecture15.pdf#page=45) | stanford-cs329z-sources.md, 02편 본문 |
| H128 | [web.stanford.edu/class/cs329z/slides/lecture15.pdf#page=52](https://web.stanford.edu/class/cs329z/slides/lecture15.pdf#page=52) | stanford-cs329z-sources.md |
| H129 | [web.stanford.edu/class/cs329z/slides/lecture15.pdf#page=75](https://web.stanford.edu/class/cs329z/slides/lecture15.pdf#page=75) | stanford-cs329z-sources.md |
| H130 | [web.stanford.edu/class/cs329z/slides/lecture15.pdf#page=83](https://web.stanford.edu/class/cs329z/slides/lecture15.pdf#page=83) | stanford-cs329z-sources.md |
| H131 | [web.stanford.edu/class/cs329z/slides/lecture15.pdf#page=84](https://web.stanford.edu/class/cs329z/slides/lecture15.pdf#page=84) | stanford-cs329z-sources.md |
| H132 | [web.stanford.edu/class/cs329z/slides/lecture17.pdf#page=21](https://web.stanford.edu/class/cs329z/slides/lecture17.pdf#page=21) | stanford-cs329z-sources.md |
| H133 | [web.stanford.edu/class/cs329z/slides/lecture17.pdf#page=59](https://web.stanford.edu/class/cs329z/slides/lecture17.pdf#page=59) | stanford-cs329z-sources.md |
| H134 | [www.statsmodels.org/stable/generated/statsmodels.stats.contingency_tables.mcnemar.html](https://www.statsmodels.org/stable/generated/statsmodels.stats.contingency_tables.mcnemar.html) | 03편 본문 |
| H135 | [www.tbench.ai/benchmarks](https://www.tbench.ai/benchmarks) | stanford-cs329z-editorial-map.md, 06편 본문 |
| H136 | [www.vals.ai/benchmarks/vals_index](https://www.vals.ai/benchmarks/vals_index) | 06편 본문 |
| H137 | [www.youtube.com/playlist?list=PLPRcF5HR02_U](https://www.youtube.com/playlist?list=PLPRcF5HR02_U) | stanford-cs329z-sources.md |
| H138 | [www.youtube.com/watch?v=7GW-9ug2nvw&t=4201s](https://www.youtube.com/watch?v=7GW-9ug2nvw&t=4201s) | stanford-cs329z-sources.md, 04편 본문 |
| H139 | [www.youtube.com/watch?v=DGI4vucR71w&t=1325s](https://www.youtube.com/watch?v=DGI4vucR71w&t=1325s) | 01편 본문 |
| H140 | [www.youtube.com/watch?v=DGI4vucR71w&t=3726s](https://www.youtube.com/watch?v=DGI4vucR71w&t=3726s) | stanford-cs329z-sources.md |
| H141 | [www.youtube.com/watch?v=HbgZFwWj4vY&t=4935s](https://www.youtube.com/watch?v=HbgZFwWj4vY&t=4935s) | stanford-cs329z-sources.md |
| H142 | [www.youtube.com/watch?v=JC_pLC5EX_w&t=4285s](https://www.youtube.com/watch?v=JC_pLC5EX_w&t=4285s) | stanford-cs329z-sources.md |
| H143 | [www.youtube.com/watch?v=TlX_ft_PQIM&t=4188s](https://www.youtube.com/watch?v=TlX_ft_PQIM&t=4188s) | stanford-cs329z-sources.md |
| H144 | [www.youtube.com/watch?v=Vr1NzH8bT44&t=665s](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=665s) | stanford-cs329z-sources.md |
| H145 | [www.youtube.com/watch?v=_iVIugwpiUI&t=2969s](https://www.youtube.com/watch?v=_iVIugwpiUI&t=2969s) | 08-sources-and-checks.md, stanford-cs329z-sources.md |
| H146 | [www.youtube.com/watch?v=_iVIugwpiUI&t=824s](https://www.youtube.com/watch?v=_iVIugwpiUI&t=824s) | stanford-cs329z-sources.md |
| H147 | [www.youtube.com/watch?v=e_m99aR7_3Q&t=2643s](https://www.youtube.com/watch?v=e_m99aR7_3Q&t=2643s) | stanford-cs329z-sources.md |
| H148 | [www.youtube.com/watch?v=psLc-46GqY0&t=4503s](https://www.youtube.com/watch?v=psLc-46GqY0&t=4503s) | stanford-cs329z-sources.md |
| H149 | [www.youtube.com/watch?v=q0Q-Hy8TTps&t=4473s](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=4473s) | stanford-cs329z-sources.md |
| H150 | [www.youtube.com/watch?v=qh5tP6PBZ6U&t=4269s](https://www.youtube.com/watch?v=qh5tP6PBZ6U&t=4269s) | stanford-cs329z-sources.md |
| H151 | [www.youtube.com/watch?v=s0S38lz6O7M&t=4670s](https://www.youtube.com/watch?v=s0S38lz6O7M&t=4670s) | stanford-cs329z-sources.md, 03편 본문 |
| H152 | [www.youtube.com/watch?v=y2cwbmOy12U&t=1136s](https://www.youtube.com/watch?v=y2cwbmOy12U&t=1136s) | stanford-cs329z-sources.md |


부록의 H번호는 주소 보존용이며 §2의 원본 ID를 대체하지 않는다. 같은 논문의 abstract·PDF·그림 URL이 각각 있어도 서로 다른 논문으로 세지 않는다. 새로운 원본은 §2와 §7에 식별 정보를 추가하고 해당 회차의 질문·페이지·검산·완료 상태에 연결한다.
