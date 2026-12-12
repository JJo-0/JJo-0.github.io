# AI 벤치마크 30–37편 원문 대조와 검산

## 집필 전 평가

2026-12-12에 기준 커밋 `91e23d2`의 연재 지도와 [계획 §4–5](README.md)를 대조했다. 30–37은 한영 본문이 모두 없는 구간이었다. 01·04에 Chartography의 도구별 차이, 04에 STEP 검사, 06에 GDP.pdf의 지수 가중치가 이미 있었다. 각 시험의 실제 과업을 복원하고 ‘판독 → 표에서 소속 찾기 → 차트 해석 → 위치 → 시간 → 긴 자료 → 세션 간 기억 → 실제 행동’으로 실패 지점을 하나씩 옮겼다. 29의 사람 소요 시간에서 시작해 38의 보호할 물건으로 이어진다.

## 원본 범위와 설명 위치

표지를 1로 센 PDF 번호를 썼다. 아래 쪽과 함께 각 글 안에 해당 논문·공식 저장소·데이터 카드의 직접 링크를 두었다. 30–37은 399쪽의 주 담당 구간에 새 분량을 더하지 않는다. Z13 43쪽은 24편 주 담당 범위의 재사용이다.

| 편 | 확인한 원본과 본문에서 읽는 지점 | 계산·실습 |
| --- | --- | --- |
| 30 | [Yue 외 MMMU-Pro v3](https://arxiv.org/pdf/2409.02813v3#page=2) 2–3쪽 그림 1과 문항 선별 절차. [Wang 외 MATH-Vision v1](https://arxiv.org/pdf/2402.14804v1#page=8) 8쪽 그림 4·5와 §4.3. [MoonshotAI PerceptionBench](https://github.com/MoonshotAI/PerceptionBench) 문항 출처와 능력 분류. | 4개 모델 다수결, 232개 오답의 분모, 고리의 넓이에서 세 반지름 복원. 도면 치수 판독과 둘레 식을 분리한다. |
| 31 | [Liu 외 OCRBench v7](https://arxiv.org/pdf/2305.07895v7#page=3) 2–3쪽 그림 1, §3.1. [OmniDocBench v2](https://arxiv.org/pdf/2412.07626v2#page=6) 표 2. [OfficeQA](https://github.com/databricks/officeqa)의 Pro·Full·Pro V2 문서 집합과 [GDP.pdf](https://github.com/surge-ai/gdp-pdf#grading)의 Grading. | 영수증 문자 오류율과 금액 차이, 표의 셀·행·합계, 기준별 평균과 실행 다섯 번 중 전 항목 합격 비율을 구분했다. |
| 32 | [Wang 외 CharXiv v1](https://arxiv.org/pdf/2406.18521v1#page=2) 2쪽 그림 1의 위·아래 패널, 네 질문과 세 모델의 답. [Chartography v1.1](https://huggingface.co/datasets/surgeai/Chartography-v1.1)의 허용 구간, [BabyVision](https://github.com/UniPat-AI/BabyVision)의 선 추적, [ZeroBench](https://github.com/jonathan-roberts1/zerobench)의 반복 지표, [Inkling 2 Mini](https://thinkingmachines.ai/model-card/inkling-2-mini/)의 두 실행 조건. | 선형·로그축 픽셀 간격, 1픽셀 허용 구간, 50.4%p 차이. |
| 33 | [ScreenSpot-Pro](https://likaixin2000.github.io/papers/ScreenSpot_Pro.pdf#page=2) 그림 1 및 [평가기 138–153행](https://github.com/likaixin2000/ScreenSpot-Pro-GUI-Grounding/blob/0b9125d150399a8ba408731d6c671fa40b0b2941/eval_screenspot_pro.py#L138-L153). [GroundingME v2](https://arxiv.org/pdf/2512.17495v2#page=5) 5쪽과 [공식 코드 129–151행](https://github.com/lirang04/GroundingME/blob/6867f7a045596d29cd77a14a01d22d4a68d64fb6/evaluate.py#L129-L151). Z13 43쪽은 §3의 WebArena 지도·기록 과제다. | 크기 변경, 재배치, 점과 상자, IoU가 정확히 0.5일 때 논문 표현과 코드 비교. SAGE v1.1의 85.9%는 모델 카드에서 확인했다. 시험의 제작자 명세·채점기는 확인하지 못해 과업 유형이나 클릭 성공률로 해석하지 않았다. |
| 34 | [MuirBench v2](https://arxiv.org/pdf/2406.09411v2#page=1)의 다중 이미지 문항, [LVBench v3](https://arxiv.org/pdf/2406.08035v3#page=2) 그림 1 경기 영상 시간 위치, [Blender-VideoBench v3](https://arxiv.org/pdf/2609.15478v3#page=4) 3–4쪽 §2.2 식 1, [Code2Video v1](https://arxiv.org/pdf/2510.01174v1#page=1)의 MMMC·TeachQuiz와 [Code2Video-AA](https://artificialanalysis.ai/evaluations/code2video-aa)의 HyperFrames·5축 Elo. | 프레임 추출 시작점 100개 중 20개에서만 보이는 알림, 사실 보존과 시각 유사성의 집계. |
| 35 | [LongBench v2](https://arxiv.org/pdf/2308.14508v2#page=4) 표 1의 길이·지표 단위, [OpenAI MRCR](https://huggingface.co/datasets/openai/mrcr) 접두사와 문자열 비교, [GraphWalks](https://huggingface.co/datasets/openai/graphwalks) 집합 F1과 BFS 정정, [AA-LCR 1.1](https://huggingface.co/datasets/ArtificialAnalysis/AA-LCR) 변경점. §2의 Z06 65·67쪽은 요약과 관찰 제거, §3의 Z02 22쪽은 디코딩 조건이다. | 깊이 2에서 처음 만나는 정점, 8천 토큰 입력 예산, 동일한 세 위치별 성적을 생산 환경 비중으로 환산. |
| 36 | §1–2 Z07 69–74쪽을 차례로 읽었다. 69는 네 시험, 70은 전환, 71은 인물·사건, 72는 생성·편집, 73은 [LoCoMo ACL 출판본 표 3](https://aclanthology.org/2024.acl-long.747.pdf#page=7), 74는 길이와 선호 변화다. §3에서는 [LongMemEval v2 원고](https://arxiv.org/pdf/2410.10813v2#page=1), [BEAM](https://github.com/mohammadtavakoli78/BEAM)의 대화 수와 질문 유형을 대조했다. Z07 81–85쪽은 후속 연구 [LongMemEval-V2](https://arxiv.org/pdf/2605.12493v1#page=5)의 전환·양식 버튼·분포·검색 기록 구성·정확도와 시간이다. 논문 5–6·9쪽의 그림 2·3·6과 표 2를 함께 읽었다. | LoCoMo 회수 점수와 답변 F1, 451개 문항 분류, 제어 모델 차이와 81.4초의 비용. 모의 설정 변경과 삭제 후 행동을 검사한다. |
| 37 | Z10 38쪽의 지시·파일·검증 목록과 [BenchCAD의 네 과제](https://github.com/BenchCAD/BenchCAD-main#tasks). [OpenVLA v3](https://arxiv.org/pdf/2406.09246v3#page=4) 그림 2의 입력과 출력, [Decision Transformer v2](https://arxiv.org/pdf/2106.01345v2#page=1)의 그림 1과 남은 보상, [RoboDojo](https://github.com/RoboDojo-Benchmark/RoboDojo)의 모의·실물 과업 수. VLA와 의사결정 모델은 예시 모델로 풀었다. | 허용 오차와 연속 부피 IoU의 차이, 모의 작업에서 조건을 누적한 성공률. |

## 영상과 재현 한계

Z02·Z06·Z07·Z10의 공개 영상 페이지는 이 작업 환경에서 HTTP 403으로 자막·음성을 새로 확인하지 못했다. [기존 자막 검토 기록](stanford-cs329z-sources.md)의 11:05, 1:11:25, 1:11:09, 1:10:01을 각각 디코딩, 문맥 선택, 선호 변화, 대안 풀이에 연결했다. 녹화 페이지 전환을 확정한 시각이 아니다. 강의 자료의 본문 삽입 대상 16쪽과 논문의 다섯 그림·페이지를 시각 대조했다.

`python3 docs/ai-benchmark/check-chapters-30-37.py`로 예제, 인접 링크, 한영 수식·그림·원문 주소, 강의 페이지 등록을 검사한다. 모델 재실행, 실제 파일 생성과 로봇 동작은 실행 범위에 포함하지 않았다.
