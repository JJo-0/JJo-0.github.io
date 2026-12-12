# AI 벤치마크 11–15편 대조 기록

## 집필 전 평가

2026-12-12에 기준 커밋 `91e23d2`의 10편 마지막 질문과 40편 집필표 §4–5를 비교했다. 11–15편은 목차에만 있었고 다섯 편 모두 한국어·영어 원고가 없었다. 계획에는 실험, 유보, 제약, 코드, 수정의 성공 조건이 서로 다른 이유를 잇는 예제가 필요했다. 원본의 399쪽 배정에서 이 다섯 편은 보충 회차다. 아래 13장은 본문에 해설한 실제 페이지이며 주 담당 회차의 나머지 슬라이드 수에 다시 더하지 않는다.

| 편 | 보완한 질문과 다음 편으로 넘기는 입력 | 수업 화면과 본문 위치 |
|---|---|---|
| 11 | 앞선 격자 두 규칙을 수레의 두 법칙으로 옮겼다. 새 관측, 맞는 단위, 성질의 증명, 장치의 원인을 구분하고 관측이 없을 때의 답을 남긴다. | Z15 13쪽 §2 채점자 세 종류와 상태·과정, 23쪽 §4 병합 방법과 GDPval의 두 점 |
| 12 | 같은 수레의 2초 기록과 관측하지 않은 4초를 분리했다. 열 문항의 유보 기준을 바꿔 보고 일곱 건만 답했을 때 남은 세 건을 다음 과제로 삼는다. | Z15 20쪽 §1 참조 답의 역할, 28쪽 §4 일관성과 사실 일치성 및 평점 가중합 |
| 13 | 보류 사유를 알리는 세 줄을 아홉 칸으로 검사했다. 검사에 모두 통과한 엉뚱한 기록 ID가 반례다. | Z15 14쪽 §2 코드로 보는 출력·환경·호출, 16쪽 §4 세 약점과 검사기 변경 |
| 14 | 공개 예시만 통과하는 수박 함수와 독립 검사를 비교했다. 정답이 후보 안에 들어 있을 확률, 실제 선택 성능과 시간을 분리했다. | Z15 85–86쪽 §3 초록색 후보와 고르는 수가 달라지는 두 그림. 86쪽 설명 중 pass@k 오기는 τ-bench 수식으로 정정 |
| 15 | 수박 주문 앱의 다른 함수가 버그를 유지한 경우를 만든 뒤, 변경한 모델과 변경한 도구를 나눠 볼 이유를 남겼다. | Z13 42쪽 §1 수정 전후 다섯 줄, Z12 15–18쪽 §2 명세·심각도·집합·모델 비교 |

## 원본과 판본

쪽수는 표지를 1쪽으로 센 PDF 뷰어 번호다. 원논문과 공식 설명에서 읽은 범위를 적었다. 아래 버전은 본문에 링크한 시점의 자료이며 동적 순위는 인용하지 않았다.

- 11편은 Zhu 외 [CritPt v4](https://arxiv.org/pdf/2509.26574v4#page=4) 4–10쪽의 Table 1, §2.4, Figure 2 및 평가 절차와 [개정 벤치마크 v2](https://artificialanalysis.ai/evaluations/critpt-v2)의 수정을 대조했다. Vals AI의 [MysteryMechanism](https://www.vals.ai/benchmarks/mysterymechanism) 평가 조건·기능 회복 채점과 [데이터 카드](https://huggingface.co/datasets/vals-ai/mysterymechanism), [ProofBench v1.1](https://www.vals.ai/benchmarks/proof_bench)의 표준 도구·제출·공리 확인 절을 읽었다. 특수 시스템의 별도 평가 조건은 40턴 표준 절차로 일반화하지 않았다. Garre 외 [Riemann-bench v3](https://arxiv.org/pdf/2604.06802v3#page=3) 3–5쪽과 [발표 정정](https://surgehq.ai/blog/riemann-bench-a-benchmark-for-moonshot-mathematics)에서 문제 검수·모델 채점과 시간 제한 변경을 구별했다.
- 12편은 Wei 외 [SimpleQA v1](https://arxiv.org/pdf/2411.04368v1#page=2) 1–2쪽, [공식 코드 13–89·126–192행](https://github.com/openai/simple-evals/blob/652c89d0ca9df547706735883097e9537d40dc47/simpleqa_eval.py#L13-L192)의 세 라벨·경계값·F1, Jackson 외 [AA-Omniscience v1](https://arxiv.org/pdf/2511.13029v1#page=7) 7–8쪽의 부분 정답·순점수·환각률과 [v1.1 변경점](https://artificialanalysis.ai/evaluations/omniscience)을 대조했다. Liu 외 [G-Eval v3](https://arxiv.org/pdf/2303.16634v3#page=3) 2–3쪽의 가중합과 강의 그림의 두 다른 평가 항목을 설명했다.
- 13편의 근거는 Zhou 외 [IFEval v1](https://arxiv.org/pdf/2311.07911v1#page=3) 2–5쪽, [공식 코드 75–157행](https://github.com/google-research/google-research/blob/4f8b1d34ffe4f6440b4ed5a14af16b22699e8546/instruction_following_eval/evaluation_lib.py#L75-L157), Pyatkin 외 [IFBench v3](https://arxiv.org/pdf/2507.02833v3#page=3) 3–4쪽과 [실행 명세](https://github.com/allenai/IFBench/blob/36e538d6c7fd293a810c662db36f2e359f87855d/README.md), Surge AI [ComplexConstraints v1.1](https://huggingface.co/datasets/surgeai/ComplexConstraints-v1.1)의 과제·시도·채점·오류 제외 규칙이다. 공개 샘플 두 건을 전체 75건으로 세지 않는다.
- 14편은 [Codeforces 4A](https://codeforces.com/problemset/problem/4/A)의 범위와 예시, Chen 외 [HumanEval v2](https://arxiv.org/pdf/2107.03374v2#page=3) 3쪽 식 1, Austin 외 [MBPP v1](https://arxiv.org/pdf/2108.07732v1#page=4) §2.1, Yao 외 [τ-bench v1](https://arxiv.org/pdf/2406.12045v1#page=4) 4–5쪽, Jain 외 [LiveCodeBench v2](https://arxiv.org/pdf/2403.07974v2#page=3) 앞부분의 과제 유형과 [공식 소개](https://livecodebench.github.io/)를 읽었다. 수박의 두 코드는 직접 작성했다.
- 15편은 Jimenez 외 [SWE-bench v3](https://arxiv.org/pdf/2310.06770v3#page=2) 그림 1·수집 절차·부록 C.5 및 [공식 채점 코드](https://github.com/SWE-bench/SWE-bench/blob/02e7a74ffd0b707aab73d203fe87bdc7c76afc8e/swebench/harness/grading.py#L196-L325)를 읽었다. [Lite](https://www.swebench.com/lite.html), [Verified](https://www.swebench.com/verified.html), [Multilingual](https://www.swebench.com/multilingual.html), [Multimodal](https://www.swebench.com/multimodal.html), [Scale Pro](https://scale.com/leaderboard/swe_bench_pro_public)의 선택 기준과 규모를 확인했다. [2024년 선별](https://openai.com/index/introducing-swe-bench-verified/), [2026년 2월 Verified 감사](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/), [7월 Pro 감사](https://openai.com/index/separating-signal-from-noise-coding-evaluations/)에서는 표본과 중복 판정 경로를 따로 적었다.

## 영상과 검사

John Yang의 CS329Z [11월 2일 Z12](https://web.stanford.edu/class/cs329z/slides/lecture12.pdf#page=15), [11월 4일 Z13](https://web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=42), [11월 11일 Z15](https://web.stanford.edu/class/cs329z/slides/lecture15.pdf#page=13)에서 사용한 13개 페이지를 이미지로 열어 그림 요소와 대조했다. 기존 [영상 검토 기록](stanford-cs329z-sources.md)과 README §3의 [Z12 18:56](https://www.youtube.com/watch?v=y2cwbmOy12U&t=1136s)·[Z15 1:15:47](https://www.youtube.com/watch?v=J61-q-mk9y0&t=4547s)은 해당 설명의 진입점이다. [11월 16일 특강](https://youtu.be/heiGKFgvJvk)은 [공식 일정](https://cs329z.stanford.edu/)의 영상 링크와 소개만 확인했다. 이 작업의 서버에서 YouTube 영상 네 개의 열람 요청은 HTTP 403으로 끝났다. 신규 자막·음성 대조나 프레임별 시간 확인은 이 기록의 범위에 들지 않는다.

검산은 저장소 루트에서 `python3 docs/ai-benchmark/check-chapters-11-15.py -v`로 실행한다. 수레 두 예측, 유보 정책 네 개, 세 줄의 지시와 평균, 100개 정수의 완전 탐색, 두 조합 표, 수정안 세 개와 중복 제거를 확인했다. 마지막 검사는 한영 수식·그림·외부 출처·예제 코드 및 이웃 편의 링크를 비교한다. 여섯 검사가 통과했다. 10개 MDX 컴파일 및 KaTeX 수식도 확인했다. 공식 시험을 모델로 재실행한 결과는 포함하지 않는다.
