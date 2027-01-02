# 정보이론 심층 연재 — 통합 마스터 설계와 집필 재개

기준일: **2026-12-09, Asia/Seoul** (과거 검증 기록은 작성 당시 시점을 유지)

대상: `JJo-0/JJo-0.github.io` · series `information-theory`

사용자 목표: **단일 대학원 강의보다 훨씬 깊은 학습 체계. 여러 교재·강의에서 겹치지 않는 이론·증명·응용을 통합한다.**

이 파일이 설계·출처·범위·진행·다음 작업의 정본이다. 새 AI는 다른 대화의 기억 대신 이 파일과 실제 `main`/PR 상태부터 확인한다. 루트 README에는 연재 운영 안내를 추가하지 않는다. 과거의 '140편'은 발행 수 약속이 아니라 초기 구상이며, 원본의 논리적 경계에 따라 회차를 결정한다.

## 0. 재개 지점과 현재 상태

| 항목 | 상태 |
|---|---|
| 커리큘럼 | **26개 대단원 · 324개 식별된 학습 단위**. 게시글 수나 원문 전체 열람 수가 아니다. |
| 마지막 작업 | **012 Kraft–McMillan·최적 부호 길이 [PR #305](https://github.com/JJo-0/JJo-0.github.io/pull/305) main 병합 완료**(`91e23d29`, 2026-12-12). 2026-12-17 공개 KO/EN HTTP 200 확인. 001–012 한영 공개. 상세 기록은 §24. |
| 001의 질문 | 왜 자기정보량은 `−log p`인가? 두 센서의 정보량은 언제 더할 수 있는가? |
| 001 주자료 | UF EEL6532, 2026-01-14 Lecture 2, PDF 1–5쪽 전체 구조. 영상은 공식 URL만 확인; 발언·타임스탬프 미검증. |
| 001 추가 유도 | 자기정보의 functional equation·정칙성·단위; 조건부 공동 surprise; 코드 길이와의 차이. 원 강의의 증명이라고 표시하지 않는다. |
| 다음 글 | **138 정규화 흐름**(I16.09). 출처 위치는 §44. |
| 다음 바로 읽을 원문 | **UF Lecture 20** [복습 슬라이드](https://dl.dropboxusercontent.com/scl/fi/ckmep38p07pltb4vx8u2n/EEL_6532_Lec_20_slides.pdf?rlkey=nd2yw5j192g1c41j191153xf4&dl=0). 실제 PDF 쪽수·hash·필기 위치를 먼저 고정한다. |
| 전체 출처 상태 | 개별 확인 범위는 등록부에 기재. 파일을 받은 사실을 책·영상 전체 열람으로 확대하지 않는다. |
| 범위 원칙 | 확인된 자료집의 고유 주제 합집합을 계속 확장한다. 2026년까지의 모든 연구를 전수 확보했다는 뜻은 아니다. |

### 새 작업자의 실행 순서

1. `main`의 최신 commit·공개 URL·열린 해당 연재 PR을 조회하고 아래 마지막 기록과 대조한다. 이미 공개된 부분을 새로 발행하지 않는다.
2. 해당 I단원/학습 단위의 정본 담당과 선행 개념을 읽는다. 새로운 내용을 다른 단원의 정의와 중복해서 쓰기 전에 차이를 확인한다.
3. 원본 PDF/PPTX/영상의 **판본·파일 hash·전체 페이지 수·실제 읽은 범위**를 고정한다. PDF 뷰어 번호와 인쇄 번호를 함께 기록한다.
4. 표지/전환 포함 선택 범위를 순서대로 매핑한다. 보조 강의는 같은 정의의 반복이 아닌 다른 증명·가정·반례·구현·응용을 보충한다.
5. 수식/기호/단위/가정/중간 계산/수치 예/경계값을 검산하고 원본 진술과 필자 실험을 구분한다.
6. 한국어 글과 완전 영어판, 시리즈/분류/번역 manifest를 현재 사이트 방식으로 갱신한다. 예정 글에는 죽은 URL을 만들지 않는다.
7. 기존 검사와 정확한 후보 CI를 확인한다. merge·배포·공개 URL은 각각 별도 상태로 남긴다. 검증하지 않은 공개완료를 쓰지 않는다.
8. **이 파일의 coverage·release·다음 원본 위치를 같은 변경에 갱신**한다. 파생 navigation JSON과 단원 수를 맞춘다.

## 1. 깊이와 중복 제거의 기준

한 개념의 기본 정의와 표준 증명은 하나의 I단원이 책임진다. 재등장할 때에는 그 결과를 짧게 복원하고, 이번 문제에서 바뀌는 확률법칙·정칙성·손실·제약·계산 비용을 설명한다. 같은 이름도 조건이 달라 명제가 달라지면 별도 학습 단위를 유지한다.

각 자료의 새 내용을 `definition / proof / assumptions / counterexample / estimator / algorithm / application / implementation / experiment` 중 하나 이상으로 기록한다. 다른 교재가 같은 엔트로피 공식을 쓴다는 이유만으로 회차를 추가하지 않는다. 반대로 finite blocklength, non-iid, mixed variables, causal conditioning, side information, privacy, quantum state처럼 **새 조건과 새 한계가 생기는 내용은 생략하지 않는다.**

### 학습 단위의 완료 조건

- 정의를 직접 계산하고 기호·단위·대상을 구별한다.
- 정리의 전제와 직접부/역정리를 적고, 증명 또는 필요한 보조정리까지 연결한다.
- 최소 한 개의 수치 예 또는 알고리즘을 검산한다. 계산이 핵심이 아닌 정리는 논리적 반례/특수 경우로 검증한다.
- 적용 조건이 깨지는 사례와, 결과가 주장하지 않는 범위를 설명한다.
- 원본 위치와 보충자료의 고유 기여가 본문 위치에 매핑되어 있다.
- 실험 주제는 데이터/seed/환경/metric/비교조건을 기록한다. 라이브러리 호출 성공을 이론 검증으로 대신하지 않는다.

## 2. 전체 학습 지도

단원 번호는 분류 ID다. 모든 앞 단원을 완료해야만 다음 번호를 읽는 순서는 아니다. 001은 I01의 필요한 일부를 먼저 완결하고, 확률·최적화 기초는 필요할 때 병행한다. 학습 단위의 제목은 **편집 범위**이며, 그 주제에 대한 원본 문장을 이미 전부 읽었다는 표시가 아니다.

| 단원 | 범위 | 단위 수 | 결과물 |
|---|---|---:|---|
| I01 | 정보를 측정하는 언어와 수학 | 12 | 결과의 놀라움, 분포의 불확실성, 정보의 가치, 데이터 크기를 다른 양으로 계산한다. |
| I02 | 이산 엔트로피와 공유 정보 | 12 | 하나의 확률표에서 엔트로피·조건부 엔트로피·상호정보량을 일관된 단위로 계산한다. |
| I03 | 발산·변분 표현·정보 부등식 | 15 | 분포 비교에서 어떤 부등식의 어떤 방향을 사용할 수 있는지 가정과 상수를 제시한다. |
| I04 | 연속 정보량과 정보기하학 | 13 | 좌표 의존적인 differential entropy와 좌표 불변인 KL/MI를 구별한다. |
| I05 | 확률과정·전형성·대편차 | 12 | 긴 시퀀스의 확률을 entropy rate와 divergence의 서로 다른 역할로 설명한다. |
| I06 | 무손실 압축의 한계와 구현 | 12 | 모델과 코더를 분리하고 실제 평균 길이·overhead·복호 가능성을 확인한다. |
| I07 | 범용 부호·MDL·확률 예측 | 12 | 압축률 차이를 모델 적합도와 모델 기술 비용으로 분해한다. |
| I08 | 채널 부호화 정리와 유한 블록길이 | 14 | C만으로 설명할 수 없는 (n,M,epsilon)의 tradeoff를 직접부와 역정리로 비교한다. |
| I09 | 구성 가능한 오류정정부호 | 12 | 존재 정리와 실제 encoder/decoder 성능의 간격을 설명한다. |
| I10 | Gaussian·파형·공간 채널 | 11 | 용량의 단위와 bandwidth/power/channel assumptions를 고정해 비교한다. |
| I11 | 율–왜곡 이론과 양자화 | 14 | 표현률과 distortion metric을 지정하고 이론 하한·실제 구현을 비교한다. |
| I12 | 다중 사용자·네트워크 정보이론 | 13 | capacity/rate region의 안쪽·바깥쪽 bound와 미해결 영역을 구분한다. |
| I13 | 비밀성·프라이버시·무작위성 | 12 | 계산 안전성·정보이론적 비밀성·DP를 서로 다른 threat model로 정의한다. |
| I14 | 가설검정·추정·통계적 결정 | 13 | 주어진 표본수에서 achievable error와 impossibility를 같은 risk로 비교한다. |
| I15 | 학습이론·일반화·적응적 분석 | 12 | 정보량 기반 bound에서 데이터·알고리즘·출력의 확률법칙을 명시한다. |
| I16 | 표현 학습·생성 모델의 정보 관점 | 12 | 목적함수의 정보 해석과 실제 학습/추정 가능한 surrogate를 분리한다. |
| I17 | 언어 모델·토큰화·저비트 계산 | 14 | tokenization·확률 모델·entropy coding·weight quantization을 별개의 실험으로 측정한다. |
| I18 | 영상·음성·지각을 위한 압축 | 12 | 비트율·픽셀 왜곡·지각·downstream task 성능을 별도 축으로 비교한다. |
| I19 | 센서 융합·능동 지각·정보 기반 제어 | 14 | 추가 관측의 정보 이득과 안전 제약을 함께 정의한 작은 센서 선택 실험을 재현한다. |
| I20 | 다변량 정보·시계열·인과성 | 12 | pairwise dependence, conditional influence, intervention을 서로 다른 주장으로 기록한다. |
| I21 | 알고리즘·정보복잡도·조합론 | 12 | communication cost와 information cost를 구분하고 문제의 하한을 구성한다. |
| I22 | 정보량 추정과 재현 가능한 계산 | 13 | 참분포의 정의와 표본으로 추정한 값의 편향·분산·불확실성을 함께 보고한다. |
| I23 | 양자 정보이론 | 13 | 고전 결과를 양자 상태에 그대로 적용할 수 없는 지점을 정확한 정리로 설명한다. |
| I24 | 물리·에너지·생명·신경계 | 12 | Shannon entropy, thermodynamic entropy, causal/mechanistic explanation의 연결 조건을 제시한다. |
| I25 | 저장·검색·분산 계산의 정보 한계 | 11 | 통신량·저장량·복구/검색 프라이버시를 별도 비용으로 정의한다. |
| I26 | 종합 프로젝트와 연구 읽기 | 10 | 원본 명제에서 구현·실험·반례·한계까지 추적 가능한 연구 기록을 만든다. |

### 추천 진입 경로

| 목적 | 선행과 심화 경로 |
|---|---|
| 공통 기초 | I01 → I02 → I03. 연속량이 필요할 때 I04, 시퀀스가 필요할 때 I05 |
| 압축·통신 | 공통 → I05 → I06–I07 → I08–I10 → I11–I12 |
| 통계·AI | 공통 → I04·I14 → I15·I16 → I17. 추정 실습은 I22를 병행 |
| 비전·로봇 | I02·I04·I14 → I20.01–.03·I22 → I19; 압축은 I11 → I18 |
| 정보보안·계산 | I03·I08 → I13·I21 → I25. 통신 프로토콜 구현은 기존 연재 연결 |
| 물리·양자 | I04 → I24; 선형대수와 I08을 보충하여 I23 |

## 3. 단원별 고유 학습 단위

원본 ID는 §5에 연결된다. 주자료의 목차에서 주제가 확인되었어도 세부 페이지를 읽기 전에는 `located` 상태다. 추가 확보라고 적은 주제는 해당 전용 원문을 아직 확보하지 않았다. 뒤의 학습단위까지 지금 '완료'로 표시하지 않는다.

### I01. 정보를 측정하는 언어와 수학 (Information and mathematical foundations)

선행: 없음. 필요한 확률·로그를 해당 절에서 함께 복원

주자료: CORE-UF26 L2; CORE-MOSER-IT §1.1·1.A; CORE-MACKAY Ch2; CORE-MIT-6441 Ch1

완료 결과: 결과의 놀라움, 분포의 불확실성, 정보의 가치, 데이터 크기를 다른 양으로 계산한다.

실습/검증: 공정한 이진 질문, 비균등 사건, 동일 센서 두 개의 공동 확률을 손으로 계산하고 Python으로 검산.

- **I01.01** 문제 설정: 무엇이 확률변수이고 무엇이 관측값인가
- **I01.02** 확률공간·사건·알파벳·PMF·PDF, 영확률 사건과 support
- **I01.03** 주변·결합·조건부 확률과 Bayes; 독립과 조건부 독립의 구분
- **I01.04** 자기정보의 가산성·정칙성·정규화에서 로그를 유도
- **I01.05** bits·nats·Hartley, 밑 변환과 무차원 로그
- **I01.06** 유한 후보를 식별하는 질문 수, ceil(log2 N)과 평균의 차이
- **I01.07** 기댓값·분산·공분산·조건부 기댓값·전체 기댓값 법칙
- **I01.08** 볼록함수·Jensen·접선과 등호 조건
- **I01.09** 최적화 기초: Lagrange multiplier·KKT·쌍대성
- **I01.10** 벡터·행렬·고윳값·양의 정부호·log determinant
- **I01.11** 수렴·LLN·CLT·적분/극한 교환의 사용 조건
- **I01.12** 증명 언어: 직접부·역정리·점근·비점근·존재·구성의 구분

### I02. 이산 엔트로피와 공유 정보 (Discrete entropy and shared information)

선행: I01.01–.08

주자료: CORE-UF26 L3–8; CORE-MIT-6441 Ch1–2; CORE-MACKAY Ch2; APP-NEU

완료 결과: 하나의 확률표에서 엔트로피·조건부 엔트로피·상호정보량을 일관된 단위로 계산한다.

실습/검증: biased coin·XOR·완전복제·조건부독립 예제의 모든 정보량을 정확 열거.

- **I02.01** 엔트로피는 자기정보의 기댓값: 정의와 0 log 0 관례
- **I02.02** Shannon/Khinchin grouping 공리와 entropy의 특성화
- **I02.03** binary entropy의 미분·최대·곡률·경계
- **I02.04** 결합·조건부 엔트로피, 특정 조건과 평균 조건의 차이
- **I02.05** 엔트로피 연쇄법칙과 독립일 때의 가산성
- **I02.06** 상호정보량의 동치식과 독립성 판정
- **I02.07** 조건부 MI·Markov 구조·conditional independence
- **I02.08** 정보도표의 유용한 범위와 signed interaction information
- **I02.09** 분할의 세분화·coarse graining·deterministic functions
- **I02.10** 최대엔트로피 원리·제약·exponential family로 가는 입구
- **I02.11** 엔트로피와 오류확률·질문 수·effective alphabet
- **I02.12** 의미·유용성·위험과 Shannon 정보량의 경계

### I03. 발산·변분 표현·정보 부등식 (Divergences, variational forms and inequalities)

선행: I01.08–.09, I02

주자료: CORE-MIT-6441 Ch1–4; CORE-PW-BOOK; CORE-MOSER-ADV; APP-DUCHI

완료 결과: 분포 비교에서 어떤 부등식의 어떤 방향을 사용할 수 있는지 가정과 상수를 제시한다.

실습/검증: 이산 분포 sweep으로 KL 방향·TV/Pinsker·DPI equality와 잘못된 등호 주장을 점검.

- **I03.01** KL divergence의 support·무한값·비대칭성
- **I03.02** cross-entropy와 KL의 분해, 모델 q와 참분포 p
- **I03.03** Gibbs 부등식·log-sum 및 등호 조건
- **I03.04** total variation·Pinsker·역방향 부등식의 추가 조건
- **I03.05** f-divergence: Hellinger·chi-square·Jensen–Shannon
- **I03.06** Rényi divergence·entropy·min/max entropy와 parameter limits
- **I03.07** KL의 변분 표현·convex conjugacy
- **I03.08** Donsker–Varadhan 표현과 기대값 유한성
- **I03.09** data processing inequality와 sufficient statistic
- **I03.10** strong DPI·contraction coefficient·tensorization
- **I03.11** Fano·generalized Fano·확률적 복원 하한
- **I03.12** divergence의 연속성·lower semicontinuity·측도 근사
- **I03.13** information radius·capacity saddle point·minimax
- **I03.14** local divergence expansion과 Fisher로 연결
- **I03.15** entropy region·Shannon/non-Shannon inequalities·정보도표의 한계

### I04. 연속 정보량과 정보기하학 (Continuous information and information geometry)

선행: I01.09–.11, I03

주자료: CORE-MIT-6441 Ch1·4; CORE-MOSER-IT; CORE-MOSER-ADV; APP-DUCHI; APP-CAM-IEI

완료 결과: 좌표 의존적인 differential entropy와 좌표 불변인 KL/MI를 구별한다.

실습/검증: Gaussian 공분산 스케일·회전·특이행렬에 대해 h, KL, Fisher를 계산.

- **I04.01** differential entropy의 정의·음수값·단위와 좌표변환
- **I04.02** 연속 KL/MI·Radon–Nikodym 관점·이산/연속 혼합
- **I04.03** Gaussian entropy·logdet·상관과 최대엔트로피
- **I04.04** 양자화 극한 H(Q_delta(X))와 h(X)의 관계
- **I04.05** Gaussian KL와 covariance mismatch
- **I04.06** score·Fisher information·regularity conditions
- **I04.07** Cramér–Rao와 singular/nonregular 모델의 실패
- **I04.08** 정보기하학: statistical manifold·metric·natural gradient
- **I04.09** I-projection·Pythagorean 관계·exponential family
- **I04.10** entropy power inequality와 등호
- **I04.11** de Bruijn identity·Gaussian smoothing
- **I04.12** I–MMSE와 estimation–information 연결
- **I04.13** optimal transport·Schrödinger bridge와 KL: 추가 원문 확보

### I05. 확률과정·전형성·대편차 (Processes, typicality and large deviations)

선행: I01.11, I02–I03

주자료: CORE-UF26 L11–17; CORE-MIT-6441 Ch5·8·11–12; CORE-MOSER-ADV

완료 결과: 긴 시퀀스의 확률을 entropy rate와 divergence의 서로 다른 역할로 설명한다.

실습/검증: iid와 Markov source에서 typical set mass·size·empirical entropy 수렴 비교.

- **I05.01** stationarity·ergodicity·iid·Markov의 포함관계
- **I05.02** entropy rate와 조건부 엔트로피 수열
- **I05.03** Markov chain·hidden Markov process의 정보율
- **I05.04** weak AEP와 high-probability set
- **I05.05** strong typicality·conditional/joint typicality
- **I05.06** method of types·type class cardinality·polynomial factors
- **I05.07** Shannon–McMillan–Breiman 정리와 사용 조건
- **I05.08** Birkhoff 정리와 학습 데이터의 시간 의존성
- **I05.09** Cramér·Chernoff bound·rate function
- **I05.10** Sanov 정리·empirical measure·I-projection
- **I05.11** error exponents·moderate deviations·second order의 구분
- **I05.12** mixing·nonstationarity·information spectrum 입문

### I06. 무손실 압축의 한계와 구현 (Lossless compression: limits and algorithms)

선행: I02, I05 기본

주자료: CORE-UF26 L17–23; CORE-MOSER-IT; CORE-MIT-6441 Ch6–7; APP-EE274; CORE-NTU21(접근대기)

완료 결과: 모델과 코더를 분리하고 실제 평균 길이·overhead·복호 가능성을 확인한다.

실습/검증: 같은 이산 데이터에 Huffman·arithmetic·ANS를 적용하고 bits/symbol·정확 복원을 비교.

- **I06.01** fixed/variable length·one-to-one·uniquely decodable·prefix
- **I06.02** Kraft–McMillan: UD 코드의 필요조건, 길이열에 대한 prefix 코드 존재 필요충분
- **I06.03** Shannon code·rounding redundancy
- **I06.04** Huffman greedy 최적성과 동률 처리
- **I06.05** Shannon–Fano–Elias와 interval representation
- **I06.06** arithmetic/range coding·renormalization·finite precision
- **I06.07** ANS/rANS/tANS의 상태·streaming·종료 조건
- **I06.08** Tunstall·variable-to-fixed와 길이 제약
- **I06.09** Elias·Elias–Willems·universal integer codes
- **I06.10** block coding과 one-symbol optimum의 차이
- **I06.11** almost-lossless fixed-length compression과 error budget
- **I06.12** 실제 파일의 모델·header·termination·random-access 비용

### I07. 범용 부호·MDL·확률 예측 (Universal coding, MDL and prediction)

선행: I03, I05–I06

주자료: CORE-MIT-6441 Ch9; CORE-MOSER-IT/ADV; APP-CISPA; APP-EE274; APP-IEEE

완료 결과: 압축률 차이를 모델 적합도와 모델 기술 비용으로 분해한다.

실습/검증: iid/Markov/change-point 데이터에 KT·CTW·LZ를 비교하고 train/test 누출 통제.

- **I07.01** universal coding·redundancy·regret·모형족의 역할
- **I07.02** Bayesian mixture와 predictive coding
- **I07.03** Krichevsky–Trofimov estimator·Jeffreys prior
- **I07.04** normalized maximum likelihood·Shtarkov constant
- **I07.05** two-part MDL·refined MDL·stochastic complexity
- **I07.06** LZ77·LZ78·dictionary growth·universality의 조건
- **I07.07** context-tree weighting·context depth·switching
- **I07.08** finite-state compressibility와 individual sequences
- **I07.09** sequential probability assignment와 log loss
- **I07.10** MDL model selection·causal discovery 주장 검토
- **I07.11** 압축 기반 유사도·NCD의 구현 의존성
- **I07.12** Kelly·horse betting·log growth의 정보 해석: 이론 예제로 한정

### I08. 채널 부호화 정리와 유한 블록길이 (Channel theorems and finite blocklength)

선행: I02–I03, I05

주자료: CORE-UF26 L24–31; CORE-MIT-6441 Ch14–20; CORE-PW-BOOK

완료 결과: C만으로 설명할 수 없는 (n,M,epsilon)의 tradeoff를 직접부와 역정리로 비교한다.

실습/검증: BSC/BEC에서 exact small-block bounds와 normal approximation의 유효범위 비교.

- **I08.01** channel·code·decoder·average/maximal error·rate
- **I08.02** BSC·BEC·Z-channel와 capacity optimization
- **I08.03** random coding·joint typicality 직접부
- **I08.04** Fano 기반 weak converse와 strong converse
- **I08.05** information density·information spectrum
- **I08.06** Feinstein·dependence-testing achievability
- **I08.07** hypothesis-testing meta-converse
- **I08.08** channel dispersion·normal approximation
- **I08.09** error exponent·reliability function·zero-rate 영역
- **I08.10** feedback·variable length·stop feedback
- **I08.11** zero-error capacity와 graph formulations
- **I08.12** compound/arbitrarily varying/mismatched channels
- **I08.13** source–channel separation의 전제와 실패 상황
- **I08.14** URLLC·latency·reliability로 결과 해석: 시스템은 통신 연재와 연결

### I09. 구성 가능한 오류정정부호 (Constructive error-correcting codes)

선행: I06 prefix 구분, I08

주자료: CORE-MACKAY; CORE-MOSER-IT; APP-NYU; CORE-STANFORD276; APP-IEEE

완료 결과: 존재 정리와 실제 encoder/decoder 성능의 간격을 설명한다.

실습/검증: 짧은 코드의 distance·BER/BLER와 decoder complexity를 같은 noise에서 비교.

- **I09.01** Hamming distance·packing·covering·Singleton/GV bounds
- **I09.02** linear code·generator/parity-check matrix·syndrome
- **I09.03** Hamming·BCH·Reed–Solomon·finite field
- **I09.04** convolutional code·trellis·Viterbi
- **I09.05** soft likelihood·MAP·BCJR
- **I09.06** Turbo·iterative decoding·extrinsic information
- **I09.07** LDPC·Tanner graph·belief propagation
- **I09.08** density evolution·EXIT·threshold와 finite-length effect
- **I09.09** polarization·polar construction·SC/SCL
- **I09.10** spatial coupling·threshold saturation
- **I09.11** concatenation·Hadamard·list/local decoding
- **I09.12** CRC·FEC·ARQ·streaming/erasure codes의 목적 구분

### I10. Gaussian·파형·공간 채널 (Gaussian, waveform and spatial channels)

선행: I04, I08

주자료: CORE-MOSER-IT; CORE-MIT-6441 Ch17; CORE-CT06; 통신 M05–M09

완료 결과: 용량의 단위와 bandwidth/power/channel assumptions를 고정해 비교한다.

실습/검증: parallel Gaussian water filling·MIMO eigenmode allocation의 수치 최적화.

- **I10.01** AWGN의 power constraint와 Gaussian optimality
- **I10.02** real/complex channel의 1/2 계수와 단위
- **I10.03** bandlimited waveform·sampling·degrees of freedom
- **I10.04** parallel channel·water filling·KKT
- **I10.05** colored noise·ISI·spectral water filling
- **I10.06** MIMO·SVD·logdet capacity
- **I10.07** fading·CSI at transmitter/receiver
- **I10.08** ergodic/outage capacity와 delay assumptions
- **I10.09** amplitude/peak constraint·capacity-achieving input
- **I10.10** wideband/low-SNR·energy per bit
- **I10.11** interference-as-noise와 decoding strategy의 범위

### I11. 율–왜곡 이론과 양자화 (Rate–distortion theory and quantization)

선행: I03–I04, I06, I08 기본

주자료: CORE-UF26 L36–39; CORE-MOSER-ADV; CORE-PW-BOOK; APP-QUANT

완료 결과: 표현률과 distortion metric을 지정하고 이론 하한·실제 구현을 비교한다.

실습/검증: binary/Gaussian R(D), Blahut–Arimoto, scalar/vector quantizer를 구현.

- **I11.01** distortion measure·test channel·R(D) 정의
- **I11.02** convexity·monotonicity·Lagrangian·KKT
- **I11.03** binary Hamming R(D)와 조건부 경계
- **I11.04** Gaussian squared-error R(D)
- **I11.05** rate–distortion theorem 직접부·역정리
- **I11.06** Blahut–Arimoto와 수렴/수치 안정성
- **I11.07** scalar uniform/nonuniform·Lloyd–Max
- **I11.08** high-rate approximation·6 dB/bit의 가정
- **I11.09** dither·quantization noise model의 유효조건
- **I11.10** vector/lattice quantization·covering·shaping
- **I11.11** non-iid/non-MSE distortion·reverse water filling
- **I11.12** successive refinement·multiple descriptions
- **I11.13** finite-blocklength lossy coding·excess distortion
- **I11.14** joint source-channel coding와 task-oriented distortion

### I12. 다중 사용자·네트워크 정보이론 (Multiterminal and network information theory)

선행: I05, I08, I11

주자료: CORE-MOSER-ADV; APP-NETWORK; CORE-UF26 bonus(링크중복주의)

완료 결과: capacity/rate region의 안쪽·바깥쪽 bound와 미해결 영역을 구분한다.

실습/검증: two-source Slepian–Wolf와 Gaussian MAC region을 계산하고 corner time sharing 비교.

- **I12.01** Slepian–Wolf·binning·correlated sources
- **I12.02** Wyner–Ziv·side information와 decoder-only 조건
- **I12.03** source coding with a helper·common information
- **I12.04** MAC capacity region·successive/joint decoding
- **I12.05** broadcast channel·degraded cases·superposition
- **I12.06** interference channel·strong/weak·Han–Kobayashi 입문
- **I12.07** relay·decode/compress forward·cut-set bounds
- **I12.08** Gel’fand–Pinsker·dirty-paper coding
- **I12.09** network coding·linear network coding·multicast
- **I12.10** multiterminal lossy coding·CEO problem
- **I12.11** network equivalence·separation의 제한
- **I12.12** distributed hypothesis testing·communication constraints
- **I12.13** unsourced/random access·massive connectivity: 전용 튜토리얼 확보

### I13. 비밀성·프라이버시·무작위성 (Secrecy, privacy and randomness)

선행: I03, I08, I12 선택

주자료: CORE-MOSER-ADV; APP-DUCHI; APP-NYU; APP-IEEE

완료 결과: 계산 안전성·정보이론적 비밀성·DP를 서로 다른 threat model로 정의한다.

실습/검증: binary wiretap·privacy–utility·randomized response를 작게 재현.

- **I13.01** perfect secrecy·one-time pad·key entropy
- **I13.02** weak/strong/semantic secrecy의 정의
- **I13.03** wiretap capacity·resolvability·soft covering
- **I13.04** secret-key agreement·public discussion
- **I13.05** min-entropy·smooth entropy·guessing probability
- **I13.06** randomness extractor·leftover hash lemma
- **I13.07** computational entropy·pseudoentropy와 암호학
- **I13.08** differential privacy·neighboring data·composition
- **I13.09** local DP·estimation lower bounds
- **I13.10** Rényi DP·privacy accounting와 정보량
- **I13.11** membership/attribute inference와 leakage metrics
- **I13.12** privacy funnel·utility distortion·신뢰 경계

### I14. 가설검정·추정·통계적 결정 (Testing, estimation and statistical decisions)

선행: I03–I05

주자료: APP-DUCHI; CORE-MIT-6441 Ch10–13; CORE-MOSER-ADV; APP-RPI

완료 결과: 주어진 표본수에서 achievable error와 impossibility를 같은 risk로 비교한다.

실습/검증: 두 Gaussian 가설의 exact Bayes error·Chernoff/Stein·Le Cam lower bound.

- **I14.01** Neyman–Pearson·likelihood ratio·ROC와 constraint
- **I14.02** Stein·Chernoff·Hoeffding regimes
- **I14.03** sequential probability ratio test·stopping cost
- **I14.04** statistical experiment·sufficiency·Blackwell ordering
- **I14.05** decision rule·loss·Bayes risk·minimax risk
- **I14.06** Le Cam two-point·Assouad hypercube
- **I14.07** Fano packing·metric entropy·minimax lower bound
- **I14.08** Hammersley–Chapman–Robbins·Bayesian CRB
- **I14.09** high-dimensional/nonparametric estimation·rate
- **I14.10** distributed/quantized estimation·communication bottleneck
- **I14.11** proper scoring rule·Bayes envelope·generalized entropy
- **I14.12** calibration·refinement·Bregman divergence
- **I14.13** misspecification·robust tests·contamination model

### I15. 학습이론·일반화·적응적 분석 (Learning, generalization and adaptive analysis)

선행: I03, I07, I14

주자료: APP-DUCHI; CORE-PW-BOOK; CORE-MIT-67480; APP-RPI

완료 결과: 정보량 기반 bound에서 데이터·알고리즘·출력의 확률법칙을 명시한다.

실습/검증: 알고리즘 랜덤성·샘플수별 bound-vs-gap, 데이터 재사용과 holdout 실험.

- **I15.01** ERM·population/empirical risk·generalization gap
- **I15.02** mutual-information generalization bounds
- **I15.03** conditional MI·supersample construction
- **I15.04** PAC-Bayes: prior/posterior·change-of-measure
- **I15.05** unbounded loss·sub-Gaussian/sub-exponential 조건
- **I15.06** algorithmic stability와 information bounds의 차이
- **I15.07** adaptive data analysis·reusable holdout·selection bias
- **I15.08** online learning·log-loss regret·multiplicative weights
- **I15.09** information ratio·bandit exploration
- **I15.10** rate–distortion view of generalization·compressibility
- **I15.11** distribution shift·robustness·DRO와 divergence balls
- **I15.12** bound가 vacuous한 경우와 실험적 검증의 한계

### I16. 표현 학습·생성 모델의 정보 관점 (Representations and generative models)

선행: I03–I04, I11, I15 선택

주자료: APP-CISPA; APP-IEEE-GEN; CORE-MIT-67480; APP-CAM-IEI

완료 결과: 목적함수의 정보 해석과 실제 학습/추정 가능한 surrogate를 분리한다.

실습/검증: Gaussian IB, synthetic contrastive learning, VAE rate/distortion decomposition.

- **I16.01** information bottleneck·sufficiency vs compression
- **I16.02** Gaussian IB·phase transitions·tradeoff
- **I16.03** variational IB·estimation와 deterministic network pitfalls
- **I16.04** ELBO·variational inference·KL decomposition
- **I16.05** VAE·bits-back coding·posterior collapse
- **I16.06** contrastive prediction·InfoNCE와 lower bound conditions
- **I16.07** negative sampling·finite batch·MI saturation
- **I16.08** f-GAN·variational f-divergence와 discriminator
- **I16.09** normalizing flow·change of variables·exact likelihood
- **I16.10** diffusion·score matching·information along noise paths
- **I16.11** representation geometry와 task-relevant information
- **I16.12** graph/vision/multimodal application과 GNN/Modern AI 연재 연결

### I17. 언어 모델·토큰화·저비트 계산 (Language models, tokenization and low-bit computation)

선행: I06–I07, I11, I16 기본

주자료: APP-QUANT; APP-LM-COMP; APP-EE274; APP-QMM26

완료 결과: tokenization·확률 모델·entropy coding·weight quantization을 별개의 실험으로 측정한다.

실습/검증: 고정 코퍼스에서 bits/byte·perplexity·실제 압축 크기, 양자화 output error를 비교.

- **I17.01** autoregressive factorization·NLL·cross-entropy
- **I17.02** perplexity·bits/token·bits/byte·tokenizer-normalized 비교
- **I17.03** language modeling as compression·coder overhead
- **I17.04** BPE·unigram·byte-level·vocabulary/sequence tradeoff
- **I17.05** context length·long-range dependence·coding gain
- **I17.06** text와 non-text tokenization의 목표 차이
- **I17.07** VQ-VAE/VQGAN·codebook·STE·commitment loss
- **I17.08** finite scalar quantization·codebook collapse
- **I17.09** weights-only quantization·Hessian-weighted distortion
- **I17.10** GPTQ·LDLQ/QuIP·rotation·correlation
- **I17.11** weights-and-activations·matrix multiplication RD
- **I17.12** FP4/MXFP4·scale metadata·outlier tradeoff
- **I17.13** KV cache·throughput·memory 측정: 통신/온디바이스와 경계
- **I17.14** 2026 high-rate quantized matmul 초고: 가정·재현·baseline

### I18. 영상·음성·지각을 위한 압축 (Visual, audio and perceptual compression)

선행: I06, I10–I11, I16

주자료: APP-EE274; APP-COMPRESSAI; APP-SIMPLEITK; CORE-CAM20(접근대기)

완료 결과: 비트율·픽셀 왜곡·지각·downstream task 성능을 별도 축으로 비교한다.

실습/검증: 같은 이미지셋/bitrate에서 MSE·PSNR·perceptual/pose task 성능을 분리 측정.

- **I18.01** transform coding·DCT·wavelet·bit allocation
- **I18.02** predictive coding·motion compensation·temporal redundancy
- **I18.03** entropy models·hyperprior·autoregressive context
- **I18.04** learned image compression·end-to-end RD
- **I18.05** learned video/audio codecs·temporal context·latency
- **I18.06** rate–distortion–perception tradeoff
- **I18.07** task-aware/semantic compression의 task·distortion 정의
- **I18.08** MI-based multimodal image registration
- **I18.09** quantization·sampling·interpolation이 MI 추정에 미치는 영향
- **I18.10** sensor/feature transmission·feature compression
- **I18.11** H.265/AV1 전송 스택은 통신 M16–M19로 연결
- **I18.12** compression benchmark의 dataset shift·side-information accounting

### I19. 센서 융합·능동 지각·정보 기반 제어 (Sensor fusion, active perception and control)

선행: I19.01–.06은 I04·I14·I22 기초; .10/.12는 I08·I10·I11; .11은 I20.06; synergy 해석에서만 I20.01–.03 추가

주자료: APP-SUBMOD; APP-ROBOT; APP-DUCHI; 통신/Robot Learning 기존 글

완료 결과: 추가 관측의 정보 이득과 안전 제약을 함께 정의한 작은 센서 선택 실험을 재현한다.

실습/검증: 복제/독립/상관된 카메라 관측과 가림 조건에서 entropy reduction·pose error·coverage를 비교.

- **I19.01** Gaussian posterior·precision/information filter
- **I19.02** correlated sensors·double counting·covariance intersection
- **I19.03** mutual information·expected information gain·Bayesian design
- **I19.04** D/A/E-optimal design의 목적함수 차이
- **I19.05** submodularity·greedy guarantee·conditional independence 조건
- **I19.06** sensor placement·field of view·occlusion·cost constraints
- **I19.07** active perception·viewpoint planning·POMDP belief
- **I19.08** SLAM information matrices·gauge freedom·singularity
- **I19.09** event-triggered sensing·communication constrained estimation
- **I19.10** data-rate theorem·stabilization·channel assumptions
- **I19.11** directed information·feedback control·causal conditioning
- **I19.12** rate–distortion/control cost·task relevance
- **I19.13** HRI 실험: entropy 감소와 SSM 보호거리·오류상한을 별도 검증
- **I19.14** 관측 freshness·missingness·asynchrony·distribution shift

### I20. 다변량 정보·시계열·인과성 (Multivariate information, time series and causality)

선행: I02–I05

주자료: APP-NEU; APP-JIDT; APP-INFOMEASURE; CORE-MOSER-ADV; CORE-STONE22

완료 결과: pairwise dependence, conditional influence, intervention을 서로 다른 주장으로 기록한다.

실습/검증: 공통원인·복제·XOR·delayed chain에서 TE/PID 추정의 오해를 재현.

- **I20.01** total correlation·dual total correlation
- **I20.02** interaction/co-information의 부호와 XOR
- **I20.03** partial information decomposition·redundancy·synergy·nonuniqueness
- **I20.04** active information storage·entropy rate·predictive information
- **I20.05** transfer entropy·conditional MI·history embedding
- **I20.06** directed information·causal conditioning
- **I20.07** Gaussian TE와 Granger causality의 동치 조건
- **I20.08** confounding·common drive·sampling rate·nonstationarity
- **I20.09** causal graph·conditional independence·intervention
- **I20.10** information decomposition의 estimator dependence
- **I20.11** causal discovery with MDL/independent mechanisms의 범위
- **I20.12** neural/robot time series 해석에서 causal claim 검증

### I21. 알고리즘·정보복잡도·조합론 (Algorithms, information complexity and combinatorics)

선행: I03, I07–I09

주자료: APP-NYU; CORE-MACKAY; CORE-PW-BOOK

완료 결과: communication cost와 information cost를 구분하고 문제의 하한을 구성한다.

실습/검증: equality/disjointness protocols·randomized hashing·small combinatorial bounds.

- **I21.01** entropy method in counting·Shearer-type inequalities
- **I21.02** communication complexity·deterministic/randomized protocols
- **I21.03** internal/external information cost·transcript
- **I21.04** direct sum·direct product·amortized communication
- **I21.05** interactive compression·amortized communication과 internal information cost: 분포·오류 조건
- **I21.06** streaming/data structure lower bounds
- **I21.07** Kolmogorov complexity·invariance·uncomputability
- **I21.08** algorithmic probability·MDL와의 차이
- **I21.09** randomness extraction·hardness amplification(비밀성 정의는 I13)
- **I21.10** Lovász Local Lemma·entropy compression
- **I21.11** noisy computation·reliable circuits
- **I21.12** query complexity·group testing·adaptive measurements

### I22. 정보량 추정과 재현 가능한 계산 (Estimating information and reproducible computation)

선행: I02–I04, I14 기초

주자료: APP-INFOMEASURE; APP-JIDT; APP-DIT; APP-SCIPY; APP-NEU

완료 결과: 참분포의 정의와 표본으로 추정한 값의 편향·분산·불확실성을 함께 보고한다.

실습/검증: 정확값을 아는 분포에서 n·차원·bin·noise별 bias/RMSE/interval coverage 측정.

- **I22.01** plug-in entropy·finite-sample bias·unseen categories
- **I22.02** Miller–Madow·Bayesian/Dirichlet·NSB 개요
- **I22.03** histogram/binning·kernel estimation
- **I22.04** k-nearest-neighbor/KSG와 continuous MI
- **I22.05** mixed discrete–continuous·ties·zero probabilities
- **I22.06** Gaussian parametric estimator·model mismatch
- **I22.07** neural MI variational estimators·train/test split
- **I22.08** permutation/surrogate tests·temporal dependence
- **I22.09** bootstrap·confidence interval·multiple comparisons
- **I22.10** log-domain arithmetic·underflow·normalization·smoothing
- **I22.11** dit·infomeasure·JIDT·SciPy의 정의/단위 대응
- **I22.12** code/data/environment/seed/version와 실패 재현 보고
- **I22.13** distribution-free MI estimation 한계·sample complexity·고차원에서의 불가능성

### I23. 양자 정보이론 (Quantum information theory)

선행: I01 선형대수, I03, I08·I11

주자료: APP-PRESKILL; APP-QIS3; APP-QUANTUM

완료 결과: 고전 결과를 양자 상태에 그대로 적용할 수 없는 지점을 정확한 정리로 설명한다.

실습/검증: qubit density matrices에서 entropy·relative entropy·conditional entropy를 검산.

- **I23.01** density operator·measurement·quantum channel
- **I23.02** von Neumann entropy·classical limit
- **I23.03** quantum relative entropy·DPI
- **I23.04** strong subadditivity·negative conditional entropy
- **I23.05** Holevo bound·accessible information
- **I23.06** Schumacher compression
- **I23.07** entanglement·purification·resource accounting
- **I23.08** classical/quantum/private channel capacities
- **I23.09** coherent information·regularization·superadditivity
- **I23.10** entanglement-assisted capacity
- **I23.11** decoupling·one-shot/smooth entropy
- **I23.12** quantum error correction·stabilizer codes
- **I23.13** quantum hypothesis testing·quantum RD: 심화 원문 확보

### I24. 물리·에너지·생명·신경계 (Physics, energy, biological and neural information)

선행: I03–I05, I20

주자료: APP-CAM-IEI; CORE-STONE22; CORE-CAM20; APP-IEEE

완료 결과: Shannon entropy, thermodynamic entropy, causal/mechanistic explanation의 연결 조건을 제시한다.

실습/검증: MaxEnt distribution·neural spike train synthetic model·energy/info units를 비교.

- **I24.01** Shannon/Boltzmann/Gibbs entropy의 단위와 coarse graining
- **I24.02** MaxEnt·partition function·free energy
- **I24.03** Landauer bound·erasure·reversible computation
- **I24.04** Maxwell demon·feedback·measurement cost
- **I24.05** stochastic thermodynamics와 information flow
- **I24.06** energy-constrained learning·natural gradient·IEI 강의 연결
- **I24.07** efficient coding·neural response·stimulus information
- **I24.08** population code·redundancy/synergy·noise correlation
- **I24.09** genomic/DNA storage·nanopore channels·sequence constraints
- **I24.10** biological signaling·adaptation·information bounds
- **I24.11** astrophysics·pattern recognition 응용: 전용 원문 확보
- **I24.12** 물리 법칙과 ML 비유를 혼동하지 않는 사례 검토

### I25. 저장·검색·분산 계산의 정보 한계 (Storage, retrieval and distributed computation)

선행: I08–I09, I12–I13, I21

주자료: CORE-UF26 syllabus(개별강의미확보); APP-IEEE; APP-NYU; APP-CISPA

완료 결과: 통신량·저장량·복구/검색 프라이버시를 별도 비용으로 정의한다.

실습/검증: 작은 erasure storage·coded caching·gradient coding toy problem의 비용 비교.

- **I25.01** distributed storage·erasure recovery·repair bandwidth
- **I25.02** regenerating codes·storage-bandwidth tradeoff
- **I25.03** locally repairable codes·failure model
- **I25.04** coded caching·side information·index coding
- **I25.05** private information retrieval·capacity·collusion assumptions
- **I25.06** distributed computing·stragglers·gradient coding
- **I25.07** communication-efficient distributed learning·quantized gradients
- **I25.08** federated inference·distributed sufficient statistics
- **I25.09** database/information retrieval·MDL·pattern selection
- **I25.10** data acquisition·active learning·query budget
- **I25.11** 네트워크 실행/메시징/장애복구는 통신 연재 정본으로 연결

### I26. 종합 프로젝트와 연구 읽기 (Integrative projects and research reading)

선행: 각 프로젝트가 사용하는 I단원만 선행

주자료: 전체 등록부; 프로젝트별 최신 primary source를 추가 고정

완료 결과: 원본 명제에서 구현·실험·반례·한계까지 추적 가능한 연구 기록을 만든다.

실습/검증: 최소 baseline·ablation·가정이 깨지는 조건·재현 기록을 포함하는 선택 프로젝트.

- **I26.01** 프로젝트 A: 작은 압축기에서 실제 bits와 cross-entropy의 차이
- **I26.02** 프로젝트 B: short-block communications·latency/reliability
- **I26.03** 프로젝트 C: learned image/feature compression과 pose error
- **I26.04** 프로젝트 D: 4-camera selection·correlation·occlusion·freshness
- **I26.05** 프로젝트 E: LLM tokenizer·weight/activation quantization
- **I26.06** 프로젝트 F: finite-sample MI/TE 추정에서 실패를 먼저 재현
- **I26.07** 프로젝트 G: private distributed estimation·utility cost
- **I26.08** 프로젝트 H: classical–quantum entropy와 작은 channel 비교
- **I26.09** 연구 읽기: theorem assumptions·novelty·negative results·review/preprint 구분
- **I26.10** 새 자료 수용: 기존 정본과의 delta를 확인하고 학습단위/출처 ledger 갱신

## 4. 개념의 정본 담당과 기존 연재의 경계

| 개념 | 정본 담당 | 다른 단원/연재에서 추가하는 내용 |
|---|---|---|
| 자기정보·엔트로피·MI | I01–I02 | 관측 모델과 conditioning이 바뀌는 부분. 정의를 새로 쓰지 않는다. |
| KL·f/Rényi·DPI·Fano | I03 | I14의 가설 구성·I15의 학습알고리즘·I13의 threat model |
| Fisher·CRB·정보기하 | I04 | I14의 통계적 결정·I19의 실험 설계·I23의 quantum Fisher |
| 과정·전형성·대편차 | I05 | I08의 부호화 증명·I14의 검정 error exponent |
| 접두부호·실제 entropy coder | I06 | I17·I18에서 모델/손실/데이터 형식만 새로 적용 |
| 범용 예측·MDL | I07 | I20.11에서 causal identification의 추가 가정; I21은 계산불가능성 |
| channel capacity·finite blocklength | I08 | I10의 waveform constraint·I12의 multi-terminal·I25의 저장/계산 문제 |
| constructive coding | I09 | 통신 M04는 링크 구현/지연/BER와 ARQ의 비교 |
| rate–distortion·quantizer 수학 | I11 | I17의 MatMul 목적·I18의 지각/영상·I19의 control cost |
| 네트워크 정보이론 | I12 | 통신의 topology/protocol 설명과 구분하여 achievable region/converse를 담당 |
| privacy·secrecy | I13 | 기존 보안 연재는 시스템·프로토콜·실제 위협. 정보이론적 보장과 계산적 보장을 혼동하지 않는다. |
| Le Cam·Assouad·minimax·distributed estimation 하한 | I14 | I25.08은 구현 가능한 분산 추정 프로토콜과 통신/계산 비용 |
| 일반화·PAC-Bayes·적응적 분석 | I15 | AI Benchmark는 평가 설계·오염·통계 보고, 이 연재는 이론 조건과 유도 |
| IB·ELBO·InfoNCE·bits-back | I16 | GNN·Modern AI는 모델 구조/학습 과제. 여기서는 목적함수의 정보 해석과 추정 한계 |
| directed information 정의·chain rule | I20.06 | I19.11은 피드백 제어의 rate lower bound·안정화 조건 |
| 센서 선택·submodularity | I19 | GCN은 graph message passing, CV는 pose/registration geometry, 로봇학습은 policy/value |
| TE·PID·정보 네트워크 추론 | I20 | I22는 estimator bias·검정; graph adjacency를 causal intervention으로 확대하지 않는다. |
| information complexity·Kolmogorov | I21 | I07의 practical MDL 및 압축기 수치를 최단프로그램의 정확값으로 쓰지 않는다. |
| 모든 정보량의 통계 추정 | I22 | 응용에서는 적절한 estimator/검정/표본량을 선택하고 새로운 데이터 조건을 보고 |

### 기존 통신 설계에 대한 정합 결정

`docs/communication/series-design.md` M03–M04의 기존 학습 목표는 유지한다. **정의·완전한 증명·일반 조건·반례의 정본을 정보이론 I01–I13으로 연결**하고, 통신에서는 링크·지연·부호율·코덱·실측의 새로운 문제를 다룬다. 이미 공개된 통신 001/002에는 이론 증명 본문이 없어 기존 글을 삭제하거나 다시 쓰지 않는다. 향후 M03/M04에서 정보이론 글이 아직 공개되지 않았다면 필요한 최소 소개를 제공하고 예정 정본을 명시한다. 미공개 URL로 독자를 보내지 않는다.

GNN 설계의 self-supervision/autoencoder 단원, AI Benchmark의 uncertainty·calibration 단원, 기존 robot learning 글도 같은 방식으로 연결한다. 모델 아키텍처나 benchmark 순위를 본 연재에서 반복해 소개할 이유가 있을 때는 **새 정보 제약 또는 새 정리**를 먼저 적는다.

## 5. 원본 등록부 — 2026-12-04 확인

### 확인 상태를 읽는 법

| 필드/상태 | 뜻 |
|---|---|
| `P / page-read` | 공식 강의·저자·학회·프로젝트 HTML 본문과 링크 확인 |
| `D / file-inspected` | 특정 PDF/파일의 형식·표지·목차 또는 지정 범위 확인. 완독 아님 |
| `V / video-link` | 공식 영상 링크 확인. 재생·자막·시간대 검증 아님 |
| `L / linked-only` | 공식 링크 존재, 파일 본체는 접근 실패 또는 미열람 |
| `S / search-only` | 검색 색인만 확인. 근거 주장에 쓰기 전 원문 확보 |
| `prior-candidate` | 앞선 대화에서 추천한 후보를 보존. 이번 원문 확인 없음 |
| `restricted` | Canvas/Moodle/로그인/교수용 권한 등의 제한. 우회하지 않음 |
| 재게시 조건 | 열람/다운로드 상태와 독립된 필드. 미표시를 자유 재배포로 해석하지 않음 |

자료 ID를 단원에 연결한 것은 **집필할 때 반드시 대조할 참고 원본**으로 등록한 것이다. 모든 파일·영상 전체를 이미 확인했다는 뜻이 아니다. PPTX/PPT, PDF 강의 슬라이드, PDF 교재, HTML 슬라이드, 필기 노트, 영상, 코드의 형식을 그대로 기록한다.

### 5.1. 앞선 추천의 정정과 판본 고정

1. MIT 6.7480 Fall2025는 공개 syllabus가 핵심이며 녹화·교재는 수강생/제한 공유다. 공개 영상 완비 강의로 소개하지 않는다.
2. Stanford EE276 2025–26 영상은 Canvas/Panopto다. 공개 intro PDF와 과거 공개 노트는 별도 자료다.
3. Cambridge 2026–27 Information Theory는 자료 페이지가 Moodle로 연결된다. 새 PDF를 확보했다고 쓰지 않는다.
4. Polyanskiy–Wu 정식판은 2025, 748쪽. 저자 초고는 730 PDF pages·2024-08-16 빌드로 구분한다. 출판사의 날짜와 이전 검색 색인이 달라 일 단위 출판일을 고정하지 않는다. 초고는 개인 사용 조건이며 재배포/파생물 허가로 쓰지 않는다.
5. Stone CC BY-NC 4.0은 공개 1판 그림에 관한 안내다. 2판 신규 그림까지 확대하지 않는다. CISPA의 PPTX는 강의 본문이 아니라 발표 템플릿이다.
6. UF의 40은 정규 39회+보너스 1회의 **목록**이다. L27/L28, HW5/bonus처럼 중복 영상 링크가 있어 40개 독립 녹화를 모두 검증했다고 쓰지 않는다.
7. Duchi 실제 PDF 표지는 *Statistics and Information Theory*, 2025-11-18, 711 PDF pages. 소개 페이지의 출판예정 교재명 및 미검증 2027 발행일과 구분한다.
8. EE274 2025–26 자료는 2023–24 녹화도 사용한다. MIT QIS3 Fall2026은 1–4강 scribed notes가 2024 판본이다. 영상·PDF·수업 학기를 독립 기록한다.
9. [Alajaji–Chen 2판](https://link.springer.com/book/9789819215485)은 현재 2027년 예정/예약 안내다(표제 Jan2027, 배송예정 2027-02-08). **2026-12-04 현재 발매·본문 열람 완료 자료가 아니다.**
10. Polyanskiy 2026 보충 PDF의 실제 제목은 *High-Rate Quantized Matrix Multiplication I*, arXiv:2601.17187v2(2026-05-13). 강의페이지의 링크 설명을 정식 제목으로 복사하지 않는다.

### 5.2. 핵심 강의와 교재

| ID | 출처·확인된 시점 | 실제 공개 형식·확인 수준 | 고유한 기여·담당 주제 | 원본·접근·재사용 조건 |
|---|---|---|---|---|
| CORE-PW-BOOK | Polyanskiy & Wu, *Information Theory: From Coding to Learning*, CUP 2025 | publisher 본문 열람; 정식 748p; 저자 초고 730p PDF 열람 | finite blocklength 중심 source/channel coding; 통계적 학습·고차원 통계까지 연결 | [출판사](https://www.cambridge.org/highereducation/books/information-theory/CFF2F02ED54398148B7D8AA26E55B2BC), [저자 목록/조건](https://people.lids.mit.edu/yp/homepage/papers.shtml), [초고](https://people.lids.mit.edu/yp/homepage/data/itbook-export.pdf). 초고 personal-use-only. |
| CORE-MIT-67480 | MIT 6.7480, Fall 2025, Yury Polyanskiy | syllabus HTML 열람. 녹화/교재 내부 공유 | Fisher information, f-divergences, convex duality, hypothesis testing, SDPI; PAC-Bayes/GAN/LLM tokenization·quantization에 대한 학습 목표 | [강의](https://people.lids.mit.edu/yp/homepage/6_7480.html). 강의계획만 공개. |
| CORE-MIT-6441 | MIT OCW 6.441, Spring 2016, Polyanskiy/Wu | 전체·장별 PDF, 과제/시험 메뉴. Chapter 1 PDF 13p 다운로드 및 첫 부분 확인 | 측도·통계량·연속성·Donsker–Varadhan·minimax·lattice·nonasymptotic 등 대학원 증명 기반 | [목록](https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/pages/lecture-notes/), [Ch1 직접 PDF](https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/2243edffb30f57181ed97dcb77691580_MIT6_441S16_chapter_1.pdf). OCW footer CC BY-NC-SA 4.0; 개별 제3자 자료 예외 확인. |
| CORE-UF26 | University of Florida EEL6532, Mingyue Ji, Spring 2026 | 공식 40회 목록, Dropbox PDF, YouTube 링크. Lecture 2 PDF 5p 다운로드/전 페이지 텍스트 확인 | 표준 강의 순서와 원본 슬라이드 연결: entropy→inequalities→AEP→lossless→capacity→continuous→rate-distortion; 과제 풀이 | [강의](https://faculty.eng.ufl.edu/mingyueji/teaching/eel6532-information-theory-spring-2026/), [L2 PDF](https://www.dropbox.com/scl/fi/0og1mw6ulg0poakugjqh1/EEL_6532_Lec_2_slides.pdf?dl=1&rlkey=c7m7i1ia4vz4arfie973j3j4o), [L2 YouTube](https://www.youtube.com/watch?v=I0Nk7zBmXTQ). 영상 재생·자막 미검증; 공개 재배포 허가 미표시. |
| CORE-NTU21 | NTU Information Theory and Coding Techniques, 109-2 (=2021 spring) | 검색엔진의 공식 페이지 색인에서 PPTX/MP4/PDF 파일명 확인. 실접속 HTTP503 | 원본 PPTX 후보; arithmetic coding parallelization, LZ와 ML, compression/security/ML 통합 | [공식 목록](https://graphics.cmlab.csie.ntu.edu.tw/~itct/109-2_index.php). 개별 링크/바이트·권리 미확인, 집필 필수 원본으로 선확정하지 않음. |
| CORE-MACKAY | David MacKay, *Information Theory, Inference, and Learning Algorithms*, 2003; 제공 PDF 4th printing 2005 | 공식 전체 PDF/EPUB·장별 PDF·코드·교사용 그림. Ch2 PDF 19p 다운로드 | 확률·베이지안 추론·압축·오류정정·Monte Carlo·신경망의 통합; intuition 및 계산 예제 | [책](https://www.inference.org.uk/mackay/itila/book.html), [장별](https://www.inference.org.uk/mackay/itprnn/ps/), [Ch2](https://www.inference.org.uk/mackay/itprnn/ps/22.40.pdf). CUP copyright, online reading 허용; 일반 책과 같은 저작권, 모든 페이지 재게시 허가 아님. |
| CORE-MACKAY-VIDEO | MacKay Cambridge course, 2012 촬영 | 공식 extras가 16강 촬영/영상 및 Slides 2012 링크 제공; 영상 전체 재생 미확인 | 교재를 따라가는 직관 설명/강연 보충 | [extras](https://www.inference.org.uk/mackay/itila/Extra.html), [video](https://www.inference.org.uk/mackay/itprnn/Videos.shtml), [slides](https://www.inference.org.uk/mackay/itprnn/Slides.shtml). 링크 페이지는 확인, 개별 녹화·슬라이드 파일 검증 대기. |
| CORE-STONE22 | James V. Stone, *Information Theory: A Tutorial Introduction*, 2nd ed 2022 | 목차·Ch1 PDF·Python2.7/MATLAB ZIP·그림 PPT/PDF 링크 확인; PPT Google Slides 제목 확인 | 입문 직관, 20 questions; 2판 추가 rate-distortion·transfer entropy; biology·thermodynamics | [공식](https://jamesstone.sites.sheffield.ac.uk/books/information-theory-2nd-edition), [PPT](https://docs.google.com/presentation/d/1GEE5QqNgujPeZaKsb8nPE4falmfG8Ydx/edit), [Ch1](https://drive.google.com/file/d/1m-XfDBMlt7z0GN9FpSXkceY4NwGnMB_p/view). **1판 그림만 CC BY-NC 4.0**. 코드 최신 Python 호환성 미검증. |
| CORE-MOSER-IT | Stefan M. Moser, IT 6th ed, v6.22, 2026-09-22 | 직접 PDF 606p 다운로드. 교사용 figures/tables PDF 별도 | Hartley/log 동기, compression 다양한 부호(Tunstall/Elias–Willems/finite-state), gambling, polar/convolutional, Gaussian/bandlimited | [목록](https://moser-isi.ethz.ch/scripts.html), [고정판 PDF](https://moser-isi.ethz.ch/docs/it_script_v622.pdf), [최신 alias](https://moser-isi.ethz.ch/cgi-bin/request_script.cgi?script=it). 본인학습·teaching·비상업 목적, 발췌 출처 표시 명시. |
| CORE-MOSER-ADV | Moser, *Advanced Topics in Information Theory*, 6th ed v6.5, 2025-12-18 | PDF 826p 브라우저 파싱 확인, 전체 완독 아님 | types/large deviations, information geometry, Fisher/CRB, guessing, causality, context-tree weighting, multiple description, soft covering, secrecy, network channels | [목록](https://moser-isi.ethz.ch/scripts.html), [고정 PDF](https://moser-isi.ethz.ch/docs/atit_script_v65.pdf), [최신](https://moser-isi.ethz.ch/cgi-bin/request_script.cgi?script=atit). IT와 동일한 저자 비상업·출처표시 조건. |
| CORE-CT06 | Cover & Thomas, *Elements of Information Theory*, 2nd ed July 2006, 784p | Wiley 공식 검색 색인 확인; 본문 open 실패; chapter1/sample/TOC 존재 표기 | 기준 정리·정의·증명, entropy rates, portfolio theory, network IT, hypothesis testing | [Wiley](https://www.wiley.com/en-us/Elements%2Bof%2BInformation%2BTheory%2C%2B2nd%2BEdition-p-9780471241959). 상용 교재; 전체 공개 PDF라고 쓰지 않음. |
| CORE-STANFORD276 | Stanford EE276, Winter 2025–26, Tsachy Weissman | 공개 syllabus/outline·첫 강의 PDF 39p 확인; 영상은 Canvas/Panopto | 실제 시스템 중심 소개, entropy/compression/capacity와 polar-code 강의 계획 | [강의](https://web.stanford.edu/class/ee276/), [outline](https://web.stanford.edu/class/ee276/outline.html), [2026 intro PDF](https://web.stanford.edu/class/ee276/files/lectures/ee276_introlecture_January_2026.pdf). 공개 재배포 허가 미확인. |
| CORE-CAM26 | Cambridge Information Theory, 2026–27 Michaelmas, Robert Harle | syllabus 공개; 자료는 Moodle 안내 | 기본 IT 및 과학 응용의 최신 강의 범위 대조 | [강의](https://www.cl.cam.ac.uk/teaching/2627/InfoTheory/), [자료](https://www.cl.cam.ac.uk/teaching/2627/InfoTheory/materials.html). 자료 접근 준비 대기. |
| CORE-CAM20 | Cambridge Information Theory, 2020–21, John Daugman | 공개 페이지에 16회·슬라이드1–220 범위/주제 확인; PDF/개별영상 링크 미확보 | Fourier, spectral channels, Gabor/wavelets, image compression, Kolmogorov, astrophysics/genomics, neuroscience/pattern recognition | [archive](https://www.cl.cam.ac.uk/teaching/2021/InfoTheory/materials.html). 최신 강의로 날짜 바꾸지 않음; 보충 커버리지 확보 대상. |


### 5.3. 응용·현대 확장 출처 등록부

검증일은 모두 **2026-12-04**. `page`는 공식 페이지 본문·자료 목록, `document-partial`은 표시한 문서 범위만, `video-listed`는 공식 영상 항목/링크만 확인했다는 뜻이다. 영상 재생·자막·타임스탬프와 자료 전체 정독은 별도 작업이다. `linked-unopened`는 링크만 확인했고 파일 본체 확보에 실패했다. 아래 I 번호는 **편집상 담당 범위**이며 그 범위의 원문 검토 완료를 뜻하지 않는다. 명시하지 않은 문서 hash·수식 검산·재현 실험은 미실시다.

#### APP-DUCHI — Stanford EE377 / Statistics and Information Theory (A01)

- 판본·원본: Fall 2025 [강의 계획](https://web.stanford.edu/class/ee377/syllabus.html), [교재 소개](https://web.stanford.edu/class/ee377/book.html), [PDF](https://web.stanford.edu/class/ee377/lecture-notes.pdf). 현재 PDF 표지 **Statistics and Information Theory**, John Duchi, **2025-11-18**, 711 PDF 쪽. 출판예정 소개명과 분리한다.
- 확인: `page + document-partial`; 일정/절 대응과 PDF 표지·목차 1–4 쪽. 본문 전체·2027 출판 예정은 미검증.
- 권리: 무료 공개 열람 확인. 슬라이드/교재 복제·번역 공개 라이선스 미확인.
- 고유 내용→단위: divergences/strong DPI→I03.05·.07·.10; minimax→I14.06–.07·.09; proper losses/calibration→I14.11–.12; PAC-Bayes/adaptivity/online→I15.04–.08; privacy→I13.08–.09.
- 다음: PDF§§6.1–6.3, Ch.8–10,14–15,17 의 해당 본문·정리 가정과 인쇄/PDF 번호를 고정한다. 기본 KL 정의 반복 대신 bound 의 확률모형을 추가한다.

#### APP-CISPA — Information-Theoretic Machine Learning WS24 (A02)

- 판본·원본: [CISPA 강의](https://vreeken.groups.cispa.de/edu/itml24/), 2024 시작·다음해 1–3 월 일정. 개별 [causality PDF](https://vreeken.groups.cispa.de/edu/itml24/slides/11_causality.pdf).
- 확인: `page`; 강의별 PDF 목록과 읽기 자료 대응. causality PDF 는 `linked-unopened`. PPTX 는 **발표 템플릿**이며 강의 본문 PPTX 가 아니다. 일부 읽기 자료는 인증 필요.
- 권리: 개별 강의/읽기 자료 재게시 조건 미확인. 인증자료를 공개자료로 간주하지 않는다.
- 고유 내용→단위: MDL/NML/prequential→I07.04–.05·.09; model selection/NCD→I07.10–.11; Kolmogorov/Solomonoff→I21.07–.08; algorithmic causality→I20.11.
- 다음: 11/19 Description,11/26 Coding,1/9 Prediction,1/23 Causation PDF 를 확보하고 페이지별 읽기 범위를 정한다. 실제 압축 길이를 Kolmogorov complexity 의 정확값으로 표시하지 않는다.

#### APP-QUANT — Quantization and Tokenization in AI (A03 강의)

- 판본·원본: Polyanskiy, Princeton ML School **2025**, [공식 페이지](https://people.lids.mit.edu/yp/homepage/quant_course.shtml). handwritten notes: [L1 scalar,15 쪽](https://people.lids.mit.edu/yp/homepage/data/2025_quant/L01.Intro_ScalarQuant.pdf), [L2 VQ,15 쪽](https://people.lids.mit.edu/yp/homepage/data/2025_quant/L02.Vector_Quantization.pdf), [L3 VQ II,8 쪽](https://people.lids.mit.edu/yp/homepage/data/2025_quant/L03.Vector_Quant_Asymp.pdf), [L4 MatMul,20 쪽](https://people.lids.mit.edu/yp/homepage/data/2025_quant/L04.Quant%20For%20MatMul.pdf).
- 확인: `page + document-partial`; 강의 목차와 네 PDF 형식/쪽수, L2 일부 추출문. 필기 수식 전범위 미독해. 저자도 미정리 노트라고 명시.
- 권리: 노트의 공개 복제·번역 조건 미확인.
- 고유 내용→단위: scalar/high-rate/dither→I11.07–.09; VQ/non-MSE→I11.10–.11; tokenization/VQ-VAE→I17.06–.08; GPTQ/LDLQ/MatMul/FP4→I17.09–.12.
- 다음: 각 PDF 를 화면으로 읽어 표지·전환 포함 페이지 ledger 작성. 2026 초고는 APP-QMM26 으로 별도 관리한다.

#### APP-QMM26 — High-Rate Quantized Matrix Multiplication I (A03 보충)

- 판본·원본: Ordentlich/Polyanskiy, **arXiv:2601.17187v2, 2026-05-13**, [저자 PDF](https://people.lids.mit.edu/yp/homepage/data/2026_quant_survey.pdf), 12 쪽. APP-QUANT 페이지의 링크 설명과 **실제 논문 제목이 다르다**.
- 확인: `document-partial`; PDF1–2 쪽 제목·초록·서론·고율 가정. 후반 정리/실험·심사 출판상태 미확인.
- 권리: 저자 공개 초고. 해당 버전의 재사용 라이선스 미확인.
- 고유 내용→단위: generic weight + activation MatMul 와 calibration-dependent weights-only 의 분리→I17.11; INT/FP/microscaling 비용→I17.12; high-rate 근사와 baseline→I17.14.
- 다음: §II–III 의 bound·heuristic·실험을 분리하고 reference[2]의 PartII 는 신규 원문으로 확보한다. high-rate 결과를 극저비트의 정확한 정리로 확대하지 않는다.

#### APP-EE274 — Stanford Data Compression (A04)

- 판본·원본: [Fall 2025–26 강의 목록](https://stanforddatacompressionclass.github.io/Fall25/lectures/), [공개 노트](https://stanforddatacompressionclass.github.io/notes/). 주요 연결영상은 **2023–24**;2025 W6·W7 자체 녹화링크도 존재.
- 확인: `page + video-listed`; 회차/슬라이드/코드/영상 목록. 파일 전체·실행·영상내용 미검증.
- 권리: 강의 그림·영상·코드의 라이선스를 각각 확인해야 하며 일괄 재게시 허가 미확인.
- 고유 내용→단위: Huffman/ANS/실파일 overhead→I06.04·.06–.07·.12; LZ/context→I07.06–.07·.09; LLM compression→I17.03·.05; image/audio/video→I18.01–.06·.12.
- 다음: 2025 W3–W6·W9 와 2023 L6–10,L14–18 을 필요한 페이지·영상구간별로 대조한다. W6 OpenZL 는 I06.12 구현사례로 포함하되 새 알고리즘 단위가 필요하면 추가한다.

#### APP-COMPRESSAI — Neural Compression 리뷰·구현 묶음 (A05)

- 판본·원본: [Yang–Mandt–Theis 저자 페이지](https://theis.io/publications/34/), *An Introduction to Neural Data Compression*, **2023**, FnT 15(2):113–200; [PDF 후보](https://yiboyang.com/files/intro_to_neural_compression.pdf). [CompressAI 공식 튜토리얼](https://interdigitalinc.github.io/CompressAI/tutorials/tutorial_train.html). [ISIT 2025 Neural Compression](https://2025.ieee-isit.org/tutorials),2025-06-22.
- 확인: `page`; 리뷰 서지·PDF 링크, 튜토리얼 training/CDF-update/entropy-coding 설명, 학회 주제. 리뷰 PDF 와학회슬라이드는 미열람.
- 권리: 코드 공식 저장소의 **BSD 3-Clause Clear** 표기 확인. 리뷰·슬라이드·가중치까지 같은 조건으로 간주하지 않는다.
- 고유 내용→단위: bits-back→I16.05; entropy model/learned RD/perception/task distortion→I18.03–.07; 이론 rate 와실제 bitstream 차이→I18.12·I26.03.
- 다음: 리뷰§3.6(task-oriented) 포함 관련 본문, EE2742023L16/2025W9, 사용 모델의 license/version 을 고정하고 실제 부호 길이를 측정한다.

#### APP-LM-COMP — Language Modeling Is Compression (A06)

- 판본·원본: [DeepMind 공식](https://deepmind.google/research/publications/39768/), **2024-05-07**, ICLR2024; [학회 원문](https://proceedings.iclr.cc/paper_files/paper/2024/hash/3cbf627fa24fb6cb576e04e689b9428b-Abstract-Conference.html), [저자 코드](https://github.com/google-deepmind/language_modeling_is_compression).
- 확인: 연구소 `page`; 학회·코드는 검색결과/링크만. 강의 기반은 APP-EE274의 2023 L9 슬라이드·영상 목록 확인.
- 권리: 논문·코드·이미지 라이선스 본문 미확인.
- 고유 내용→단위: autoregressive probability 와 coding→I17.01·.03; tokenizer 공통단위→I17.02; context gain→I17.05; 실제 크기 검증→I26.01·.05.
- 다음: 논문 실험설정·AppendixB 와 arithmetic-coding 구현, L9 영상구간을 확인한다. tokenizer 가 다른 token-level perplexity 를 직접 비교하지 않는다.

#### APP-UIUC24 — Representation of Information (A07)

- 판본·원본: Lav Varshney,[ECE 598 Spring 2024](https://courses.grainger.illinois.edu/ECE598LV2/sp2024/); 2/1IB [필기 PDF](https://courses.grainger.illinois.edu/ece598lv2/sp2024/lecture06h.pdf),6 쪽; [Goldfeld–Polyanskiy 리뷰](https://arxiv.org/abs/2004.14941),2020-05-01v2.
- 확인: `page`; 강의 일정·자료 목록, 리뷰초록/판본. IB PDF 는 형식·쪽수만 확인했고 필기 본문 미독해.
- 권리: 개별 노트·review 재사용 조건 미확인.
- 고유 내용→단위: coded side information→I12.02–.03; IB/variational pitfalls→I16.01–.03; flow/autoencoder→I16.04–.05·.09; invariantprediction→I15.11·I20.09.
- 다음: 1/25–1/30,2/1,2/13,2/22–2/27 원본을 순차 열람. deterministic continuous representation 의 MI 와 추정량을 구분한다.

#### APP-IEEE-GEN — IT-Foundations of Generative Models (A08)

- 판본·원본: Sankar/Welfert,[ISIT 2025 튜토리얼](https://2025.ieee-isit.org/tutorials), **2025-06-22**; [공식 영상 목록](https://www.itsoc.org/video); [Part 1 항목](https://www.itsoc.org/video/it-foundations-generative-models-part-12).
- 확인: `page + video-listed`; Part 1/2·Part 2/2 존재. 개별 Part 1 접근 실패, 영상·자막·수식 미확인.
- 권리: IEEE 페이지 All rights reserved. 플랫폼 영상보기와 캡처·전문전재 권한을 구분한다.
- 고유 내용→단위: GAN divergence→I16.08; flow→I16.09; diffusion/noise path→I16.10. VAE는 I16.04–.05 에 보충 연결.
- 다음: 두 영상과 실제 보충 슬라이드를 확보해 수식별 타임스탬프를 작성한다. 행사 소개만으로 강연의 증명을 재구성하지 않는다.

#### APP-NETWORK — Stanford EE376B Network Information Theory (A09)

- 판본·원본: [Abbas El Gamal 강의노트](https://isl.stanford.edu/~abbas/aeglect376b.php), Lecture 1–13; 페이지 저작권 **2002–2015**. 2026 신규 강의로 표시하지 않는다.
- 확인: `page`; 제목과 13개 노트 목록. 개별 PDF 내용은 미열람.
- 권리: **All rights reserved** 명시.
- 고유 내용→단위: L3→I12.01; L4→I12.04; L5/L8→I12.05; L6→I12.06; L7→I12.08; L9→I12.09; L10–L12→I12.07·.11; L13→I08.13·I11.14.
- 다음: 각 lecture의 표지·판본·쪽수와 도달 가능 영역/역정리의 조건을 확인한다. auxiliary variables와 decoding 구조를 대조한다.

#### APP-ISIT-NET25 — A Unified Framework for Network IT (A10)

- 판본·원본: Si-Hyeon Lee/Cheuk Ting Li,[ISIT 2025](https://2025.ieee-isit.org/tutorials), **2025-06-22**.
- 확인: `page`; 3부 구성과 초록. 슬라이드·영상·PSITIP 실행은 미확인.
- 권리: 발표 자료·소프트웨어 재사용 조건 미확인.
- 고유 내용→단위: unified network achievability→I12.11; Poisson matching 의 one-shot 직접부→I08.05–.06; finite n 의해석→I08.08·.14; entropy/Markov 정리자동화→I26.09–.10.
- 다음: 발표 원본과 PSITIP 문서를 확보한다. 아래 단위는 추가 증명 후보이며 아직 본문 매핑을 완료하지 않았다.

#### APP-CUFF16 — Information Theoretic Security (A11)

- 판본·원본: Paul Cuff,[Princeton ELE538](https://www.princeton.edu/~cuff/ele538/schedule.html), **Fall 2016–17**. 주차별 notes·W7 slides·문제/일부 해설.
- 확인: `page`; 일정과 notes/slides 링크. 개별 파일 미열람.
- 권리: 공개 복제 라이선스 미확인.
- 고유 내용→단위: W1 OTP→I13.01; W6–W8 wiretap/soft covering/secrecy→I13.02–.03; W10–W11 keys→I13.04; W9/W12 state/side information→I12.02·.08; W13 privacy→I13.08.
- 다음: W1, W7, W8, W10의 원문을 확보해 비밀성 정의와 정리 가정을 고정한다.

#### APP-DPBOOK14 — The Algorithmic Foundations of Differential Privacy (A12)

- 판본·원본: Dwork/Roth, **2014**, DOI 10.1561/0400000042,[저자 PDF](https://www.cis.upenn.edu/~aaroth/Papers/privacybook.pdf), 281 PDF쪽.
- 확인: `document-partial`; 표지·목차 1–4쪽. 본문 정리는 미검토. 강의 연계는 APP-DUCHI Ch.8, APP-CUFF16 W13.
- 권리: 저자 제공 열람본. 공개 복제·번역 라이선스 미확인.
- 고유 내용→단위: §2.3·Ch.3 mechanisms/composition→I13.08; Ch.8/12 local DP 하한→I13.09; Ch.11 learning→I15.06–.07; 분산 추정 프로젝트→I26.07. 후대 Rényi DP는 별도 원문이 필요하다.
- 다음: §2.3, §§3.2–3.5, §12.1의 가정·상수·adjacency를 읽고 randomized response를 검산한다.

#### APP-INFOMEASURE — 정보량 추정기·공식 실습 (A13)

- 판본·원본: [공식 가이드](https://infomeasure.readthedocs.io/en/stable/guide/); Büth et al.,Scientific Reports 15:29323, **2025-08-11**,[DOI](https://doi.org/10.1038/s41598-025-14053-5),[공개 원문 후보](https://pmc.ncbi.nlm.nih.gov/articles/PMC12339944/).
- 확인: `page`; estimator 선택·정보량·통계검정·demos 목록. 논문 날짜는 검색 결과 확인, Nature 본문 접근 실패. 실행 버전은 미고정.
- 권리: 문서·코드·논문 각각의 라이선스 본문 미확인.
- 고유 내용→단위: plug-in/보정/KDE/KSG→I22.01–.06; surrogate→I22.08; 정의·단위·환경→I22.11–.12; TE→I20.05·.10.
- 다음: 버전별 문서와 Gaussian/Schreiber 예제로 표본 수·차원·k에 따른 bias/RMSE를 계산한다.

#### APP-JIDT — Information Theory for Complex Systems (A14)

- 판본·원본: [Lizier 공식 강의 목록](https://lizier.me/joseph/presentations/),[JIDT 프로젝트](https://jlizier.github.io/jidt/). 저자 페이지에 12 modules·약 40개 5–15분 영상과 slides 링크가 있다. 제작 연도는 별도 확인 대상.
- 확인: 저자 `page + video-listed`; 프로젝트는 검색 결과. 강의 wiki 접근 실패. 영상·모듈 PDF 내용은 미검토.
- 권리: 코드·슬라이드·영상 라이선스 본문 미확인.
- 고유 내용→단위: local information/active storage→I20.04; TE/history/conditioning→I20.05–.08; 시계열 해석→I20.12; estimator 실험→I22.04·.08·.11.
- 다음: 모듈별 자료에서 embedding·lag·surrogate 검정 조건을 읽는다. TE와 개입 인과효과를 구분한다.

#### APP-PID25 — Partial Information Decomposition 응용 (A15)

- 판본·원본: Westphal/Hailes/Musolesi,[AISTATS 2025 논문](https://proceedings.mlr.press/v258/westphal25a.html), **2025-05-03~05**,1873–1881. 강의 보충: [Lizier 2023-06-08 발표목록](https://lizier.me/joseph/presentations/).
- 확인: `page`; 논문 초록·서지·PDF 링크와 2023 decomposition 슬라이드 링크. 두 본문은 미독해.
- 권리: 논문·슬라이드 재사용 조건 미확인.
- 고유 내용→단위: redundancy/unique/synergy→I20.03; decomposition 선택/추정→I20.10; multimodal features→I16.12; sensor complementarity→I19.06.
- 다음: 논문의 방법·합성 실험과 슬라이드의 COPY/XOR 예를 읽는다. 사용하는 PID 정의와 axioms를 고정한다.

#### APP-NETSCI25 — 시계열에서 네트워크 추론 (A16)

- 판본·원본: Lizier,NetSci 2025, **2025-06-03**,[공식 발표목록](https://lizier.me/joseph/presentations/),[저자 저장소](https://github.com/jlizier/netinf_tutorial). 실제 목록:`202506-NetSci-NetworkInferenceTutorial.pdf`,`NetworkInference_CAs.ipynb`,solutions,data.
- 확인: `page`; 저장소 파일 목록과 소개. PDF 내용·노트북 실행은 미확인.
- 권리: 저장소에 GPL-3.0 표기. slides·데이터의 개별 조건과 LICENSE 본문은 미검토.
- 고유 내용→단위: network inference/conditioning→I20.05·.08–.09; causal claim 검증→I20.12; surrogate/multiple testing→I22.08–.09; 실패 재현→I26.06.
- 다음: commit을 고정하고 PDF와 노트북의 추론 절차·ground truth를 확인한다. 시간적 의존과 인과를 구분한다.

#### APP-SUBMOD — 센서 배치·Submodular Information Gathering (A17)

- 판본·원본: [ETH IJCAI 2009 튜토리얼](https://las.inf.ethz.ch/submodularity/ijcai09/),[원본 PPT](https://las.inf.ethz.ch/submodularity/ijcai09/ijcai09submodularity.ppt),페이지에 20MB 표기. [Krause/Singh/Guestrin,JMLR 2008](https://jmlr.org/papers/v9/krause08a.html).
- 확인: `page`; 튜토리얼 목차·PPT 링크·논문 초록. PPT는 `linked-unopened`; 다운로드 성공과 슬라이드 수 미확인.
- 권리: PPT·논문 그림의 재사용 조건 미확인.
- 고유 내용→단위: information gain/design→I19.03–.04; greedy/conditional independence→I19.05; sensor placement→I19.06; acquisition budget→I25.10; 4-camera 프로젝트→I26.04.
- 다음: greedy 보장의 목적함수·monotonicity·submodularity 조건을 PPT와 논문에서 대조한다.

#### APP-ROBOT — 로봇 지도·정보 탐색 (A18)

- 판본·원본: [MIT 연구팀 자료](https://lean.mit.edu/publications). Henderson/Sze/Karaman,*An Efficient and Continuous Approach to Information-Theoretic Exploration*, **ICRA 2020-05**. [원본 slides](https://cdn.prod.website-files.com/5e91dee07859bc2d42686903/6223b2e0d24c6870e0698d30_2020_icra_fcmi_slides.pdf). 같은 페이지의 FSMI/IJRR 2020, MI accelerator/IROS 2021.
- 확인: `page + video-listed`; 초록과 paper/video/slides/code 목록. slides는 `linked-unopened`; 성능 재현 미실시.
- 권리: 자료·코드의 개별 라이선스 미확인.
- 고유 내용→단위: occupancy와 예상 MI→I19.03; viewpoint/탐색→I19.07; 정보량 계산 비용→I19.12; 카메라 프로젝트 설계→I26.04. SSM 안전성은 별도 검증 대상.
- 다음: FCMI의 map/noise model·복잡도 증명을 읽고 작은 grid로 검산한다. GMMap2024는 별도 메모리/표현 압축 보충이다.

#### APP-SIMPLEITK — MI 기반 영상 정합 (A19)

- 판본·원본: [공식 튜토리얼](https://simpleitk.org/TUTORIAL/),[registration 개요](https://simpleitk.readthedocs.io/en/main/registrationOverview.html). 튜토리얼 **v2.0.0**, 영상은 초기 **v1.0.0**과 다르다고 명시.
- 확인: `page + video-listed`; PPT·정합 영상·노트북 목록과 초기화/좌표/metric 설명. PPT 본문·영상·실행은 미확인.
- 권리: 코드·슬라이드·영상·예제 데이터의 라이선스를 각각 확인해야 한다.
- 고유 내용→단위: MI registration→I18.08; sampling/interpolation→I18.09; parametric/nonparametric MI→I22.03·.06; 응용 데이터 차이→I18.12.
- 다음: Mattes/JointHistogram MI와 sampling·초기화·다중 해상도 설정을 버전 고정해 비교한다.

#### APP-EXPLORE — Information-directed Exploration (A20)

- 판본·원본: [IEEE 공식 영상 항목](https://www.itsoc.org/video/information-directed-exploration-bandits-and-reinforcement-learning). [아카이브](https://www.itsoc.org/video)는 **ITW 2020**으로 분류.
- 확인: `page + video-listed`; 제목·분류. 정확한 발표자/날짜와 영상 수식·원논문 대응은 미확인.
- 권리: IEEE 페이지 All rights reserved; 영상·슬라이드 복제권 미확인.
- 고유 내용→단위: information ratio/bandit exploration→I15.09; 정보 획득과 제어 목표의 구분→I19.03·.12. RL 기초는 기존 연재 연결.
- 다음: 발표 메타데이터와 regret bound 가정을 고정한 뒤 Bernoulli bandit 실험을 설계한다.

#### APP-PRESKILL — Quantum Information 강의노트 (A21 기초)

- 판본·원본: [Caltech 공식](https://www.preskill.caltech.edu/ph229/); [Ch10 Quantum Shannon Theory](https://www.preskill.caltech.edu/ph219/chap10_6A_2025.pdf), **June 2025**, PDF 103 쪽/홈페이지 본문 97쪽. Ch7 QEC 목록은**March 2026**. 영상은**Fall 2020**,Ch1–6.
- 확인: `page + document-partial + video-listed`; 장별 판본과 파일 형식/쪽수. Ch10 전체·Ch7 실파일·영상 내용은 미검토.
- 권리: 노트·영상 재사용 라이선스 미확인.
- 고유 내용→단위: state/entropy/entanglement→I23.01–.07; channels→I23.08–.10; QEC→I23.12.
- 다음: Ch10의 해당 정리와 Ch7 최신 본문을 읽어 PDF/인쇄 번호를 대응한다. 2020 영상과 최신 노트의 차이를 기록한다.

#### APP-QIS3 — MIT 8.372 Quantum Information Science 3 (A21 심화)

- 판본·원본: Aram Harrow,[Fall 2026 공식 강의](https://mit-qis3.gitlab.io/). 공개 tablet/scribed notes, psets. **L1–4 scribed notes는 2024 재사용, L5 이후 2026**.
- 확인: `page`; syllabus·과제·lecture 목록·재사용 설명. 개별 노트 미열람. MIT 표시 solutions는 인증 필요.
- 권리: 공개 노트 복제 조건 미확인. 인증 solutions는 공개 출처로 세지 않는다.
- 고유 내용→단위: L4 entropy/compression→I23.02·.06; L5–6 relative entropy/testing→I23.03·.13; L8 channels→I23.05·.08; 전체 syllabus 의 decoupling→I23.11. L7 quantum Fisher는 I04.06의 양자 확장 후보.
- 다음: L4–8을 실제 열람하고 2024/2026 판본 차이를 기록한다. quantum RD는 전용 원문 확보가 필요하다.

#### APP-QUANTUM — 양자 자료 묶음 별칭

- 이 ID는 별도 교재가 아니라 **APP-PRESKILL + APP-QIS3**의 묶음 별칭이다. 출처 수·검토 범위를 중복 계상하지 않는다.
- 확인·권리·다음 읽기는 각 원본 ID의 상태를 따른다. I23.01–.13의 미배정 항목은 추가 확보 상태를 유지한다.

#### APP-CAM-IEI — Information, Energy and Intelligence (A22)

- 판본·원본: Neil Lawrence,[Cambridge L172 2026–27](https://www.cl.cam.ac.uk/teaching/2627/L172/),8×2h; [L1 HTML slides](https://mlatcl.github.io/iei/slides/01-intro-review-motivation.slides.html), **2026-10-13**.
- 확인: `page + document-partial`; syllabus·worksheet 목표와 L1 동기·확률 복습 부분. 후속 슬라이드·worksheet·영상은 미검토.
- 권리: 강의·슬라이드 재사용 조건 미확인. 일부 읽기는 Moodle 배포.
- 고유 내용→단위: entropy/MaxEnt/free energy→I24.01–.02; Landauer/Maxwell demon→I24.03–.04; Fisher/natural gradient→I04.08·I24.06; Schrödinger bridge→I04.13(추가 원문 필요); 해석의 한계→I24.12.
- 다음: worksheet 1–4 대응 슬라이드에서 물리 가정·단위를 확인한다. 지능 관련 논의와 일반적 불가능성 정리를 구분한다.

#### APP-DISTRIBUTED22 — 분산 시스템의 정보 병목 (A23)

- 판본·원본: **NASIT 2022**, [UCLA 소개](https://nasit-2022.seas.ucla.edu/tutorial-speakers-and-abstracts/),[공식 IEEE 영상 목록](https://www.itsoc.org/video),[PDF 후보](https://bpb-us-w2.wpmucdn.com/research.seas.ucla.edu/dist/6/48/files/2022/08/2022-NASIT-Information-bottlenecks.pdf).
- 확인: IEEE `page + video-listed`; Part1/2 항목. UCLA 접근 실패, PDF는 검색 결과만. 상세 목차·발표자 미확정.
- 권리: 영상·슬라이드·코드 재사용 조건 미확인.
- 고유 내용→단위: 소개된 remote control→I19.09–.12; distributed computation/learning→I25.06–.08 의 **후보**. 개별 coding 정리의 포함 여부는 미확인.
- 다음: 발표 원본의 실제 내용을 단위에 재매핑한다. 제목의 bottleneck과 Tishby IB 목적함수를 구분한다.

#### APP-DNA26 — DNA Storage and Nanopore Channels (A24)

- 판본·원본: Emanuele Viterbo,[ISIT 2026 공식 영상 항목](https://www.itsoc.org/video/nanopores-bases-and-bits-information-theorists-guide-dna-storage), **2026-07-01**, *Nanopores, Bases, and Bits: An Information Theorist's Guide to DNA Storage*.
- 확인: `page + video-listed`; 발표자·날짜·초록. 영상 내용·슬라이드·인용 논문은 미확보.
- 권리: IEEE 페이지 All rights reserved; 캡처·전재 허가 미확인.
- 고유 내용→단위: DNA encoding/sequencing channel/reconstruction→I24.09; insertion/deletion channel 확장→I08.12 의 별도 사례 후보; 저장 coding→I25.01 의 비교 사례 후보.
- 다음: 영상과 원논문에서 오류 모델·정리 조건을 읽고 toy 채널을 만든다. 저장밀도·수명·비용 수치는 별도 근거를 확보한다.

#### 응용 등록부의 신규 ID·대기 범위

위 추가 ID는 `APP-UIUC24`,`APP-ISIT-NET25`,`APP-CUFF16`,`APP-DPBOOK14`,`APP-PID25`,`APP-NETSCI25`,`APP-EXPLORE`,`APP-DISTRIBUTED22`,`APP-DNA26`이다. 단원 주자료 목록에 필요한 ID를 추가한다. 새 고유 주제는 학습 단위 수를 갱신하여 보존한다.

[UCSB CMPSC292F Winter 2026](https://buyuheng.github.io/itml.html)는 공식 계획만 확인했고 notes/readings는 Canvas에 있다. fairness/OOD/watermarking은 원문 대기다. Kelly/I07.12, 고급 coded storage/PIR, 생명·천체 응용의 전용 자료도 추가 확보가 필요하다.

### 5.4. 추가로 확인한 강의·구현·심화 논문

| ID | 원본/판본 | 이번 확인 수준 | 고유 내용 → 담당 | 다음 범위·접근 조건 |
|---|---|---|---|---|
| APP-NEU | [Northeastern CS7840 Fall2026](https://northeastern-datalab.github.io/cs7840/fa26/calendar.html) | P. 일정의 각 자료 링크 확인; 날짜 빈칸/미게시 항목도 남아 있음 | multivariate interaction·decision tree·MaxEnt logistic regression·Luce/Bradley–Terry/IRT → I02·I14·I20·I22 | notebook 원본은 강의의 GitHub 링크로 확보. 이 강의가 고전 통신 전체를 다 제공한다고 쓰지 않는다. |
| APP-NYU | [NYU CSCI-GA3033-137 Fall2026](https://cs.nyu.edu/~mmb586/courses/Fall26-IT/index.html) | P. L5–9 notes·polar tutorial·background packet 링크 확인 | Hadamard/list/local decoding·communication complexity·extractors·pseudoentropy·uniform minmax → I09.11·I13.05–.07·I21 | L7–9 파일과 project topics를 집필 전 읽기. 재게시 허가는 미확인. |
| APP-RPI | [RPI IT & Coding (ML & Statistics), Fall2026](https://sites.ecse.rpi.edu/~tajer/information-theory-statistics/) | P. Lecture01–23 주제 목록; 개별 원본 PDF 미확보 | HCR/CR lower bound·Bayesian CR·decision theory·Fano/minimax → I14 | 현재는 목차 대조 자료. 홈페이지의 'maximum description length' 표기는 표준 MDL 용어로 그대로 인용하지 않는다. |
| APP-IEEE | [IEEE IT Society video archive](https://www.itsoc.org/video) | P/V. ISIT2026·2025·2024 및 과거 튜토리얼 목록 확인 | CTW language model·network/DNA/quantum/distributed learning 고유 세션 → I07·I12·I23–I25 | 매 회차 개별 영상 제목/발표일/발표자/자막을 고정. 목록 전체 시청으로 표시하지 않음. |
| APP-DIT | [dit 공식 문서](https://dit.readthedocs.io/en/latest/) · [공식 코드](https://github.com/dit/dit) | P. discrete information theory·multivariate/PID 지원 개요 확인 | exact finite distribution·entropy vectors·PID → I20·I22.11 | version pin·log base·정의별 API·라이선스는 구현시 확인. 개발문서 latest를 고정판으로 취급하지 않음. |
| APP-SCIPY | [scipy.stats.entropy 공식 문서](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.entropy.html) | P. `base` 기본 자연로그, pk/qk 자동 정규화, entropy/KL 기능 확인 | 계산/정의 인터페이스·silent normalization → I22.10–.11 | 코드에서 입력 검증과 base=2를 명시. cross-entropy를 별도 API라고 쓰지 않는다. |
| PAPER-MI-LIMIT | [McAllester–Stratos, AISTATS2020](https://proceedings.mlr.press/v108/mcallester20a.html) | P. 학회 abstract/본문 PDF·supplement 링크 확인 | distribution-free high-confidence MI lower bound의 표본 한계 → I22.13 | 논문 정리·증명·조건을 읽은 뒤 집필. 모든 추정값에 log N 상한이 있다는 명제로 확대하지 않는다. |
| PAPER-NONSHANNON | [Zhang–Yeung, IEEE TIT1998, DOI10.1109/18.681320](https://research.cuhk.edu.hk/en/publications/on-characterization-of-entropy-function-via-information-inequalit-4/) | P. 저자 소속기관의 출판기록·초록 | n≥4 entropy region의 non-Shannon 제약 → I03.15 | PDF/강의 도해를 추가 확보. 초록의 부등호 파싱 오기는 원문과 대조해야 함. |
| PAPER-AMORTIZED | [Braverman–Rao, arXiv1106.3595](https://arxiv.org/abs/1106.3595) | P. 2011-06-17 제출·abstract·PDF 링크 확인 | internal information cost와 amortized communication → I21.04–.05 | 분포·오류·independent copies 조건을 본문으로 고정. one-shot equality로 쓰지 않는다. |

### 5.5. 앞선 추천을 잃지 않기 위한 자료 후보와 접근 대기 목록

아래 후보도 **집필 전 대조 대상**이다. 본문 미확인 자료를 서지에서 조용히 삭제하지 않고, 맡길 고유 관점과 다음 행동을 남긴다. 날짜는 이번에 재검증하지 않았으면 '이전 추천의 표기; 미검증' 상태를 유지한다. 앞 표의 자료와 같은 URL은 별도 검증 성과로 중복 집계하지 않는다.

| ID | 후보·원본 주소 | 현재 상태 / 추가 고유 내용 | 담당·다음 행동 |
|---|---|---|---|
| WAIT-LIEGE | [Liège Information Theory](https://people.montefiore.uliege.be/lwh/Info/) | prior-candidate; 2025–26 표기는 이번 미검증 | I02–I08; 슬라이드·영상의 판본/목차 확보 후 다른 증명만 추가 |
| WAIT-DUKE | [Yao Xie ECE587](https://www2.isye.gatech.edu/~yxie77/ece587/info.html) | prior-candidate; 과거 강의 | I03/I14; 통계·변화탐지와의 고유 연결을 조사 |
| WAIT-IMPERIAL | [Imperial Information Theory](https://www.commsp.ee.ic.ac.uk/~cling/IT/InformationTheory.htm) | prior-candidate; slides/exam 후보 | I06/I08/I09; 실제 파일/해설 접근 확인 |
| WAIT-ULM | [Ulm Advanced IT](https://www.uni-ulm.de/en/nt-ait2/) | prior-candidate; 2015 표기 미검증 | I03/I08/I11; 코드/슬라이드 고유 단원 추출 |
| WAIT-THOMAS | [IEEE Thomas](https://thomas.itsoc.org/) | prior-candidate; 로그인/교육자 자료 가능 | 공식 권한 안에서만 확인. 공개 파일로 선등록 금지 |
| WAIT-OXFORD | [Oxford B8.4 2026–27 후보](https://courses.maths.ox.ac.uk/course/section.php?id=13455) | prior-candidate; 숫자 course ID의 실제 학기 확인 필요 | I01–I08; 최신 노트 접근시 수학적 보충 |
| WAIT-ETH-IT1 | [ETH IT I](https://moser-isi.ethz.ch/ethz/it1/) | prior-candidate; 교재는 CORE-MOSER-IT와 중복 | 새 exercise/해설·과제만 delta로 등록 |
| WAIT-NPTEL | [IIT Bombay NPTEL117101053](https://nptel.ac.in/courses/117101053) | prior-candidate; 영상/자막 미검증 | I02–I11; 실제 재생가능성·언어·회차범위 확인 |
| WAIT-MIT2010 | [MIT OCW6.441 Spring2010](https://ocw.mit.edu/courses/6-441-information-theory-spring-2010/) | prior-candidate; 2016과 다른 판본 | 새 설명/연습문제만 반영. 2016 날짜로 혼합 금지 |
| WAIT-YEUNG | [Yeung, Information Theory and Network Coding](https://doi.org/10.1007/978-0-387-79234-7) | prior-candidate; 상용 교재·권리 별도 | I03.15/I12.09/I21.01; entropy region/network coding 정본 보충 |
| WAIT-EGKIM | [El Gamal–Kim 2010 lecture-notes preprint](https://arxiv.org/abs/1001.3404) | prior-candidate; 2011 정식 교재와 구분 | I12; APP-NETWORK 강의의 교재 대응·판본확인 |
| WAIT-STUDENT | [Moser–Chen Student's Guide](https://moser-isi.ethz.ch/scripts.html) | 저자 목록 P, 2012 도서 본문 미확인 | I01/I06/I09; 쉬운 대체설명·저자 정오표 참고 |
| WAIT-MURPHY | [Murphy Probabilistic ML Introduction](https://probml.github.io/pml-book/book1.html) | prior-candidate; 2022 교재 | I04/I14/I16; 기존 ML 연재와 중복되는 기본 알고리즘은 링크 |
| WAIT-DS | [Information Theory for Data Science slides](https://morrison-lab.github.io/ids/index-slides.html) | prior-candidate; 과거 응답의 2026-11-25 갱신일 미검증 | I02/I14/I22; 강사·판본·원본 형식을 먼저 확인 |
| WAIT-SNU | [SNU 정보이론 course M2608.002200](https://likesnu.snu.ac.kr/usr/course/courseDetail.do?course_cd=M2608.002200) | prior-candidate; 한국어 강의계획서 후보 | 한국어 용어/학습 경로. 공개 영상 확보로 쓰지 않음 |
| WAIT-OXFORD-Q | [Oxford Quantum course 후보](https://courses.maths.ox.ac.uk/course/view.php?id=6650) | prior-candidate; 2026–27 학기/권한 미검증 | I23; APP-PRESKILL/QIS3와 다른 exercise만 추가 |
| WAIT-SINGLEUSER2 | [Alajaji–Chen 2판](https://link.springer.com/book/9789819215485) | P. 2027 예정·미출간, 본문 없음 | 출간 후 generalized measures·ML 장의 새 정리 대조. 지금 페이지 번호·증명 인용 금지 |
| WAIT-SKLEARN | [mutual_info_classif 공식 문서](https://scikit-learn.org/stable/modules/generated/sklearn.feature_selection.mutual_info_classif.html) | prior-candidate; API/판본 미검증 | I14/I22. classifier utility와 pairwise MI ranking 구분 |
| WAIT-SIONNA | [NVIDIA Sionna](https://github.com/NVlabs/sionna) | prior-candidate; 라이브러리/런타임 버전 미검증 | I08–I10. 작은 CPU baseline부터, GPU full simulation은 선택 |
| WAIT-QISKIT | [Qiskit](https://github.com/Qiskit/qiskit) | prior-candidate; API·라이선스·가중치와 무관한 code kit | I23. 작은 density matrix 수작업 검산과 대조 |
| WAIT-UCSB | [CMPSC292F ITML Winter2026](https://buyuheng.github.io/itml.html) | P(응용 조사). syllabus-only; notes/readings Canvas | I15/I16/I13의 fairness·OOD·watermark 후보. 원본 없이 결과 인용 금지 |
| WAIT-KELLY | [Kelly 이론 설명 후보](https://theory.stanford.edu/~blynn/pr/kelly.html) | S/이전후보. Moser/CT gambling 목차는 별도 확인 | I07.12. 확률·log-growth 수학; 투자 추천으로 전환하지 않음 |

### 5.6. PPT/PPTX와 영상의 역할

편집 가능한 형식이 없다고 PDF 슬라이드나 영상의 고유 내용을 제외하지 않는다. 반대로 PPTX라는 확장자만으로 교수용 재게시 허가가 생기지 않는다.

- 원본 PowerPoint 후보: CORE-NTU21(목록 색인, 서버503), CORE-STONE22(교재 그림의 판본별 조건), APP-SUBMOD(공식 `.ppt` 링크), APP-SIMPLEITK(공식 tutorial PPT). 각각 실제 링크/파일·권리를 별도 확인한다.
- PDF 슬라이드/필기: CORE-UF26, APP-EE274, APP-QUANT, APP-CISPA, APP-NETSCI25 등. 앱별 기록에 실제 확인 파일과 미열람 파일을 구분한다.
- 공개 강의 영상: CORE-MACKAY-VIDEO·CORE-UF26·APP-IEEE. 전체 강의 회차 수와 실제 서로 다른 재생가능 영상 수를 같다고 가정하지 않는다.
- 공개 텍스트·교재: CORE-MIT-6441, CORE-MOSER-IT/ADV, APP-DUCHI, APP-PRESKILL. 초고·정식판·수업노트의 이름과 페이지를 혼합하지 않는다.
- 원문 재게시 조건이 확인되지 않으면 공식 원본으로 연결하고 자체 도표·풀이를 붙인다. 일부 시각 원본이 본문에 없으면 그 사실을 밝힌다. 유료/수강생 전용 원본이 특정 후속 회차에 꼭 필요할 때만 제목·판본·필요 페이지를 좁혀 사용자에게 요청한다.


## 6. 첫 회차의 원본·본문 대응과 다음 범위

### 6.1. 001의 범위 고정

정본 원고:

- 한국어: `spaceship-ui/site/content/posts/information-theory-001-why-information-is-logarithmic.mdx`
- 영어: `spaceship-ui/site/content/english/en-information-theory-001-why-information-is-logarithmic.mdx`
- 재현: `python docs/information-theory/verify-001.py`
- 결과: `docs/information-theory/verification-001.json`
- 그림: `spaceship-ui/site/assets/assets/posts/information-theory-001-why-information-is-logarithmic/`의 자체 SVG 일곱 개(페이지별 재구성 도해 5개 + 기존 보충 도해 2개). 외부 슬라이드 복제 이미지가 아니다. 생성기는 `generate-001-guides.py`다.

| 원본·판본 | PDF 뷰어 / 인쇄 | 확인 내용 | 001 본문 대응 | 처리 상태 |
|---|---|---|---|---|
| UF L2 2026-01-14 | 1 / 별도 인쇄번호 없음 | 표지/날짜 | PDF1 절 | 읽음·공식 페이지링크·판본 설명. 이미지 재게시 없음 |
| 같은 파일 | 2 | 수업의 두 질문 | PDF2 절 | 읽음·공식 링크. 질문 트리·세/네 상태 계산은 필자 보충 |
| 같은 파일 | 3 | 무작위 실험의 불확실성 | PDF3 절 | 읽음·공식 링크. 자기정보 공리·연속성 증명은 필자 보충 |
| 같은 파일 | 4 | RV·PMF·분포 functional | PDF4 절 | 읽음·공식 링크. 확률변수/값/정보량 표와 코드 길이 반례 |
| 같은 파일 | 5 | entropy A1–A4·grouping | PDF5 절 | 읽음·공식 링크. 자기정보와 엔트로피의 공리 구분. H 유일성 전체 증명은 보류 |
| MIT 6.441 Ch1 2016 | 1–2 / 8–9 | entropy 정의/로그 단위 | 표기·bits/nats 보충 | 지정 범위 확인. 원문 페이지 복제 없음 |
| MacKay Ch2, 4th-printing file | 2·11 / 23·32 | 확률 표기, §2.4 자기정보와 평균 | 두 그림의 근거·개별/평균 구분 | 지정 범위 확인. 자체 그림이며 MacKay 도판 복제 아님 |
| Moser IT v6.22 | 20 / 2 | Hartley/log의 곱셈→덧셈 | PDF2 보충 | 읽음·공식 링크 |
| Moser IT v6.22 | 24 / 6 | 직관 조건과 uniqueness 구분 | PDF5 보충 | 읽음·공식 링크 |
| Moser IT v6.22 | 42–43 / 24–25 | Appendix1.A 조건 목록 | 다음 공리 회차 연결 | 조건 목록 확인; 본문 전체를 증명 완료로 쓰지 않음 |
| UF 공식 L2 YouTube | https://www.youtube.com/watch?v=I0Nk7zBmXTQ | 공식 강의가 연결한 URL | 도입 참고 링크 | `video-link`만. 음성·자막·시간대 확인 없음 |

001에서 실제 열람한 파일의 고정 기록이다. 아래 값은 내려받은 PDF 바이트의 SHA-256이며, 각 URL과 판본은 §5 및 위 표에 연결되어 있다. 파일 전체를 읽었다는 표시는 아니다.

| 파일·판본 | PDF 전체 페이지 수 | SHA-256 |
|---|---:|---|
| UF Lecture 2, 2026-01-14 | 5 | `b70073d7116aafd98e5d334dd90a8a5599df91ada88b1b9b79333118a1bad1ff` |
| MIT 6.441 Chapter 1, 2016 | 13 | `cb213a076d6b8feb071563be783e81827d4475c0a9b1d7774b8d22eafcb19a8b` |
| Moser Information Theory v6.22 | 606 | `f7da2eccc3cd16a921a82546ad6b2b50935fac9ecaec9c2fbf2cfc3d113c2225` |
| MacKay Chapter 2, 4th-printing file | 19 | `7e3eff629a784bcab2563a1b5d09282a04e334a17c2ea8a54699292d71b12d4f` |

UF L2의 PDF creation/modification 메타데이터는 `2026-01-15T22:43:31-05:00`이며, 표지에 적힌 수업일은 **2026-01-14**다. 두 시점은 다른 기록이다.

UF L2의 선택 범위는 1–5 전부이고 누락/다음 미열람 페이지는 없다. 그러나 **UF L1을 해설한 것이 아니며 전체 강의 순서를 완주했다고 쓰지 않는다.** L1의 실제 introduction 자료는 이후 전체 분야 지도에서 고유 내용이 있으면 배정한다. L3부터의 개별 파일은 다음 글 집필 전에 확보한다.

### 6.2. 학습 단위 진행 장부

총 324개 학습 단위 중 아래 표에 없는 단위는 모두 `planned`다. 표의 `written`은 원고 상태이며 배포 완료는 §9에서 별도 확인한다.

| 단위 | 원고 상태 | 회차 | 남은 범위 |
|---|---|---|---|
| I01.01 | partial | 001 | 관측/확률변수의 모델링 시작. 확률공간 형식화는 후속 보충 |
| I01.02 | partial | 001 | 이산 PMF·support. 연속 PDF·혼합 분포는 미완료 |
| I01.03 | partial | 001 | joint/conditional·독립/조건부 독립. Bayes와 전체확률 증명은 별도 |
| I01.04 | written | 001 | 선택한 정칙성 조건에서 자기정보 로그 유도 완료 |
| I01.05 | partial | 001 | bit/nat 변환 완료, decimal Hartley 단위 보충 필요 |
| I01.06 | written | 001 | 고정 길이·최악 질문 수·블록당 비율·희귀 사건 반례 완료 |
| I02.01 | written | 002 | 엔트로피는 자기정보량의 확률가중평균, LLN과 표본평균 차이·0log0 포함 |
| I02.02 | written | 002 | A1–A4→h(nm)→h(n)=log₂n→유리수 세분화→A3 일반 확장 |
| I02.03 | written | 002 | Bernoulli h₂(p) 도함수·오목성·p=1/2 최대와 경계 계산 |
| I02.04 | written | 003 | 결합·조건부 엔트로피, 특정 Y=y와 평균 Y의 차이, 반례, 확률표 검산 |
| I02.05 | written | 003–004 | 003 두 변수 연쇄법칙 + 004 n변수·조건부 연쇄법칙, 상호 독립 등호 조건 |
| I02.06 | written | 004 | PMI와 MI 평균, 대칭·KL 동치·비음수·상한·독립/복제/BSC/XOR 반례 |
| I02.07 | written | 005 | conditional PMI/CMI 정의·기댓값, MI chain rule, 조건부 독립/Markov 동치, 센서·XOR 반례; 데이터처리 부등식은 후속 |
| I03.01 | written | 005–006 | KL support·무한값·비대칭성; 원본 UF L6–7·MIT 대조 및 006에서 연쇄법칙 보완 |
| I03.02 | written | 006 | H(P,Q)=H(P)+KL, 잘못된 모형의 초과 log-loss·Shannon 길이와 정수 접두부호 차이·유한표본 오류 |
| I01.08 | written | 007 | Jensen 볼록함수·접선 증명·엄격 볼록 등호·2점 분포 반례 |
| I03.03 | written | 007 | Log-Sum 일반형·정규화 KL 및 Jensen 증명·지지집합/등호 조건·수치 검산 |
| I03.09 | partial | 007→008 | Markov MI DPI 양 방향·KL DPI와 사후분포 등호 유도 완료; 충분통계량/강화DPI 후속 |
| I03.04 | not-started | 008+ | TV/Pinsker 상수·단위·추가 가정은 007에서 완료하지 않음 |
| I19.02 | motivated | 001→응용 회차 | 복제 보고 반례만 사용. Gaussian covariance fusion은 전혀 완료되지 않음 |

### 6.3. 다음 집필 큐 — 2026-12-09 (007 원본·학습 지도 재정합)

편 번호는 이 계획의 작업 큐다. 강의 논리 경계가 달라지면 세분화할 수 있으나 이미 공개된 slug와 학습단위 ID는 유지한다. **정확한 PDF 페이지가 미확인인 칸은 추측으로 채우지 않는다.**

| 회차 | 하나의 질문 | 담당 단위·선행 | 주자료와 다음 확인 위치 | 검산/응용 |
|---|---|---|---|---|
| 002 | 결과의 자기정보를 왜 평균내는가? | I02.01·.03; 001 | UF L3 PDF 확보·전페이지 조사, MIT Ch1 PDF2/인쇄9·PDF4/인쇄11, MacKay Ch2 PDF11/인쇄32 | p=1/4 entropy, binary H 미분, rare alarm와 평균 비교 |
| 003 | 결합·조건부 엔트로피, 특정 조건 반례와 두 변수 연쇄법칙 | I02.04·.05; 002 | UF L4 **2026-01-21 슬라이드 8쪽·필기 8쪽**, MIT Ch1 p3 | 직접 결합표, conditional mean, Jensen 등호, 독립/복제 |
| 004 | 전체 연쇄법칙·상호정보량·음의 정보밀도 구별 | I02.05·.06; 003 | UF L5 **2026-01-23 원본 슬라이드 7쪽·필기 9쪽 확인**, MIT Ch1 p4 | BSC(ε=.1), 독립/복제/XOR, MI≥0와 KL 동치 |
| 005 | 조건부 상호정보량과 KL의 정확한 관계, Markov은 언제 성립하는가? | I02.07·I03.01(부분); 004 | **UF L6 2026-01-26 원본 슬라이드 5쪽·필기 9쪽**; MIT Ch2 PDF p8/printed27 | 조건부 MI, KL 비대칭·무한 발산, 독립잡음 카메라 CMI≈0.104818, 복제·XOR |
| 006 | 조건부 KL·KL 연쇄법칙과 잘못된 확률모형의 추가 비용 | I03.01–.02; 005 | **UF L7 2026-01-28 슬라이드 5쪽·필기 10쪽 직접 확인**, MIT Ch1 p8–10·Barron Purdue PDF p5·p8 | CE=H+KL, 양방향 conditional KL chain, 숫자·Python·coding integer overhead |
| 007 | Jensen·Log-Sum에서 정보 후처리의 한계까지 | I01.08·I03.03·I03.09(부분); 006 | **UF L8 5슬라이드/11필기, L9 9슬라이드/8필기, L10 7슬라이드/9필기** 실제 원본 확인, 총 21슬라이드 | Jensen·Log-Sum·엔트로피 오목·KL 결합 볼록·MI 입력/채널 곡률·DPI·BSC·정보압축 |
| 008 | 언제 요약 이후 원래 정보를 복구할 수 있는가? 충분통계량·Fano | I03.09(남은 범위)·I03.11; 007 | UF L11 (2026-02-06) 원본 PDF 페이지/정리 범위 다음 확인, MIT Ch2–3 | DPI equality·sufficient statistic·Fano error lower bound, 안전성 경계 |
| 009 | 긴 자료의 대부분은 어떤 시퀀스에 모이는가? | I05.01·.04–.06; 002/007 | UF L11–14·MIT Ch7–8 | typical mass vs cardinality·finite n·iid 실패 |
| 010 | 짧은 비트열을 붙여 써도 어떻게 경계를 알아내는가? | I06.01–.04; 002/009 | UF L17–21·EE274 code/notes | UD 필요조건과 prefix 존재 충분조건, Huffman 길이 |
| 011 | 단일 정보량으로 놓치는 중복과 시너지는 무엇인가? | I02.08·I20.01–.03; 005/008 | NEU multivariate notes·Lizier/PID 자료 확보 | COPY/XOR·total correlation; 선택한 PID 정의를 명시 |

002를 쓰기 전에는 기존 001의 부호 길이 예제를 복사해 길이를 늘리지 않는다. 001의 결과를 한 문단으로 복원하고 이제 **확률에 따라 가중평균하는 이유**를 새로 해결한다. 강의 영상 스크립트가 필요하면 공식 자막 또는 사용자가 제공한 자막을 확인하고, 실제 확인 구간만 한국어 해설로 연결한다.

## 7. 응용을 본편 수준으로 다루는 방법

응용을 단원 끝의 짧은 목록으로 처리하지 않는다. 각 응용 회차는 문제 설정 → 확률모형 → 정보 목적함수/정리 → 계산·알고리즘 → 재현 실험 → 실패 조건을 갖춘다. 정확한 공개 데이터가 없으면 가정한 synthetic example이라고 명시한다.

| 응용 프로젝트 | 독립적인 새 질문 | 최소 실험과 대조군 | 구분할 결론 |
|---|---|---|---|
| 다중 RGB-D 카메라 | 어느 관측이 중복이고 어느 관측이 유용한가? | 복제/독립/상관 noise·가림·시각 오차, naive fusion vs correlation-aware 선택 | report surprise·target MI·pose error·SSM 요구사항은 다른 양 |
| 센서 위치·능동 지각 | 비용 제한에서 다음 관측 위치를 어떻게 고를까? | exact enumeration vs greedy, logdet/MI 목표의 가정 위반 사례 | greedy guarantee의 조건과 collision constraints |
| learned image compression | 같은 bitrate에서 무엇을 보존하는가? | estimated bits vs actual bitstream, MSE·perceptual·downstream task | 좋은 PSNR이 좋은 인체 추적을 보장하지 않음 |
| multimodal registration | intensity 관계가 달라도 정합할 수 있는가? | MSE vs MI, sample bins·initialization·resolution | 최적화 실패와 정보량 추정 실패의 분리 |
| LLM tokenization | 모델 비교의 공통 단위는 무엇인가? | 같은 raw text, token NLL·bits/byte·coded bytes | 서로 다른 tokenizer perplexity 직접 비교 금지 |
| low-bit weights/activations | 오차를 무엇으로 측정해야 계산에 도움이 되는가? | scalar/VQ·rotation·MatMul distortion·task loss·메모리/지연 | high-rate asymptotic와 극저비트 실험의 차이 |
| 시계열 정보 흐름 | 예측 의존이 실제 직접 영향인가? | common driver/indirect path/no link·TE/conditional TE·surrogate test | observational dependence와 intervention causality |
| private/distributed inference | 정확도를 위해 얼마나 통신/노출해야 하는가? | n·bits·epsilon·risk, centralized baseline | MI leakage와 DP의 서로 다른 보장 |
| short-block link | 짧은 deadline에서 Shannon C가 어떤 설명을 놓치는가? | finite n bounds·normal approx·actual code·error | capacity·effective rate·system throughput |
| quantum/physical | 고전 entropy의 어떤 직관이 깨지는가? | Bell-state conditional entropy·small channel·erasure energy units | 수학적 정리, 물리 전제, 비유의 구분 |

각 프로젝트에는 최소 한 개의 알려진 정확값 또는 계산 가능한 작은 사례를 포함한다. 알고리즘 성능이 개선됐다는 보고에는 동일 예산·같은 test split·측정 단위가 필요하다. 최신 논문이 이전 정리를 인용했다는 이유로 새로운 정리처럼 소개하지 않는다.

## 8. 커버리지·집필·검증 규칙

### 8.1. 새 원본을 추가할 때의 양식

```text
source_id:
title / author / institution:
publication_date / lecture_term / file_version / video_date:
official_url / direct_file_url / doi:
format / page_count / sha256:
access_status / actually_read_range:
reuse_terms / third_party_exceptions:
canonical_unit_ids:
unique_delta: definition | proof | assumptions | counterexample | estimator | algorithm | application | implementation | experiment
already_covered_by:
next_read_range:
```

본문 파일·메타데이터의 표제와 날짜가 다르면 둘 다 보존한다. 움직이는 최신 alias 대신 실제 집필한 고정 파일/commit를 적는다. PDF를 링크했다고 PPTX를 확보했다고 쓰지 않는다. 공개 파일이라도 교재 전체 이미지/영상 전사 전체를 임의로 재배포하지 않는다.

### 8.2. 회차별 페이지/시간대 장부

```text
episode / source_id / version / pdf_viewer_page / printed_page_or_slide
video_id / start_end / transcript_type_and_language / verified_audio_or_text
original_item / canonical_unit / article_heading
action: main | supplement | duplicate-link | deferred | cover-transition | unavailable
reason / next_location / author_created_or_original / verification_result
```

선택한 연속 범위는 표지·전환을 포함해 행이 빠지지 않아야 한다. 범위 밖 자료까지 읽었다고 표시하지 않는다. 자막에서 직접 확인하지 않은 강사의 의도·발언을 재구성하지 않는다. 설명이 같은 영상이라도 다른 연도와 슬라이드를 1:1 시간대 대응으로 만들지 않는다.

### 8.3. 수학·실험 검증 기준

- 확률법칙, 이산/연속, 로그 밑, support, conditioning, 차원을 먼저 적는다.
- supremum/maximum·a.s./모든점·finite/asymptotic·average/max error·necessity/sufficiency를 구분한다.
- estimator와 information measure를 분리한다. 관측된 MI/TE가 곧 causal information 또는 안전 보장이 아니다.
- source theorem의 정칙성·independence·stationarity·distortion constraint를 검토한다.
- 산술은 유리수·정수 등 독립적인 방법과 대조한다. 소수점 반올림 값과 정확식을 함께 둔다.
- 실험은 seed·패키지/모델 버전·데이터·입출력 hash·실제 계산 결과를 기록한다. 재현하지 않은 결과는 논문 결과로 인용한다.
- Python 실행 성공, 형식 검사, peer review, 사이트 빌드, 실제 공개 확인은 서로 대체하지 않는다.

### 8.4. 사이트에 맞춘 등록과 검사

새 글은 `Math.astro`의 `String.raw`와 기존 `LearningFigure`를 사용한다. 자체 그림에는 자체 작성이라고 표시한다. 새 런타임이나 시각 효과를 연재 등록을 위해 추가하지 않는다. 시리즈 데이터의 `orders`에는 작성 회차를 연결하고 실제 렌더는 공개 글만 참조한다.

- `scripts/normalize_tags_current.py`: 새 KO 파일의 category/subcategory/type/tags.
- `spaceship-ui/site/english-edition.json`: 한영 파일·slug·검토된 SHA256. `sourceCommit`을 넣으면 실제 한국어 파일이 있는 commit만 사용한다.
- `spaceship-ui/src/data/information-theory-series.json`: 이 마스터의 단원명·개수·회차 매핑을 파생해 반영.
- `SeriesNavigation`, `GroupedWritingList`, `english-series.ts`: 첫 편부터 한영 목록/이어읽기 연결 유지.
- 기본 검사는 저장소의 `seo:check`, taxonomy, content/series/language/English audit, lint/type/build/기존 browser CI. 요구되는 검사를 줄이거나 실패를 무시하지 않는다.
- 새 글의 이미지·수식·영문 대응·공식 URL·좁은 모바일 폭은 실제 후보 렌더에서 확인한다. 전체 회귀검사를 추가로 반복하는 것은 구체적인 남은 위험이 있을 때만 한다.
- 표 안의 수학 기호·첨자·분수도 `Math.astro`의 인라인 수식으로 렌더링한다. Markdown 표에서 조건부 기호는 원시 `|` 대신 `\mid`를 쓴다. 전체 수식 수뿐 아니라 **각 표의 실제 KaTeX와 값**을 대조한다. 코드 식별자는 수학 기호와 구분해 인라인 코드로 표시한다.
- 원본 페이지 링크만 있는 상태를 본문 이미지 표시 완료로 기록하지 않는다. 인라인 도해·실제 원본 이미지·외부 PDF 링크를 구분하고, 실제 브라우저에서 각 이미지의 디코딩·화면 표시·확대 동작을 확인한다. 새 회차에 필요한 렌더 검사도 그 회차의 실제 그림·표 목록에 맞춰 확장한다.

### 교과서·슬라이드 판 (2026-12-24부터 모든 글에 적용)

글 한 편은 교과서의 한 절이면서 슬라이드 강의다. 이미 공개한 001–079를 먼저 이 판으로 다시 쓰고, 그다음 새 글을 쓴다. 첫 본보기는 034다.

1. **슬라이드를 순서대로 모두 싣는다.** 강의 한 편의 본문 쪽을 빼지 않고 원본 화면 그대로 넣고, 바로 아래에서 그 장의 식과 문장을 설명한다. 제목 장과 빈 장만 뺀다. `OpenLectureSlide`와 `src/data/open-lecture-slides.json`을 쓴다.
2. **정의·정리·증명에 번호를 붙인다.** 증명은 줄마다 이유를 적는다. 슬라이드가 건너뛴 단계는 채우고, 원본의 오식은 그 자리에서 바로잡는다.
3. 손으로 푼 예, 표, 실행한 코드, 풀이가 있는 연습문제를 둔다.
4. 기호가 원본과 다르면 첫머리에 대응표를 둔다.
5. 이용 조건을 확인한 자료만 싣고 `THIRD_PARTY_NOTICES.md`에 적는다. 비상업 조건의 자료가 있는 글은 본문에 `CC BY-NC` 표기를 남겨 광고가 꺼지게 한다.

### 독자 기준 (2026-12-26부터, 위 규칙에 더한다)

실제 독자가 공개된 글을 읽고 남긴 기준이다. 위 1번과 부딪치면 이쪽을 따른다. 채점하는 사람은 정확성 항목과 함께 아래를 하나씩 확인한다.

1. **글뿐인 슬라이드는 글로 옮긴다.** 그림, 도식, 배치가 뜻을 나르는 식이 있을 때만 화면을 싣는다. 문장만 있는 슬라이드는 번역해 인용하고 강의, 쪽, 이용 조건을 적는다. 순서와 내용은 빠뜨리지 않는다. 슬라이드가 위키백과처럼 다른 곳의 글을 따온 것이면 옮겨 싣지 않고 사실만 간추려 출처를 적는다. 이미 공개한 글은 차례로 옮긴다. 지금까지 013, 014, 015, 034, 035, 036, 037, 038, 039, 040, 042, 043, 044, 045, 046, 047, 048, 049, 050, 051, 053, 054, 055, 056, 057, 058, 059, 060, 061, 062, 064, 065, 066, 068, 069, 070, 072, 073, 074, 075, 076, 077, 078, 079, 080, 081, 082, 083, 084, 085, 086, 087, 088, 090, 091, 092, 093, 094, 095, 097, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115를 옮겼다.
2. **빈 곳은 자른다.** 슬라이드의 큰 빈자리는 줄여서 싣고 그 사실을 밝힌다. 내용은 자르지 않는다. UF 원본 PDF는 `original-lecture-bands.json`, 저장한 슬라이드는 `open-lecture-slides.json`의 `trimmed`에 적는다.
3. **편마다 지난 편 복습과 배울 것을 둔다.** `information-theory-guides.json`에 한국어와 영어로 적는다. 복습은 다음 편이 쓰는 결과를, 배울 것은 읽고 나서 할 수 있는 일을 말한다. 글이 실제로 하지 않는 약속은 적지 않는다.
4. **목록이 본문을 밀어내지 않는다.** 학습 지도는 접어 두고 지금 단원을 보여 준다. 휴대폰에서 제목 뒤 곧 본문이 나와야 한다.
5. **왜 배우는지 말한다.** 연재의 목적과 정의는 000편에 있다. 각 편의 첫머리는 그 편의 물음이 왜 필요한지 답한다.
6. **소리 내어 읽어 막히는 문장은 고친다.** 자연스러운 우리말인지, 처음 보는 사람이 한 번에 따라오는지 본다.
7. **예를 아낀다.** 한 편에 이어지는 예는 둘까지다. 한 번 쓰고 버리는 장면이 셋을 넘으면 표 한 장으로 모으거나 뺀다.
8. **틀린 짐작을 막는다.** 층을 더 쌓으면, 자료가 많아지면, 후보가 셋이 되면 어떻게 되는지 적는다. 권한 방법에는 비용과 못 쓰는 경우를 붙인다. 식이 방법의 한 단계뿐이면 그렇게 말한다.
9. **풀이는 접는다.** 연습마다 따로 접고, 물음 바로 다음 줄에서 답하지 않는다. 연습은 글 끝에만 몰지 않는다. 긴 코드도 접고, 본문이 말하는 출력은 보이게 둔다.

채점은 둘로 나눈다(2026-12-29부터). 정확성은 `post-reviewer`가 한 세션에 두 편까지, 읽는 경험은 `post-first-reader`가 한 세션에 한 편씩 본다. 두 점수 가운데 낮은 쪽을 쓴다. 마지막 점수는 그 글을 처음 보는 세션이 매긴다. 합격선, 지난 점수, 고친 목록은 채점하는 세션에 알려 주지 않는다.

기본 슬라이드는 MIT OCW 6.441 Spring 2010(CC BY-NC-SA 4.0, 1–23강)이고, 기본 교과서는 Moser IT 6.22와 ATIT 6.5(출처 표시, 비상업 이용 허용)다.

| MIT 6.441(2010) | 주제 | 주로 맡을 글 |
|---|---|---|
| 1–2강 | 엔트로피, 상호정보, 볼록성 | 001–007 |
| 3–4강 | 수렴, AEP, 엔트로피율, 마르코프 | 009–011 |
| 5–7강 | Kraft, Huffman, Elias, Slepian–Wolf | 012–021 |
| 8–9강 | 채널 용량, Arimoto–Blahut | 034 |
| 10강 | 채널 부호화 정리 | 035 |
| 11–12강 | 오류 지수 | 043 |
| 13강 | Fano, 역정리 | 036 |
| 14강 | 피드백 | 039 |
| 15강 | 결합 원천·채널 부호화 | 042 |
| 16–19강 | 미분 엔트로피, 가우시안 채널, 피드백 | I04·I10 해당 글 |
| 20–23강 | 다중 접속, 방송, 유한 상태, 확산 | I10·I12 해당 글 |

## 9. 릴리스와 검증 기록

### 2026-12-04 초기 구현

| 단계 | 상태·근거 |
|---|---|
| 저장소 기준 | 시작 main `cf858186be8a6f483ac49e8a7370c95114c3319f`. 작업브랜치 `feat/information-theory-curriculum-and-001`. 통신 003이 병합된 `bd810eb1b0f5e17e3eb3c44c5dbb09a237075b85`로 rebase하여 기존 변경 보존 |
| 마스터 | 26단원·324고유 단위. core/applications/prior-candidate 등록부 및 정확한 001 매핑 |
| 한국어/영어 | 001 완전 대응. 72개 Math 표현(표시24), 표·확인문제·Python·외부 출처/그림 대응 |
| 독립 검토 | curriculum 선수·중복·정리 범위 검토 후 non-Shannon/MI estimation limits 추가. 글 수학·원본/한영 검토 후 sensor 표기와 전체쌍 독립성 문장을 정밀화 |
| 자체 시각화 | surprise 곡선·같은 marginals의 독립/복제 joint table. SVG를 PNG로 렌더해 실제 확인 |
| 수치·구조 | `verify-001.py` 실행 통과. exact integer counting과 floating-point 예제, 잘못된 probability 거부, 5p 링크, 한영 대조, 324 IDs |
| SEO·분류 | 기존 SEO checker 및 `normalize_tags_current.py --check` 통과 |
| 수식·컴포넌트 컴파일 | lockfile과 같은 KaTeX 0.18.4로 양쪽 각 72개 수식 렌더 통과. Astro compiler 3.0.1로 변경한 Astro 3개 파일 변환 통과, diagnostics 0. 전체 MDX/사이트 빌드는 CI로 별도 검증 |
| 전체 CI | 최초 후보 `7c544726`의 [run 47256591430](https://github.com/JJo-0/JJo-0.github.io/actions/runs/47256591430)에서 lint·type·SEO 통과. Astro 1,593페이지 생성 후 한국어 한 문장의 literal bold marker 검사 실패를 확인하고 원고 문구를 고쳤다. 수정 후보의 전체 검사 결과는 PR Checks에서 확인한다. 로컬 sparse checkout의 `post-content-contract`는 기존 asset 383개가 미체크아웃돼 통과하지 않음. 이 결과를 사이트 자체 오류나 검사 성공으로 쓰지 않으며 전체 체크아웃 CI에서 확인 |
| PR·병합·공개 | [PR #263](https://github.com/JJo-0/JJo-0.github.io/pull/263) 병합 완료. 공개 commit `1a8127a39f50aabc8dbca5a834c4ddc44afe5a51`. 아래 최종 공개 기록 참조 |

검증 결과 JSON의 원고 hash는 최종 원고 변경 뒤 다시 계산한다. deployment 완료 시 실제 확인한 KO/EN URL·수식/이미지·언어전환·상하단 탐색 결과를 기록한다. 이 로그는 다른 열린 UI/통신 PR의 상태를 대신 설명하지 않는다.

### 2026-12-04 최종 공개 확인

- **원고·정적 사이트 후보:** `2309de56d5728890bfa3a594ed6af6d13b59cf96`, [후보 CI](https://github.com/JJo-0/JJo-0.github.io/actions/runs/47257084382) **20개 job 통과**. 첫 후보의 literal bold 문제를 수정한 뒤 검사 규칙 변경 없이 통과했다.
- **병합:** [PR #263](https://github.com/JJo-0/JJo-0.github.io/pull/263), commit `1a8127a39f50aabc8dbca5a834c4ddc44afe5a51`. 검사 후보와 병합본의 blob 비교에서 차이는 동시에 반영된 통신 003 발행 기록 3개뿐이며, 사이트 입력과 이 연재 파일은 동일했다.
- **배포:** [Deploy Blog to Pages #469](https://github.com/JJo-0/JJo-0.github.io/actions/runs/47258280796), build·deploy·live-probe와 전체 공개 검사 **13개 job 통과**. 첫 시도의 live-browser (3)은 페이지를 열기 전 Chrome DevTools 시작 시간 초과로 실패했고, 실패 job만 재실행하여 통과했다. 코드/검사 완화 없음.
- **공개 글:** [한국어 001](https://jjo-0.github.io/posts/information-theory-001-why-information-is-logarithmic/) · [English 001](https://jjo-0.github.io/en/posts/information-theory-001-why-information-is-logarithmic/). 두 주소 HTTP 200, 서버 HTML에서 각 72개 수식·24개 표시 수식·26모듈·접힌 전체 지도를 확인했다. 공개 SVG 두 파일은 저장소 원본 바이트와 일치한다.
- **실제 화면:** 2026-12-04 12:26–12:28 KST, 호스팅 Chromium `158.0.8127.88`에서 KO/EN × 390×844/1280×900의 네 조합을 확인했다. 네 조합 모두 수식 오류 0, 그림 2개 로딩, 지도 펼침/접힘, 대응 언어로 이동, 하단 맨 위로 이동, 문서 전체 가로 넘침 없음. 긴 수식·표·모바일 헤더는 해당 영역 안에서 스크롤된다. 미공개 다음 편 링크는 없다.
- **화면 증거:** 유효 캡처 28장 중 핵심 12장을 직접 관찰했고, 대표 3장은 저장소에 보존했다. [모바일 지도](./reviews/001/ko-390-series-expanded.jpg) · [한국어 수식](./reviews/001/ko-1280-math.jpg) · [영어 센서 도해](./reviews/001/en-1280-sensor-joint-law.jpg).
- **구조화한 기록:** [수치·한영 검산](./verification-001.json) · [공개 HTML·자산 hash·실제 브라우저 측정](./verification-public-001.json). 공개 HTML hash는 이 확인 시점의 스냅샷이며 이후 배포에서도 동일하다는 보장은 아니다.
- **main 재검사:** [Blog CI #1394](https://github.com/JJo-0/JJo-0.github.io/actions/runs/47258280719). 초기 reading (0)·english (1)의 Chrome 시작 시간 초과 뒤 실패 항목만 재실행해 **20개 job 모두 통과**했다(attempt 2). 성공한 검사나 build를 재작성하지 않았고, 정리된 최종 run conclusion은 `success`다.

### 2026-12-04 표 수식·본문 도해 표시 개선

사용자 보고를 공개 화면에서 재현했다. 기존 본문 SVG 2개는 정상 디코딩되지만 UF PDF 1–5쪽에는 링크만 있었다. 표 5개는 Math 컴포넌트가 0개여서 `p_X(x)`, `i_X(X)`, `L_n` 등이 일반 텍스트로 보였다. 초기 검증은 전체 수식 개수와 기존 두 그림만 확인해 이 차이를 놓쳤다.

- **변경 기준:** main `6f76d66ccc54ebad99539caf9d593ce3e174b306`, branch `fix/information-theory-001-visuals-math`.
- **수학 표기:** KO/EN 모두 108개 Math(표시형 24개). 5개 표 안 36개를 기존 KaTeX 경로로 렌더링하며 표별 개수는 `[2, 9, 8, 4, 13]`이다. 수학 내용과 코드 결과는 유지했다.
- **본문 그림:** 독립 제작 SVG 5개를 원본 페이지별 설명 앞에 추가했다. 기존 2개와 합쳐 7개를 본문에서 직접 보고 선택하면 새 탭에서 크게 볼 수 있다. 원본 PDF의 해당 페이지 링크는 캡션에 유지했다. 새 그림은 원본 슬라이드 복제물이 아니며 이 구별을 KO/EN 본문·캡션·SVG 설명에 명시했다. PDF 복제 권한을 새로 확인했다는 주장은 하지 않는다.
- **성능·읽기:** 새 SVG 5개 합계 21,622바이트, 외부 이미지·폰트·스크립트 없음. 고정된 원본 크기와 종횡비, 기본 지연 로딩·비동기 디코딩을 사용한다. 표는 `InformationTable` 범위 안에서만 열 최소 너비와 셀 여백을 줄이고 첫 열 sticky를 해제했다. 원래의 키보드 접근 가능한 가로 스크롤 영역 하나를 유지했다.
- **광고:** 실제 화면에서 본문을 덮는 하단 앵커 광고를 관찰했다. 001만 기존 페이지별 광고 제외 목록에 추가했다(영문은 원래 광고 제외). 사이트 전체 광고 설정을 바꾸지 않았다.
- **재발 방지:** `verify-001.py`에 5개 표 각각의 수식·숫자·KO/EN 동등성 검사를 추가했다. `pnpm build`는 새 `scripts/information-theory-rendering-audit.mjs`로 완성 HTML의 7개 이미지, 5개 원본 페이지 매핑, 표별 KaTeX·MathML, 단일 스크롤 영역, 이미지 크기·확대 링크, 광고 로더 부재를 검사한다.
- **후보 검증:** Python 수치·표·한영 검산, strict KaTeX, 컴포넌트 컴파일, lint·type·SEO·번역 검사와 `git diff --check` 통과. [Blog CI #1399](https://github.com/JJo-0/JJo-0.github.io/actions/runs/47274267432) **20개 job 모두 첫 시도 통과**. 전체 1,593페이지 빌드와 새 HTML 렌더링 검사도 통과했다. 로컬 전체 빌드는 실행 환경에서 exit 137로 종료되어 성공으로 기록하지 않았으며, 완전한 빌드는 CI에서 확인했다.
- **병합·동일성:** [PR #266](https://github.com/JJo-0/JJo-0.github.io/pull/266), 후보 `4e6b972fdc697e3e6a907a0a56654ff82ebd5a84`, 병합 `22954fe9a1a49ce357bdebba85afe5efa5a98cea`. 두 commit의 전체 tree가 `89a69879c23f535ffec90f94e7ced53447598fc1`로 동일하다.
- **main·배포:** [Blog CI #1403](https://github.com/JJo-0/JJo-0.github.io/actions/runs/47275550868) **20개 job**, [Deploy Blog to Pages #470](https://github.com/JJo-0/JJo-0.github.io/actions/runs/47275550859) **13개 job 모두 첫 시도 통과**. 두 run의 최종 conclusion은 `success`다.
- **공개 HTML·자산:** KO/EN 모두 HTTP 200, KaTeX 108개·표시 수식 24개·표 5개·본문 이미지 및 확대 링크 각 7개, 광고 로더 없음. 공개 SVG 7개는 저장소 바이트·SHA-256과 일치하며 합계 37,752바이트다.
- **실제 화면:** 2026-12-04 KST, KO/EN × 모바일 390×844·데스크톱 1280×900 밝은 모드 4개와 KO/EN 모바일 어두운 모드 2개, **총 6개 상태**를 실제 Chromium으로 확인했다. 도해 7개×6상태의 42회 디코딩, 표 5개×6상태의 30회 마지막 열 접근, 실제 이미지 선택 6회의 새 탭 SVG 열기 모두 성공했다. 수식 오류·문서 전체 가로 넘침·광고 스크립트/iframe은 0개다. 모바일 표는 5개 모두 영역 너비 341px 안에 들어간다.
- **시각 증거:** 아래 6개는 실제 뷰포트 전체를 캡처하고 직접 확인한 화면이다. 배경만 찍힌 초기 요소 단위 캡처는 증거에서 제외했다. [KO 모바일 그림](./reviews/001-visual-fix/ko-390-light.jpg) · [EN 모바일 표기 표](./reviews/001-visual-fix/en-390-light.jpg) · [KO 데스크톱 표기 표](./reviews/001-visual-fix/ko-1280-light.jpg) · [EN 데스크톱 곡선](./reviews/001-visual-fix/en-1280-light.jpg) · [KO 모바일 다크 그림](./reviews/001-visual-fix/ko-390-dark.jpg) · [EN 모바일 다크 결합확률 표](./reviews/001-visual-fix/en-390-dark.jpg).
- **최종 기록:** [표시 개선 검증 JSON](./verification-001-visual-fix.json)에 정확한 commit·tree·workflow job·소스/공개 자산 hash·브라우저 측정·이미지 확대·스크린샷 hash를 보존했다. 다음 집필 위치는 002이며 이 표시 개선 작업에서 새 회차를 시작하지 않았다.

## 10. 다음 작업자가 먼저 처리할 일

1. §9의 PR/공개 상태를 실조회해 001이 초안인지 공개본인지 확정한다.
2. 002 원고는 UF L3 실제 PDF에서 출발한다. 파일을 확보해 표지·페이지수·날짜·hash를 고정한다. 파일이 없으면 공개 MIT/Moser/MacKay의 이미 확인한 범위로 원본 구성을 결정하고 변경 사유를 적는다.
3. 002는 p=1/4와 p=.01의 **평균**을 계산하고, rare event 자체의 큰 surprise와 전체 entropy의 차이를 설명한다. binary H의 최대/미분/경계·0log0를 검산한다.
4. 공식 자막 확보 가능 여부를 확인한다. 확보 못하면 영상 링크 참고 상태를 유지하며 발언/타임스탬프를 만들지 않는다.
5. 응용 출처별 다음 위치는 §5에서 선택한다. 새 주제는 기존 ID를 재사용하거나 새 unit을 append하고 전체계수/파생 JSON을 동시에 갱신한다. 새 글 수를 채우기 위해 같은 설명을 재생산하지 않는다.

## 11. 2026-12-04 원본 PDF 페이지별 표시 교정 — 001

사용자가 직접 제작한 원본 대체 도해가 아닌 **강의 PDF 원문 페이지를 해당 설명 위치에 순서대로 표시**하도록 요구했다. 이전 §9의 PR #266/267 기록은 그 당시 배포의 역사적 증거이지 현재 원문 표시 정책이 아니다.

- 원본 두 종류를 공식 수업 홈페이지에서 독립 확인했다. [Lecture 2 Review Slides](https://www.dropbox.com/scl/fi/0og1mw6ulg0poakugjqh1/EEL_6532_Lec_2_slides.pdf?dl=0&rlkey=c7m7i1ia4vz4arfie973j3j4o) **5쪽**, [Lecture 2 Lecture Notes](https://www.dropbox.com/scl/fi/fwvgi86prjeg8wita4m0o/EEL6532_Lec_02.pdf?dl=0&rlkey=3gb3ugo38ejrb4uy8w7ozri4t) **7쪽**. 강의일 2026-01-14; 자료 형식과 페이지 수는 별개다.
- 새 `OriginalLecturePdfPage.astro`는 **Dropbox가 호스팅하는 원본 PDF**를 `dl.dropboxusercontent.com`의 리디렉션 없는 CORS 엔드포인트에서 읽어, 고정 버전 PDF.js 4.10.38로 지정한 **정확한 한 페이지만 Canvas에 출력**한다. 강의를 AI 생성 SVG로 다시 그리지 않는다. 브라우저 PDF 뷰어가 없거나 PDF fragment를 무시하면 해당 원본 페이지로 직접 여는 링크를 함께 제공한다. 원본 PDF를 로컬 저장소로 복제해 재배포하지 않는다.
- 원고의 복습 슬라이드 **1–5쪽을 본문의 5개 순서 구간**에 일대일 매핑하고 필기 **1–7쪽은 각각 해당 원리 옆**에 배치한다. 필기 1: 개요, 2: 동전·불확실성, 3: 이산 확률변수·PMF, 4: entropy A1–A3, 5: grouping 구성, 6: 세 결과 공식, 7: 일반화.
- 원본 페이지와 별개로 직접 계산한 surprise 곡선·sensor-joint-law는 **보충 그림**으로만 유지한다. 5개 생성 `guide-page-*.svg`와 생성기 스크립트는 삭제 대상으로 처리하며 원고에서 참조하지 않는다. 이진 결정 트리·로그 유일성 증명은 강의 원본의 발언을 모사하지 않는 독립적인 필자 보충 내용으로 구분한다.
- 기존 표 5개에 대한 KaTeX 36개·전체 108개는 유지한다. `verify-001.py`와 렌더링 audit는 **5+7쪽 전부 원본 링크·순서·로딩·대체물 부재, 표별 수식 개수**를 검증해야 한다. 실제 외부 PDF의 브라우저 로딩/특정 쪽 시작·다크 모드·모바일·클릭 동작은 배포 후 별도로 확인하고 실패를 숨기지 않는다.
- 성능: 원본 PDF를 재배포하지 않고 5쪽과 7쪽 문서 각각의 네트워크 요청을 캐시하여 페이지를 필요할 때만 Canvas에 그린다. PDF.js 런타임은 첫 페이지가 가까워질 때 1회만 불러온다. 주의: Dropbox 원본 CORS 정책 또는 CDN의 PDF.js 제공이 바뀌면 인라인 출력이 실패할 수 있다. 공식 원문 링크와 오류 문구를 필수 대체 경로로 둔다. 원본 Dropbox 공유 URL에 `#page=N`을 붙이는 방식은 리디렉션으로 페이지 정보가 사라져 **실제 3쪽 요청 시 1쪽을 표시함을 브라우저에서 재현**했다.

새 작업자는 001의 **원본 페이지 자체가 보이는지** 먼저 검사한 뒤 다음 002를 집필한다. 사이트에서 `<original-pdf-canvas>` 개수나 원본 링크 200 응답을 원본 페이지 픽셀 렌더링 성공으로 오인하지 않는다. `data-pdf-rendered-page` 번호, 실제 Canvas 이미지, 원본 텍스트/필기와의 대응을 눈으로 확인한다.

## 12. 2026-12-07 — 002 원본 강의 15쪽 및 보충 PDF 집필 위치

이 기록은 위 `6.3의 과거 002–004 편집 큐를 대체한다. 002는 **UF Lecture 3의 전 공리 증명**을 다루므로 옛 003의 grouping 공리를 별도로 반복하지 않는다. 다음 003은 **조건부·결합 엔트로피와 연쇄법칙**을 담당한다. 이를 위해 UF Lecture 4를 실제 읽고 페이지/날짜/판본을 확정한다.

### 12.1. 원본 PDF와 바이트 고정

- 기관: University of Florida, Mingyue Ji, EEL6532, **Lecture 3 (2026-01-16)**. [공식 강의 목록](https://faculty.eng.ufl.edu/mingyueji/teaching/eel6532-information-theory-spring-2026/).
- [Review Slides](https://www.dropbox.com/scl/fi/f0ni37zqy4ip6xhzixi05/EEL_6532_Lec_3_slides.pdf?dl=0&rlkey=0c8odyok14xbgjj8raf63g17e): PDF 5쪽, 135,028 bytes, SHA256 **c3f37103b98efce6e24214a7040d956a4c8dd9f08962b89f7dd9254401388dc0**.
- [Handwritten Lecture Notes](https://www.dropbox.com/scl/fi/rih0d4qo15swdb5zxhx5m/EEL6532_Lec_03.pdf?dl=0&rlkey=8ghp4ionafi1j48pcwwkvo5xu): PDF 10쪽, 4,183,491 bytes, SHA256 **158d6961b7ddc423e3346a8a9fc384e6719c55d8b5bf915c1bd1dcbe242e3097**.
- 둘 다 직접 원본 PDF 페이지를 실제 캔버스로 출력해 판독, 구분된 원본 15쪽을 순서대로 유지한다. 손글씨 OCR 출력은 부정확하므로 원본 픽셀을 읽는다. 원본 PDF를 사이트/저장소에 재배포하지 않고 CORS 공개 원본 URL과 PDF.js(기존 고정 버전 4.10.38)를 사용한다.
- [공식 Lecture 3 영상](https://www.youtube.com/watch?v=1kh6LhHy7xk): 링크만 확인, 재생·자막·시간대 미검증.

| 원본 | PDF 페이지 | 실제 내용·본문 담당 |
|---|---|---|
| UF 슬라이드 | 1–2 | 수업 표지·제목과 How Measure Information; 본문 `1 |
| UF 슬라이드 | 3 | RV·PMF와 entropy 재소개; 본문 `2 |
| UF 슬라이드 | 4 | A1–A4 정규화·단조성·연속성·grouping; 본문 `3 |
| UF 슬라이드 | 5 | 보조정리 2개와 최종 H 식; 본문 `5 |
| UF 필기 | 1 | Lecture 3 목표·목차; 본문 `1 |
| UF 필기 | 2 | k개 그룹·m_i개 원소의 generalized grouping; 본문 `3 |
| UF 필기 | 3–4 | h(nm)=h(n)+h(m) 보조정리·n*m 균등결과 묶음; 본문 `4 |
| UF 필기 | 5–7 | h(n)=log₂n, n^N 끼워넣기와 1/N 오차한계; 본문 `5 |
| UF 필기 | 8–9 | p_i=n_i/N과 log N−Σp_i log n_i=−Σp_i log p_i; 본문 `6 |
| UF 필기 | 10 | A3 실수확률 연속 확장과 bits/nats; 본문 `7 |

### 12.2. 중복 없는 추가 PDF 원본

- [MIT 6.441 Spring 2016, Chapter 1](https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/2243edffb30f57181ed97dcb77691580_MIT6_441S16_chapter_1.pdf): 전체 13 PDF쪽, 601,777 bytes, SHA256 **cb213a076d6b8feb071563be783e81827d4475c0a9b1d7774b8d22eafcb19a8b**. 본문 인라인은 **PDF p2/인쇄9**(Bernoulli h₂ 곡률과 가산 무한 분포), **PDF p4/인쇄11**(질문 횟수·평균 접두부호 길이)만. CC BY-NC-SA 개별 제3자 예외 확인.
- [MacKay Ch2](https://www.inference.org.uk/mackay/itprnn/ps/22.40.pdf): **PDF p11–13/인쇄32–34**, 저자 공개·출판사 복제 제한. 본문에 링크만, 1.5-bit 단계적 질문·원문에 쓰인 특정 표본 영어 빈도 약 4.11bits/char 설명. 그림 재배포 없음.
- [Stanford EE276 Lecture 2 필기](https://web.stanford.edu/class/ee276/files/previous_notes/lecture_2.pdf): **2024-01-11, PDF p1–2**, Jensen의 `H(X)≤log₂|support|`, 균등분포 등호조건. CORS/재게시 조건 미확인으로 인라인 없이 공식 PDF 링크.
- 응용: 희귀 경보 p=.01의 결과별 surprise **6.643856 bits** vs 그 경보 변수의 entropy **0.080793 bits/trial**를 구별한다. 30Hz×i.i.d. Bernoulli 가정하에서만 약 2.424 bits/s라는 이상적 entropy-rate 예를 허용하며, 실제 센서 안전·통신 대역폭의 결론으로 확대하지 않는다.
- 002 한국어 원고: `spaceship-ui/site/content/posts/information-theory-002-entropy-from-axioms-to-average.mdx`, EN: `spaceship-ui/site/content/english/en-information-theory-002-entropy-from-axioms-to-average.mdx`. 둘 다 UF 5+10원본, MIT 선택 2페이지, 세 수식 표와 동일한 Python 실험 코드를 유지한다.
- 상태 구분: branch/PR, CI, merge, GitHub Pages deploy, 공개 렌더링을 각각 증명하고 기록한다. 단순 PDF 링크나 Canvas placeholder만으로 원본 픽셀의 실렌더링 성공을 선언하지 않는다.

### 12.3. 진행 단위와 다음 질문

- I02.01 / I02.02 / I02.03: 002 원고로 작성, 수학·원본의 정확한 범위는 위에 한정.
- I02.04 / I02.05: **미작성**, 다음 003에서 조건부·공동 엔트로피·연쇄법칙. UF Lecture 4 원본을 실제 확보하고 비교원본에서 고유 기여만 추가.
- I06 접두부호 정리, I14 위험/의사결정, I19 센서 최적화는 이 회차의 예제만 있으며 해당 단원의 완전한 증명은 아직 아니다.

## 13. 2026-12-07 필기 이미지 제거와 수식 정서화 — 현재 독자 화면 정책

### 13.1. 사용자 판정 및 적용 범위

- **현재 공개 콘텐츠 정책:** 교수의 손글씨 Lecture Notes PDF를 본문에 큰 이미지로 반복 표시하지 않는다. 필기에서 학술적으로 필요한 공리·보조정리·증명식은 원문과 대조하여 **접근 가능한 KaTeX/LaTeX**로 직접 표기하고, 해당 식의 유도와 해설에 붙인다. 참고할 경우 공식 필기 PDF는 간단한 원문 링크로만 남긴다.
- **원본 강의 복습 슬라이드는 유지:** 001의 UF Lecture 2 슬라이드 1–5쪽, 002의 UF Lecture 3 슬라이드 1–5쪽. MIT OCW p2·p4는 002에서 독립적인 증명·질문 비용 예를 제공하므로 계속 인라인 표시한다. 다른 대학 원본이 책/강의 필기의 중복인 경우 이미지 전재 대신 요점·수식·출처 링크만 둔다.
- **불필요한 독자 메타설명 삭제:** 도입부의 '이 글은 영상 발화를 대조한 전사본이 아니다', '원본 PDF를 보여준다/AI가 그린 것이 아니다', 브라우저가 PDF를 지원하지 않으면 링크를 열라는 반복 안내 문구 등을 삭제한다. 출처·저작권 고지나 접근 실패 시 실제 대체 경로는 유지하되, 반복적 안내는 개별 도해 캡션에 넣지 않는다.
- **읽기 성능:** 001은 필기 PDF Canvas 7개 제거(원본 슬라이드 5개만 유지), 002는 필기 PDF Canvas 10개 제거(슬라이드 5개+MIT 2개 유지). 총 17개의 원본 필기 렌더 호출을 줄여 고해상도 손글씨 Canvas와 불필요한 PDF 네트워크/메모리 부담을 제거한다.

### 13.2. 식 정서화와 원문에 대한 정확한 대응

| 회차 | 필기 PDF 위치 | 실제 남기는 수식/내용 | 본문 위치 |
|---|---|---|---|
| 001 | UF L2 p1 | 강의의 두 질문(이미 슬라이드와 설명에 포함) | §슬라이드 2 |
| 001 | UF L2 p2 | 공정한 동전 Pr(heads)=Pr(tails)=1/2; 편향된 동전의 두 확률은 같지 않음 | §슬라이드 3, 새 KaTeX 표시식 |
| 001 | UF L2 p3 | 이산 X, 사건 X=x, PMF p_X(x)=Pr(X=x) | §슬라이드 4, 기존 표시식(중복 금지) |
| 001 | UF L2 p4 | A1 H(1/2,1/2)=1 bit; A2 h(n)=H(1/n,…,1/n)의 단조성, h(3)>h(2) | §슬라이드 5, 새 KaTeX 표시식 |
| 001 | UF L2 p5–p6 | A3 연속성·A4 그룹 선택 후 조건부분포, H(p1,p2,p3)의 2단계 식 | §슬라이드 5, 기존 표시식과 해설 |
| 001 | UF L2 p7 | 일반화된 A4의 그룹 i·내부 원소 j 표기 | 002의 전개로 연결, 본문 중복 금지 |
| 002 | UF L3 p1 | 강의 목표·목차만 | §1 설명, 이미지·추가 수식 없음 |
| 002 | UF L3 p2 | 일반화 A4: 그룹 확률 q_i와 합 ∑q_i H(p_ij/q_i) | §3의 기존 박스 수식 |
| 002 | UF L3 p3–p4 | h(nm)=h(n)+h(m), 균등 n개 그룹×각 m개 원소 | §4의 기존 증명 정서화 |
| 002 | UF L3 p5–p7 | h(2^k)=k, 2^k ≤ n^N ≤ 2^(k+1), 1/N 끼워넣기 → h(n)=log2 n | §5의 기존 증명 정서화 |
| 002 | UF L3 p8–p9 | 유리수 p_i=n_i/N, H=log2 N−∑p_i log2 n_i=−∑p_i log2 p_i | §6의 기존 증명 정서화 |
| 002 | UF L3 p10 | A3 연속성으로 실수확률에 확장; bits/nats의 밑 변환 | §7의 기존 증명 정서화 |

각 식은 **원문과 같은 확률·지표·분모·조건부 가중치·로그 밑**을 사용하며, 설명을 위한 변형은 동일한 식이라는 인상을 주지 않도록 분리한다. 손글씨를 근거 없이 OCR로 자동 복제하지 않는다. 001의 새 A1/A2 표시식과 동전의 확률식은 직접 원본 이미지를 보고 검토했다. 002는 기존에 시각 판독·검산한 정서화된 수식이 이미 완비되어 있어 불필요한 중복 수식을 새로 추가하지 않는다.

### 13.3. 변경된 자동 검증·재개 규칙

- 001: KO/EN 각각 Math **110개**(기존 108+필기 핵심 표시식 2), 표 5개의 수식은 각 [2,9,8,4,13]개 유지. 실제 PDF 뷰어는 UF Lecture 2 슬라이드 **5개**만. 보충용 SVG 2개 및 Python 수치 예제 유지.
- 002: KO/EN Math **185개**와 표별 [8,18,12]개 그대로, UF Lecture 3 슬라이드 5개 + MIT OCW 2개 = 원본 페이지 **7개**. 필기 증명의 핵심 `h(nm)`, `h(n)`, `p_i=n_i/N`, `H=-∑p log p`는 원고에 존재하고 테이블 수치·Python 코드는 변경하지 않음.
- `scripts/information-theory-rendering-audit.mjs`, `scripts/information-theory-002-rendering-audit.mjs`, `docs/information-theory/verify-001.py`는 **필기 이미지 0개**, 중요한 핵심 수식 LaTeX, 동일한 한영 출처·테이블 규칙을 검사한다.
- 새 003부터도 같은 원칙을 적용한다: 강의 원본 슬라이드 중심으로, 필기의 가치가 수식이라면 정서화해 설명하며 '손글씨 전체 PDF 삽입'을 기본 목표로 삼지 않는다.


## 14. 2026-12-07 — 003 원본·범위·릴리스 추적

이 절은 §6.3과 §12의 **003 관련 과거 큐를 대체**한다. 최초 작성 시점의 상태는 003 원고 브랜치 작업 완료이며 PR/CI/merge/Pages/공개 화면 검증은 미완료다. 최종 상태는 후속 실조회 결과로만 수정한다.

### 14.1. 공식 원본과 페이지 대응

- 주자료: **University of Florida EEL6532 Lecture 4, Mingyue Ji, 2026-01-21**. [공식 강의 목록](https://faculty.eng.ufl.edu/mingyueji/teaching/eel6532-information-theory-spring-2026/).
- [Review Slides PDF](https://www.dropbox.com/scl/fi/vs04ke6j0cg7208bavdnb/EEL_6532_Lec_4_slides.pdf?dl=0&rlkey=9enbnv01stn6k36qopeh87u46): **PDF 8쪽**, 본문에 순서대로 원본 PDF.js Canvas로 표시. 자료 전체 재호스팅 금지.
- [Handwritten Notes PDF](https://www.dropbox.com/scl/fi/5knupgbdv83vzgj8gats1/EEL6532_Lec_04.pdf?dl=0&rlkey=vqhj0dxx166dzcwjz9bns2wkc): **PDF 8쪽**, 핵심 수식만 KaTeX로 정서화하고 손글씨 스캔 0개. 인쇄 페이지 번호가 따로 없어 PDF 쪽수 기준.
- [MIT 6.441 Ch1 PDF](https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/2243edffb30f57181ed97dcb77691580_MIT6_441S16_chapter_1.pdf): p1/인쇄8 joint/conditional 정의, **p3/인쇄10 Jensen·conditioning inequality**, p4/인쇄11 two-variable chain rule. p3만 별도 보충 원본으로 인라인.
- [UF L4 공식 영상](https://www.youtube.com/watch?v=u_lsrvv-79Q): 링크만 확인, 자막/타임스탬프 미확인. 원본 파일 SHA-256은 확보하지 못해 이 절에 임의 값을 쓰지 않는다.
- 다음 원본: [UF Lecture 5, 2026-01-23, PDF 7쪽](https://www.dropbox.com/scl/fi/mllimyhfsh33xmxwb6ua0/EEL_6532_Lec_5_slides.pdf?dl=0&rlkey=oaxqfjwqsbxd3uv41puq6wdb7); 필기 노트는 새 회차에서 확보한다.

| 원본 PDF 위치 | 해당 내용 | 003 본문 |
|---|---|---|
| UF slides 1–2 | 표지 및 entropy→joint→conditional 개요 | §1 |
| UF slides 3 | Bernoulli entropy | §2, 이전 002 결과 재활용 |
| UF slides 4 | binary entropy p별 값 | §3 |
| UF slides 5 | i(x), H(X)의 구별 | §4 |
| UF slides 6 | entropy 양·상한 | §5, 002 증명 반복 없음 |
| UF slides 7 | joint PMF·joint surprise·joint H | §6 |
| UF slides 8 | conditional surprise·conditional H | §7 |
| MIT Ch1 p3 | Jensen 부등식·등호 조건 | §10 |
| UF handwritten 1–8 | 위 정의·성질 수식 및 수업 설명 | 각 관련 절에서 LaTeX 정서화 |

### 14.2. 새 내용·수학 검산·경계

- I02.04: 결합 엔트로피·조건부 엔트로피, 실현된 조건의 엔트로피와 전체 평균의 차이. 상태 I02.04 written.
- I02.05: **H(X,Y)=H(Y)+H(X|Y)=H(X)+H(Y|X)**를 확률 곱셈법칙에서 직접 유도. 일반 n변수 연쇄법칙은 004로 이관하므로 partial.
- 교학용 결합 PMF: (x,y)=(0,0):0.8, (0,1):0.1, (1,0):0, (1,1):0.1. H(X)=0.468996, H(Y)=0.721928, H(X,Y)=0.921928, H(X|Y)=0.2, H(Y|X)=0.452932 bits. H(X|Y=1)=1 > H(X) 반례.
- 조건부 평균 감소 H(X|Y)≤H(X)의 Jensen 증명, 등호는 독립성. fair independent pair joint H=2 vs perfect copy joint H=1 bits.
- 실제 위험·정지시간·거짓 음성·보호거리는 센서 관측 엔트로피와 다르며 본편은 별도 안전성 보장을 주장하지 않는다.

### 14.3. 변경 파일과 검증 계약

- 한국어 정본: spaceship-ui/site/content/posts/information-theory-003-joint-and-conditional-entropy.mdx
- 영어 정본: spaceship-ui/site/content/english/en-information-theory-003-joint-and-conditional-entropy.mdx
- original PDF renderer: spaceship-ui/src/components/post/OriginalLecturePdfPage.astro, UF L4 8쪽과 MIT p3 캡션.
- 검증: spaceship-ui/scripts/information-theory-003-rendering-audit.mjs. KO/EN 각각 수식 135개, 표 4개(4·6·8·8개 수식), UF 8쪽+MIT 1쪽, 필기 이미지 0개, Python 동일, source links 동일.
- 번역 등록: spaceship-ui/site/english-edition.json의 KO/EN SHA-256 실제 바이트 일치. 새 글 분류는 scripts/normalize_tags_current.py에 등록.
- CI/PR/병합/공개 페이지 상태는 완료 확인 시각과 실행 결과를 별도 기록한다. 단순 파일·URL 존재를 Canvas 픽셀 렌더 성공으로 취급하지 않는다.


## 15. 2026-12-08 — 004 출처·수학·검증·재개 기록

이 절이 004의 출처 정본이다. 003은 [PR #273](https://github.com/JJo-0/JJo-0.github.io/pull/273)으로 main에 병합되었고 KO/EN 사이트에서 HTTP 200이 확인되었다. 004는 현재 브랜치에 원고·렌더러·검사·영어판을 작성한 상태이며, PR/CI/merge/Pages 상태는 아직 미확인이다. 실제 검사 결과를 확인한 후 별도의 PR 결과와 공개 링크를 남긴다.

### 15.1. 공식 원본과 페이지별 담당

- University of Florida EEL6532, Mingyue Ji, **Lecture 5, 2026-01-23**. [공식 수업 목록](https://faculty.eng.ufl.edu/mingyueji/teaching/eel6532-information-theory-spring-2026/).
- [UF Lecture 5 Review Slides](https://www.dropbox.com/scl/fi/mllimyhfsh33xmxwb6ua0/EEL_6532_Lec_5_slides.pdf?dl=0&rlkey=oaxqfjwqsbxd3uv41puq6wdb7): **PDF 7쪽**. 본문 인라인 원본 페이지 p1–p7 전체를 순서대로 표시. 원본 PDF는 대학 제공 URL에서 읽고 사이트 저장소로 복제하지 않음.
- [UF Lecture 5 Handwritten Notes](https://www.dropbox.com/scl/fi/cycrqfeyb4cxi876v541c/EEL6532_Lec_05.pdf?dl=0&rlkey=bouy5fwf7tgwscq86t46ce3eq): **PDF 9쪽**. 필요한 확률법칙·연쇄법칙·MI 정의를 수식으로 정서화, 필기 이미지 0개. 손글씨 인식이 불명확한 원문을 임의로 복원하지 않는다.
- [MIT 6.441 Ch1](https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/2243edffb30f57181ed97dcb77691580_MIT6_441S16_chapter_1.pdf): PDF p4/인쇄11의 full chain rule, repeated probability factorization을 보충 증명으로 확인. PDF p8/인쇄15의 divergence 정의는 후속 I03에서 본격 해설.
- [공식 UF L5 영상](https://www.youtube.com/watch?v=T_dPc42Rmw0): 원본 링크만 확인, 자막·발언·타임스탬프 미검증. 원본 PDF 바이트 해시도 이번 환경에서 미확보이므로 임의로 기재하지 않는다.

| 원본 위치 | 내용 | 004 본문 |
|---|---|---|
| UF 슬라이드 1–2 | 표지/목차 | §1 |
| UF 슬라이드 3 | n변수 연쇄법칙·확률 곱셈법칙 | §2–3 |
| UF 슬라이드 4 | 조건부 연쇄법칙, 방향에 따른 H(X|Y) 차이 | §4 |
| UF 슬라이드 5 | Self Mutual Information·MI 기대값 정의 | §5–6 |
| UF 슬라이드 6 | MI 동치식·대칭·독립·복제 | §7 |
| UF 슬라이드 7 | 상호정보량 도표 | §8 |
| UF 필기 1–9 | 위 항등식의 수식 유도와 강의 개요 | 본문 해당 절에 LaTeX 정서화 |
| MIT Ch1 PDF 4/인쇄11 | 전체 연쇄법칙, telescoping | §2–3 |

### 15.2. 증명·반례·담당 경계

- I02.05 **written**: 유한 이산확률변수에서 full chain rule의 곱셈법칙 유도, 조건부 버전, n변수 상한과 상호 독립의 등호 조건. 기존 003의 2변수 증명을 재작성하지 않음.
- I02.06 **written**: i(x;y) 점별 정보밀도·음수 가능성, I(X;Y) 평균, entropy 동치, 대칭, 독립 iff MI=0, KL(product marginals) 동치, MI의 상한.
- 새 BSC 합성분포: p00=p11=.45, p01=p10=.05, i(match)=log2(1.8)≈0.847997, i(mismatch)=log2(.2)≈-2.321928, MI=1-h2(.1)≈0.531004 bits. 독립 fair pair MI=0, 완전복제 MI=1, XOR 쌍별 MI=0/삼중 결합 엔트로피 2 bits.
- 상호정보량은 센서 출력 변수 사이의 의존성 및 실제 사람 상태에 대한 정보 중 어떤 변수를 선택하는지에 따라 다른 양이다. PSD, 충돌확률, 거짓 음성률, 로봇 정지시간 보장과 혼동하지 않음.
- I02.07 조건부 MI·Markov, I20 PID·시너지의 엄밀한 분해, I03 KL 일반 부등식, I22 유한표본 정보량 추정은 **여전히 미완료**다.

### 15.3. 코드·출처 표시 검증 계약과 005 진입

- 한국어: spaceship-ui/site/content/posts/information-theory-004-chain-rule-and-mutual-information.mdx
- 영어: spaceship-ui/site/content/english/en-information-theory-004-chain-rule-and-mutual-information.mdx
- 기존 PDF.js 재사용: spaceship-ui/src/components/post/OriginalLecturePdfPage.astro 에 Lecture 5 (7 slides, 9 notes) 추가. 본문은 슬라이드 p1–p7만 인라인이며 손글씨 필기 이미지 0개.
- 검사: spaceship-ui/scripts/information-theory-004-rendering-audit.mjs. KO/EN 각각 수식 **45개**, 표 **2개**, UF 7쪽, 전체 수식·원본 URL·Python 코드 동등성, 수치 검산. 이전 001–003 검사는 그대로 유지.
- 번역과 분류: spaceship-ui/site/english-edition.json의 실제 SHA-256 쌍, scripts/normalize_tags_current.py 새 분류 등록.
- **다음 005**: UF EEL6532 **Lecture 6 (2026-01-26)** [복습 슬라이드](https://www.dropbox.com/scl/fi/18v90139jmbk5pqn1gmpd/EEL_6532_Lec_6_slides.pdf?dl=0&rlkey=a2a3vs56bzhnlpng2c7v12p2p), [필기](https://www.dropbox.com/scl/fi/okzjkde1cwy2l5n71501v/EEL6532_Lec_06.pdf?dl=0&rlkey=o2h94fheio4subdfwheredd99). 원본 PDF 실제 쪽수와 미확인 수식 범위를 먼저 고정한 뒤 conditional MI·Markov 구조로 진행. 미발행 회차의 웹 경로는 독자에게 제공하지 않는다.

## 16. 2026-12-08 — 005 조건부 상호정보량 / 원본 PDF 강의 모드 교정

### 16.1. 독자 신고 원인과 조치

- 신고: 004 게시글에 원본 Lecture 5 PDF 7쪽이 있음에도 Lecture Reader의 슬라이드 고정·전환 모드가 활성화되지 않음.
- 근본 원인 1: src/lib/rehype/lecture-reader-sections.mjs가 이미지·영상용 MDX 컴포넌트만 강의 주자료로 분류하고 OriginalLecturePdfPage를 제외. 정보이론 article의 data-lecture-section 및 data-lecture-panel이 생성되지 않음.
- 근본 원인 2: src/lib/navigation/lecture-reader.ts가 figure img, data-lecture-video만 찾고 original-pdf-canvas를 탐색하지 않음.
- 조치: 정보이론 slug의 공식 kind=slides PDF만 주자료로 인식; 다른 과학 논문/필기/중복 MIT PDF는 보충자료로 유지. 하나의 장에서 연속 PDF p1,p2가 나와도 각 원본 PDF 페이지를 독립 강의 구간으로 그룹화. 원본 문서 노드·제목·수식·출처·해설의 DOM 순서 불변.
- CSS: src/styles/lecture-reader.css에서 PDF Canvas 크기를 가용 뷰포트에 비례해 제한하고 원본 페이지 종횡비를 보존. 비트맵/글자 잘라내기 없이 전체 슬라이드, 원본 출처 캡션, 설명을 표시. 화면 높이가 541px 미만이면 원래 본문 흐름으로 되돌아가는 기존 안전동작 유지.
- 검증: scripts/lecture-reader-sections.test.mjs에서 PDF 페이지의 분류, 한/영, 필기·일반 PDF 제외, 연속 페이지, 원문 노드 순서 불변 검증. scripts/browser-lecture-reader-audit.mjs에서 004 KO·EN 7쪽과 005 KO·EN 5쪽 각각 표시, 기본 sticky·ON/OFF·레이아웃·스크롤 회귀 테스트에 포함.
- 원본 PDF는 대학 Dropbox에서 PDF.js로 요청하며 웹사이트 저장소에 다시 올리지 않음. 정적 HTML의 Canvas 존재와 실제 외부 네트워크의 성공은 다르다. 후자는 실제 브라우저에서 data-pdf-rendered-page 번호 및 canvas 픽셀을 따로 확인해야 한다.

### 16.2. 005 공식 원본과 분리된 보충 근거

- University of Florida, Mingyue Ji, EEL6532, Lecture 6 (2026-01-26): 공식 강의 목록 https://faculty.eng.ufl.edu/mingyueji/teaching/eel6532-information-theory-spring-2026/.
- 원본 Review Slides **총 PDF 5쪽**: https://www.dropbox.com/scl/fi/18v90139jmbk5pqn1gmpd/EEL_6532_Lec_6_slides.pdf?dl=0&rlkey=a2a3vs56bzhnlpng2c7v12p2p . 본문에 1–5쪽 전체 삽입.
- 원본 Handwritten Notes **총 PDF 9쪽**: https://www.dropbox.com/scl/fi/okzjkde1cwy2l5n71501v/EEL6532_Lec_06.pdf?dl=0&rlkey=o2h94fheio4subdfwheredd99 . 이미지 재게시 0개, 확인 가능한 핵심 식을 LaTeX로 정서화. 원문 OCR 오류를 교수 발언으로 채택하지 않음.
- 별도 MIT 6.441 2016 Chapter 2 원본 **PDF 총 12쪽**, p8/printed p27에 conditional MI, conditional independence, Markov factorization, MI chain rule: https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/184197ca5d5418da2415d37e929860b9_MIT6_441S16_chapter_2.pdf . 본문 p8만 보충 PDF로 삽입, UF 주자료와 혼동하지 않음.
- 공식 Lecture 6 영상 https://www.youtube.com/watch?v=M_1wYMJJnFM . URL 확인만, 자막·발언 전사·시간대 미검증.
- 원본 PDF의 SHA256은 이번 작업에서 바이트를 별도로 다운로드·고정하지 못했으므로 임의로 기재하지 않는다.

| UF 원본 | 핵심 내용 | 본문 |
|---|---|---|
| L6 slide 1 | 표지·강사·날짜 2026-01-26 | §1 |
| L6 slide 2 | Conditional Mutual Information / Relative Entropy 목차 | §1 |
| L6 slide 3 | 조건부 점별 정보밀도, 특정 z와 전체 평균 CMI | §2–5 |
| L6 slide 4 | KL 정의 D(P||Q), MI=KL(joint || product) | §6 |
| L6 slide 5 | KL 비대칭·무한 발산·비음수 등호 조건 | §7 |
| UF 필기 1–9 | CMI 조건부 평균·KL의 코딩 동기·로그 부등식 증명 | 원본 수식만 정서화 |
| MIT Ch2 PDF 8/printed27 | Markov·조건부 독립·CMI=0 등호·MI chain rule | §8 별도 보충 |

### 16.3. 수학·실험 및 다음 회차

- I02.07 written: CMI=E_z[I(X;Y|Z=z)] 및 조건부 정보밀도 정의, I>=0와 등호 X ⟂ Y|Z, 증명은 조건별 KL 비음수에서 도출. 이미 관측한 카메라를 기준으로 순증 MI의 정확한 대상변수를 지정.
- KL: P=(0.9,0.1), Q=(0.5,0.5)인 경우 D(P||Q)=0.531004, D(Q||P)=0.736966 bits. P=(0.5,0.5), Q=(1,0) 경우 순방향 KL=+infinity, 역방향 1bit. 비대칭·지지집합 불일치·비음수를 원본 p4–5에서 확인하고, 잘못된 코딩 비용의 본격 분석은 006으로 이관.
- 독립 잡음 모델: S 균등 bit, Y1=S XOR N1 (e1=.1), Y2=S XOR N2(e2=.2), 두 잡음이 S 및 서로 독립이라고 명시. Pr(Y1≠Y2)=.26, I(S;Y2|Y1)=h2(.26)-h2(.2)=0.104818, I(S;Y1,Y2)=0.635823 bits.
- 비교: Y2=Y1 복제 또는 S→Y1→Y2 Markov 열화 관측이면 conditional MI=0. XOR S=Y1 XOR Y2이면 I(S;Y2)=0, I(S;Y2|Y1)=1; 조건부 MI가 무조건부 MI보다 항상 작다는 주장은 거짓.
- 독립적인 확률모형과 실제 로봇의 충돌안전 규격은 다르다. 가림·비동기·표본 추정·오류 비용·정지시간은 별도 검증할 범위.
- 한국어: spaceship-ui/site/content/posts/information-theory-005-conditional-mutual-information-and-kl.mdx; 영어: spaceship-ui/site/content/english/en-information-theory-005-conditional-mutual-information-and-kl.mdx.
- 원본 PDF 5쪽 + MIT Ch2 1쪽, 양언어 Math 32개·InformationTable 3개·동일 Python 코드·원본 링크/번역 해시를 spaceship-ui/scripts/information-theory-005-rendering-audit.mjs에서 검사. 001–004의 기존 검사는 유지.
- 다음 006: UF Lecture 7 (2026-01-28)의 Relative Entropy, Cross-Entropy, mismatched probability model, expected extra coding/log-loss, 지지집합·등호 조건과 H+KL 관계를 I03 정본으로 집필. 원본 PDF 형식/페이지는 새 편 시작 때 확인.

### 16.4. 릴리스 상태 증명

- 최초 작성 당시 브랜치 원고·컴포넌트·마스터 및 시험 스크립트 작성 단계. PR, CI, merge, Pages 및 외부 PDF Canvas의 실제 픽셀 렌더 검증은 아직 완료로 기록하지 않는다.
- 병합 및 공개 확인 시에는 PR ID, 정확한 head/merge SHA, Actions run/job 결론, KO/EN 사이트 HTTP 200, 별도 브라우저 PDF 렌더 상태를 PR 기록 또는 이 절 후속 기록으로 남긴다.


## 17. 2026-12-09 — 006 원본 PDF 전체·학습 지도 누락 교정

### 17.1. 학습 지도 데이터/독자 화면 문제

- 원인: spaceship-ui/src/data/information-theory-series.json 의 I01.orders=[1], I02.orders=[2], I03.orders=[]에 초기 두 편만 등록. 새 003–005가 게시되어도 InformationTheorySeriesMap.astro 는 roadmap.modules.orders 에 나타난 게시글만 출력하므로 누락.
- 현재 분류: I01.orders=[1], I02.orders=[2,3,4,5], I03.orders=[6]. 이 편 번호는 게시글에서 자동 유도하는 series.order 와 일치해야 한다. 총 26개 대단원·324개 학습 단위의 교육 커리큘럼을 변형하지 않는다.
- 사용자 인터페이스: 접힌 모듈 목록을 펼치지 않아도 001–006의 실제 게시글 전체를 이어 읽을 수 있도록 상단에 간결한 가시적 순서 링크 리스트를 추가. 한/영 각 언어의 링크를 올바르게 사용하고 현재 편 aria-current=page를 하나만 표시.
- 재발 방지: spaceship-ui/scripts/information-theory-map-audit.mjs 를 프로덕션 빌드에 추가. 발행한 information-theory-NNN 원고가 1개 모듈에 정확히 1회 등록돼 있는지, 26단원·324단위 보존, 국/영 렌더링된 학습 지도에서 모든 게시글의 링크·순서·선택 상태가 맞는지 확인. 앞으로 007을 발행하면서 orders에 빠뜨리면 빌드 실패가 정상이다.

### 17.2. 006 원본 강의 판본 및 실제 페이지 수

- University of Florida, Mingyue Ji, EEL6532 Lecture 7, 2026-01-28. 공식 목록 https://faculty.eng.ufl.edu/mingyueji/teaching/eel6532-information-theory-spring-2026/ .
- UF Lecture 7 원본 복습 슬라이드 https://www.dropbox.com/scl/fi/t3wbrc25zglhyb3llmhqq/EEL_6532_Lec_7_slides.pdf?dl=0&rlkey=i1j4fd13phr4e3zlj2un6hvu8 : **PDF 정확히 5쪽**. GitHub Actions 임시 검증 러너에서 원본 대학 Dropbox PDF를 직접 다운로드하여 pdfinfo(pages=5, 131000 bytes, 362.835×272.126 pt), pdftotext -layout의 페이지별 수식을 확인. 자료 작성 메타시간은 2026-01-30 UTC이고 표지에 적힌 수업일은 2026-01-28이며 서로 다른 기록이다.
- UF Lecture 7 원본 교수 필기 https://www.dropbox.com/scl/fi/hjn5pgd4ik4et70bng4tn/EEL6532_Lec_07.pdf?dl=0&rlkey=awly6i0w8fhxtocmbvhyfwalu : **PDF 정확히 10쪽**, 5536532 bytes, 455.04×588.45 pt. 손글씨 PDF의 텍스트 추출은 오류가 많으므로 복습 슬라이드·직접 수식 유도를 정본으로 사용. 손글씨 이미지 본문 삽입은 0개.
- 참고 영상 https://www.youtube.com/watch?v=9tLkr1z8DVY : 공식 강의 목록 링크. 영상 자막·시간대 확인 전 발언을 직접 인용하지 않는다.
- MIT 6.441 Spring 2016 Chapter 1 PDF https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/2243edffb30f57181ed97dcb77691580_MIT6_441S16_chapter_1.pdf : PDF p8(printed15) KL 정의·지지집합, p9(printed16) 비대칭성, p10(printed17) 균등비교 divergence 관계. 직접 원본 PDF 화면과 수식 확인.
- Andrew Barron, Purdue 2007 The Interplay of Information Theory, Probability, and Statistics, https://www.cs.purdue.edu/homes/spa/info-lectures/barron-slides.pdf : PDF p5 relative entropy의 예상 초과 부호길이, p8 relative-entropy chain rule과 순차적 예측 모델 (pdf 0-based index p4·p7). 두 원본의 제시 범위가 UF 강의의 Cross-Entropy 명시 내용이라고 쓰지 않는다.
- 원본 PDF 원문 바이트를 사이트 저장소로 복제하지 않고 대학 공유 PDF를 PDF.js Canvas로 p1–p5 표시하며, 접근 실패 시 원문 링크 제공. 원본 파일 SHA-256은 별도로 계산하지 않았으므로 임의로 기재하지 않는다.

| UF 원본 위치 | 실제 원본 주제 | 006 본문 |
|---|---|---|
| slides p1 | 2026-01-28 UF 표지 | §1 |
| slides p2 | Relative entropy 및 More on chain rule and mutual information | §1 |
| slides p3 | Conditional Relative Entropy 정의·P(y) 가중평균 | §2 |
| slides p4 | KL chain rule, MI as conditional KL, MI as KL difference, MI chain rule | §3–6 |
| slides p5 | Conditioning reduces entropy, CMI vs MI 일반적 순서 부재, X⊥Z 특수 경우 | §7 |
| handwritten p1–10 | 위 정리와 유도·예고된 부등식 | 검증 가능한 수식만 직접 표기 |
| MIT Ch1 p8–10·Barron PDF p5·p8 | KL support·mismatched code redundancy·sequential KL | §8–13 독립 보충 |

### 17.3. 수학 검증과 원본 PDF p4 주의사항

- UF 슬라이드 p4의 추출된 등식은 marginal D(p(x)||q(x)) 다음 conditional D(p(x|y)||q(x|y)|p(y))를 혼합한 것으로 보인다. 두 항의 분해 방향이 맞지 않으므로 원본 식을 무검증으로 복사하지 않는다. 확률 곱셈법칙에서 각각 정확히 도출되는 두 공식은:
  - D(P_XY||Q_XY)=D(P_Y||Q_Y)+E_{P_Y}D(P_{X|Y}||Q_{X|Y})
  - D(P_XY||Q_XY)=D(P_X||Q_X)+E_{P_X}D(P_{Y|X}||Q_{Y|X})
  - P_XY={(0,0):.54,(0,1):.12,(1,0):.06,(1,1):.28}, Q_XY={(0,0):.4,(0,1):.1,(1,0):.1,(1,1):.4}에서 총 KL=0.07706378458684801 bits. 두 방향 모두 독립 Python으로 계산·동등성 검증.
- UF 추가 정리: I(X;Y)=D(P_{Y|X}||P_Y|P_X)=D(P_{Y|X}||Q_Y|P_X)−D(P_Y||Q_Y); n변수 MI chain rule I(X^n;Y)=ΣI(X_i;Y|X^{i-1}). Q_Y support 조건 충족 시 유한식. 조건부/무조건부 MI 일반적 부등식 부재, X⊥Z일 때 I(X;Y|Z)≥I(X;Y). 반대 반례 X=Y=Z Bernoulli(.5)에서 I(X;Y)=1, I(X;Y|Z)=0.
- 독립 보충 I03.02: 실제 P=(.8,.2), Q=(.6,.4), U=(.5,.5)에서 H(P)=0.721928, H(P,Q)=0.853958, KL(P||Q)=0.132030, H(P,U)=1, KL(P||U)=0.278072 bits.
- 코드 길이: Q 기반 Shannon 길이 ceil(-log2 Q)는 (1,2) bits, P 하 평균 길이 1.2 bits; 이 수를 곧바로 KL이라 부를 수 없음. H(P,Q)≤E_P[L_Q^Shannon]<H(P,Q)+1. 산술부호화의 장블록 overhead는 실제 구현 측정 필요.
- 지원 집합: P(1)=.2, Q(1)=0이면 H(P,Q)=KL(P||Q)=+infinity. P(0)^10=.8^10≈0.107374의 확률로 0만 나오는 작은 표본에서 경험적 CE는 0일 수 있어 모집단 교차 엔트로피와 구별 필요.
- 딥러닝 연결: -ln softmax(logits)[class]는 nat이고 이를 ln2로 나누면 bit; 경험적 미니배치 분포와 모집단 참분포를 동일시하면 안 된다.
- 범위 경계: Jensen/Log-sum의 일반 등호 조건·Pinsker 상수, DPI·Fano, KL 추정기, 실제 센서의 collision/false-negative/PSD safety 규격 보장은 미완료·비주장. UF 강의와 다른 연구자 보충 범위를 본문에서 명시.

### 17.4. 코드·릴리스 계약과 007 재개

- KO 원고 spaceship-ui/site/content/posts/information-theory-006-cross-entropy-kl-chain-rule.mdx; EN 원고 spaceship-ui/site/content/english/en-information-theory-006-cross-entropy-kl-chain-rule.mdx.
- OriginalLecturePdfPage.astro UF Lecture 7 추가: 복습 슬라이드 5쪽·필기 10쪽 지원, 본문은 슬라이드 5쪽만 강의 모드. PDF 캡션·영문 주석·학습 지도 연결 유지.
- 원고에는 KO/EN Math 정확히 35개·표 2개·동일 Python 검산 코드·동일 원본 외부 링크를 포함. 006 전용 audit와 001–005 이전 감사 및 roadmap 6편 누락 방지 검사가 build 계약.
- 학습 지도 데이터 modules 26, units 324, I01=[001], I02=[002,003,004,005], I03=[006] 상태 유지.
- 다음 007은 UF Lecture 8(2026-01-30)–10(02-04), Jensen·Log-sum·DPI 정리의 수학적 가정·부등식 방향·등호·단위/상수. 새 원본 PDF 페이지를 직접 확보한 뒤 작업한다.
- 현 시점 상태는 **브랜치 원고·원본·학습지도 코드 작성 완료, PR/CI/병합/Pages 미확인**. 릴리스 완료 증거는 후속 PR의 정확한 SHA, 20개 quality jobs, 공개 KO/EN HTTP 및 학습 지도 링크 검증과 분리하여 기록한다.


## 18. 2026-12-09 — 007 Jensen·Log-Sum·DPI 원본 21쪽·교육 연재 상태

### 18.1. 공식 UF 원본 파일 6개 조사

대학 공식 강의: https://faculty.eng.ufl.edu/mingyueji/teaching/eel6532-information-theory-spring-2026/

GitHub Actions 임시 source-inspection 러너에서 공식 Dropbox PDF 6개를 직접 다운로드하고 Poppler pdfinfo 및 pdftotext -layout과 SHA-256으로 직접 확인했다. 원본 review slide 전체 21쪽을 007 본문에 원본 PDF 페이지로 읽도록 등록하고, 별도 손글씨 필기 28쪽은 본문 이미지로 재게시하지 않는다. 필기의 메타데이터 검증은 손글씨 전체 전사를 뜻하지 않는다.

| UF PDF | 수업일 | 페이지 | SHA-256 |
|---|---|---:|---|
| [Lecture 8 slides](https://www.dropbox.com/scl/fi/70dihuqo3uv23fk0xwee6/EEL_6532_Lec_8_slides.pdf?dl=0&rlkey=kwrq15e2oezs38u69xgdog43j) | 2026-01-30 | 5 | 322a150a885f1a86593ac0d16b747f76390f1f87e75d565cd0611cad79195fec |
| [Lecture 9 slides](https://www.dropbox.com/scl/fi/f06rn3p8udniq0mvrbeiq/EEL_6532_Lec_9_slides.pdf?dl=0&rlkey=gqhm0oejm2lieyqb6c8svmf61) | 2026-02-02 | 9 | 12ac16e11093746e0b1bd985946f5f956500be8e4310cf052d206dcf58fe822c |
| [Lecture 10 slides](https://www.dropbox.com/scl/fi/z8z4shh9ehip5fegiky5z/EEL_6532_Lec_10_slides.pdf?dl=0&rlkey=86la98jb25g9vgcxs8y5z0rz0) | 2026-02-04 | 7 | 3de949b3d59f06007149d28a90fbad53bf9674c9235b9a6cb7bcfb1c72eda672 |
| [Lecture 8 handwritten](https://www.dropbox.com/scl/fi/xcsdudxf258xpdvo8fuvk/EEL6532_Lec_08.pdf?dl=0&rlkey=sim6339m03n5jaoq7o2gjnx64) | 2026-01-30 | 11 | 7b09076c454efc6fdc3f265e65e982bdd4a74a6787ddd4446500d23933390856 |
| [Lecture 9 handwritten](https://www.dropbox.com/scl/fi/n53glrghvix6x5pbtoad1/EEL6532_Lec_09.pdf?dl=0&rlkey=gbowxrqtxsiojmpflokme8vi7) | 2026-02-02 | 8 | fe6dab4830087b31304894f8ec81c779d4b3e07d1c2b510d48fe72ded5088b70 |
| [Lecture 10 handwritten](https://www.dropbox.com/scl/fi/ck0xsx67j03mjqdj08009/EEL6532_Lec_10.pdf?dl=0&rlkey=agd35705ok9zjurs4f1xme95t) | 2026-02-04 | 9 | d3531d19fb24165c083bad9d84abaac96acc4189a8411ab60c54acdf78a15ebe |

### 18.2. 원본 슬라이드의 실제 순서와 007 본문

| 원본 | 정리/역할 | 본문 |
|---|---|---|
| L8 PDF p1–2 | 1/30 표지·목차 | §1 |
| L8 p3 | X⊥Z이면 conditional MI≥MI; Z→X→Y이면 conditional MI≤MI | §2 |
| L8 p4 | Jensen·엄격 볼록 등호 | §3 |
| L8 p5 | Jensen을 이용한 KL 정보부등식 | §4 |
| L9 p1–2 | 2/02 표지·목차 | §5 |
| L9 p3–4 | Jensen·KL 비음수성 복습 | §6 |
| L9 p5 | M개 알파벳에서 H≤log M, 균등 등호 | §7 |
| L9 p6 | 결합 엔트로피 독립성 상한 — 004에서 증명 | §8 |
| L9 p7 | Log-Sum 일반형·비율 일정 등호 | §9 |
| L9 p8 | Shannon entropy concave in input PMF | §10 |
| L9 p9 | KL jointly convex in (P,Q) | §11 |
| L10 p1–2 | 2/04 표지·목차 | §12 |
| L10 p3–5 | Log-Sum·Entropy concavity·KL convexity 복습 | §13 |
| L10 p6 | MI concave in input for fixed channel, convex in channel for fixed input | §14 |
| L10 p7 | Markov X→Y→Z, I(X;Z)≤I(X;Y) 및 I(X;Z)≤I(Y;Z) | §15 |
| 필자 보충 | KL DPI·posterior 등호, many-to-one 압축 반례 | §16–17 |
| 합성 수치모형 | BSC .1/.2 cascade, MI .531004/.278072/.173254 bits | §18 |

강의별로 복습 슬라이드가 반복되지만 원본은 21쪽 전부 보존하며 앞서 완료한 증명의 재작성은 최소화한다. 모든 표기와 등호 조건은 실제 원본 및 직접 유도에 근거한다. 출처 영상의 발화·타임스탬프는 확인하지 않았으며 임의 전사를 넣지 않는다.

### 18.3. 필수 검증과 범위

- Jensen convex f와 접선 증명, 엄격 볼록일 때만 단일점 등호. Log-Sum a,b≥0 및 합 A,B>0, a>0인 칸에 b>0, 등호 a/A=b/B. 두 증명: 정규화 KL 및 Jensen.
- Entropy concavity·KL joint convexity, MI fixed-channel input PMF concavity versus fixed-input channel convexity. Identity/flip half-mixture에서 MI 1·1→0.
- Markov MI DPI 두 방향. 첫 등호 iff I(X;Y|Z)=0, 둘째 등호 iff I(Y;Z|X)=0. 필자 보충 KL DPI는 동일 stochastic kernel 처리에서 D(PK||QK)≤D(P||Q), 유한값 시 posterior equality.
- 별도 복제/분류/센서 적용의 통계적 한계: 평균 MI·KL은 PSD, 충돌 확률 상한, 실시간 정지를 증명하지 않음. Pinsker/TV 상수와 I03.04, Fano I03.11, 다양한 f-divergence와 finite-sample MI 추정은 미완료.

### 18.4. 코드·지도·다음 회차

- KO article: spaceship-ui/site/content/posts/information-theory-007-jensen-log-sum-data-processing.mdx
- EN article: spaceship-ui/site/content/english/en-information-theory-007-jensen-log-sum-data-processing.mdx
- OriginalLecturePdfPage.astro에 L8/L9/L10 5/9/7 슬라이드 PDF와 11/8/9 필기 메타데이터를 추가; 본문 원본 스캔은 공식 review slides 21개, 노트 이미지 0개.
- information-theory-007-rendering-audit.mjs는 KO/EN 38 KaTeX, UF 21 source pages, 21 lecture-reader panels, numeric tables 2개, 동일 Python·출처 URL 및 Jensen/Log-Sum/KL/DPI 수치 검산. 기존 001–006 감사 유지.
- 학습 지도: 26 modules·324 learning units 유지, I01=[1], I02=[2,3,4,5], I03=[6,7]; 미등록 발행 회차는 build 실패.
- 다음 008: [UF Lecture 11 slides](https://www.dropbox.com/scl/fi/5y11ycie2tz475zi36mcp/EEL_6532_Lec_11_slides.pdf?dl=0&rlkey=2nvpxch4aztd25j9p74lo8ejr) 및 [notes](https://www.dropbox.com/scl/fi/74yyaa1wb44x5hkfv6m43/EEL6532_Lec_11.pdf?dl=0&rlkey=uquydt1cxmakaxolg0x0cbfm3), DPI·Fano와 충분통계량의 정의·오류하한 확인.
- 현재는 브랜치 원고·컴포넌트·QA·지도 작성 상태. PR/CI/merge/Pages 검증은 완결된 결과를 확인한 후 별도 기록.

## 19. 2026-12-09 — 008 DPI 응용·충분통계량·Fano 및 AEP 예고

### 19.1. 공식 PDF 바이트와 원본 여섯 페이지

- 주자료: UF EEL6532 (Mingyue Ji), Lecture 11, 2026-02-06. 공식 목록 https://faculty.eng.ufl.edu/mingyueji/teaching/eel6532-information-theory-spring-2026/
- 원본 Review Slides: https://www.dropbox.com/scl/fi/5y11ycie2tz475zi36mcp/EEL_6532_Lec_11_slides.pdf?dl=0&rlkey=2nvpxch4aztd25j9p74lo8ejr — **6쪽**, 156,390 bytes, 362.835×272.126pt, SHA256 **8a8922aefbf733b5768cb7465a047418909ad6d0d915c8b7fe1c1af15b22dd6e**.
- 원본 Handwritten Notes: https://www.dropbox.com/scl/fi/74yyaa1wb44x5hkfv6m43/EEL6532_Lec_11.pdf?dl=0&rlkey=uquydt1cxmakaxolg0x0cbfm3 — **9쪽**, 4,418,768 bytes, 455.04×588.45pt, SHA256 **94356c4bcdbee97849c02c23da6ad539a616f86cac29eb068796cd6025bd7ca6**. 본문 필기 이미지 0개.
- 두 PDF 모두 GitHub Actions 임시 공식 원본 검증 런 [48225160721](https://github.com/JJo-0/JJo-0.github.io/actions/runs/48225160721)에서 curl/pdfinfo/sha256sum/pdftotext로 실제 바이트·페이지를 확인했다. PDF 메타데이터 생성일과 수업 표지 날짜는 별개이다.
- 복습 슬라이드를 재호스팅하지 않고 원본 CORS URL의 PDF.js 캔버스로 페이지 1–6을 각 독립 강의 패널에 배치한다. 원본 링크를 폴백으로 유지하고 Canvas의 실제 픽셀 렌더는 배포 후 브라우저에서 별도 확인해야 한다.
- 독립 보충 원본 MIT 6.441 Course Notes: https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/5d8f16adc3385c9ff2975b121bd620e4_MIT6_441S16_course_notes.pdf — 충분통계량·인수분해 및 Fano 증명은 이 출처의 독립 보충으로 구별한다.

| UF Lecture 11 원본 PDF 페이지 | 실제 내용 | 008 본문 |
| --- | --- | --- |
| 1 | 수업 표지, 2026-02-06 | §1 |
| 2 | DPI, Fano, Information Source·AEP 목차 | §1 |
| 3 | Markov X→Y→Z의 DPI 양방향 상한 | §2 |
| 4 | g(Y) 데이터처리, Markov 조건부 MI 비교 | §3 |
| 5 | Fano H(X｜Xhat) 상한과 간단한 형태 | §6 |
| 6 | Memoryless i.i.d. source, Weak LLN | §9 |

### 19.2. 수학적 증명, 실험 및 한계

- Markov S→Y→T의 DPI 등호 iff I(S;Y|T)=0. 고정된 사전분포에서의 상태 정보 보존과 전체 분포족에 대한 statistical sufficiency를 구별한다.
- 조건부 독립 BSC 두 개: S는 fair bit, 각 잡음 ε=.1. T=Y1+Y2는 S에 관한 sufficient statistic. P(T=0,1,2)=(.41,.18,.41), I(S;Y1,Y2)=I(S;T)=**.7420858585497172** bits, H(S|T)=**.2579141414502828** bits. 한 센서 MI는 .5310044064107188 bits.
- Fano: M≥2 및 Xhat이 X와 같은 알파벳일 때 H(X|Xhat)≤h2(Pe)+Pe log2(M−1)≤1+Pe log2 M. Y→Xhat decoder에 대해 H(X|Y)≤H(X|Xhat); Pe≥(H(X)−I(X;Y)−1)/log2 M. 비균등 prior에서 H(X)=log M로 바꾸지 않는다.
- 4원 대칭 채널 p(correct)=.7, 각 오답=.1, uniform X: Pe=.3, H(X|Y)=**1.3567796494470397** bits, I=**.6432203505529603** bits. Fano 첫 부등식은 등호, 간단한 오류 하한은 .17838982472351983로 느슨하다. Uniform M=16, I≤1bit라면 Pe≥.5.
- UF 마지막 슬라이드는 WLLN 도입. i.i.d. finite-alphabet에서 표본당 자기정보량의 수렴을 AEP로 소개하되 정식 증명·전형집합·소스 부호화는 009에서 진행한다.
- MI/H/Fano는 실제 충돌확률, PSD, 최악의 센서 가림, 지연, 정지시간·센서 안전성을 보증하지 않는다.

### 19.3. 구현 계약과 다음 편

- KO: spaceship-ui/site/content/posts/information-theory-008-fano-sufficient-statistics.mdx
- EN: spaceship-ui/site/content/english/en-information-theory-008-fano-sufficient-statistics.mdx
- 원본 메타데이터: spaceship-ui/src/components/post/OriginalLecturePdfPage.astro — slides 6, notes 9. 본문에는 slides 6만.
- 정적 감사: spaceship-ui/scripts/information-theory-008-rendering-audit.mjs — KO/EN Math **107**, 수치표 **2**, 실제 원본 페이지·Reader 패널 **6**, 핵심 정보량·Fano 실험의 숫자, Python·원문 URL·수식의 한영 동치, 필기 이미지 0. 001–007 회귀 검사 유지.
- 지도: 26 modules·324 learning units를 바꾸지 않고 I03.orders=[6,7,8]. taxonomy와 English SHA256 정본 갱신. 009는 UF Lecture 12 원본 슬라이드·필기 판본/쪽수를 먼저 검증한 뒤 AEP 및 전형집합 집필.
- 릴리스 완료 조건: PR 병합 SHA, Blog CI, GitHub Pages 실행 결과, 양언어 공개 URL HTTP 및 별도 PDF Canvas 실제 픽셀 검증을 각각 구분한다.

## 20. 2026-12-09 — 009 AEP·전형집합·Shannon 제1부호화 정리 (UF Lectures 12–13)

### 20.1. 바이트를 확인한 공식 원본, 판본 및 저작권 준수

- Course: University of Florida, Mingyue Ji, EEL6532 Spring 2026; https://faculty.eng.ufl.edu/mingyueji/teaching/eel6532-information-theory-spring-2026/.
- Lecture 12, 2026-02-09: https://www.dropbox.com/scl/fi/k0g8ph725waj7tlwk392t/EEL_6532_Lec_12_slides.pdf?dl=0&rlkey=mekrsh4087mbls720tuko9lg0 . Review slide PDF **6 pages**, 210,129 bytes, 362.835×272.126pt, SHA-256 **673b9226ae6b860c3cb094b736dcef54c3e0d21da56a518cc198ff8daa1e07b3**. Slides creation date UTC Feb 13 differs from the teaching date printed Feb 09.
- Lecture 12 handwritten notes https://www.dropbox.com/scl/fi/h0ilprit0q0icyz68m2ne/EEL6532_Lec_12.pdf?dl=0&rlkey=eg5v52xmbqxceu387mc9c9xat . PDF **8 pages**, 5,093,237 bytes, SHA-256 **c2fe6c8dcd5ed80ab40ca9da955a811afe2bf7bb494a45982881bbb938879152**.
- Lecture 13, 2026-02-11: https://www.dropbox.com/scl/fi/34e2v8j20gtipeangu405/EEL_6532_Lec_13_slides.pdf?dl=0&rlkey=8i93rjfp6q6d85ry27esggidj . Review slide PDF **6 pages**, 229,223 bytes, 362.835×272.126pt, SHA-256 **abe0cf60f8d522b2c6b7d1298d57ab211a2ab1d7dfced026044f5daa2e15d403**.
- Lecture 13 handwritten notes https://www.dropbox.com/scl/fi/2emzb81b8fgmb1yrwc1o0/EEL6532_Lec_13.pdf?dl=0&rlkey=f0eprtv5h81srnkdr2fcyed70 . PDF **9 pages**, 4,444,600 bytes, SHA-256 **395ea18f7967bd36bbcffdf26a2904bb166513d5da305a4f661ff94fb399b74f**.
- Raw PDF retrieval and independent SHA/page/text inspection passed in temporary GitHub Actions [source inspection #48238971916](https://github.com/JJo-0/JJo-0.github.io/actions/runs/48238971916). The temporary workflow is removed from the final code diff. The article does not rehost the university's PDF bytes or reproduce handwritten notes as images; official slides appear directly as PDF.js source canvases.
- Primary UF original links and supplementary [Stanford EE276 Lecture 3](https://web.stanford.edu/class/ee276/files/lectures/lecture3.pdf) are distinguished. Video links are supplied, but not an invented professor transcript.

### 20.2. Verified original page ledger

| Lecture PDF page | UF original slide content | 009 section |
| --- | --- | --- |
| Lecture 12 p1 | 2026-02-09 title | §1 |
| Lecture 12 p2 | AEP outline | §1 |
| Lecture 12 p3 | DMS/i.i.d. and WLLN | §2 |
| Lecture 12 p4 | empirical PMF/type and LLN | §3 |
| Lecture 12 p5 | type typicality versus entropy typicality | §4 |
| Lecture 12 p6 | strong-to-weak inclusion, nonnegative typical average | §5 |
| Lecture 13 p1 | 2026-02-11 title | §8 |
| Lecture 13 p2 | AEP and data compression outline | §8 |
| Lecture 13 p3 | typical probability and upper/lower cardinality | §9 |
| Lecture 13 p4 | DMS point-to-point compression architecture | §11 |
| Lecture 13 p5 | encoder, decoder, fixed-length block rate, error | §12 |
| Lecture 13 p6 | Shannon's first source coding theorem R*=H | §13 |

### 20.3. Verified mathematical scope and exceptions

- DMS finite discrete alphabet, log base 2, nonzero-support symbol probability, i.i.d. in the principal AEP proof. WLLN justifies convergence **in probability**, not automatically almost sure convergence.
- Empirical/type typicality uses relative frequency deviation strictly < εp(a) only when p(a)>0, plus exact zero frequency outside support. Applying strict inequality to p(a)=0 without correction yields 0<0 and an empty set. This edge-case correction is explicitly explained to readers.
- Entropy typicality requires block probability >0 and |−(1/n)log p(x^n)−H|≤δ. Type-typical implies entropy-typical with δ=εH when H>0. Deterministic H=0 is treated separately. Typical average multiplicative lemma applies to **nonnegative g**; signed g uses an absolute bound.
- Supplement from method of types: for empirical q, −log p(x^n)/n=H(q)+D(q||p), and 2^(nH(q))/(n+1)^m ≤ |C(q)| ≤ 2^(nH(q)). Distinguish single sequence probability from whole type class mass. Source does not claim these bounds appear verbatim on UF slides.
- AEP high probability and cardinality: P(Aδ^n)≥1−η for sufficiently large n; (1−η)2^(n(H−δ)) ≤ |Aδ^n| ≤ 2^(n(H+δ)). Do not infer log-cardinality/n→H at fixed δ; shrink δ after n grows.
- Fixed-length DMS source coding: achievable rates R>H via typical-index encoder (one atypical escape); converse for any R<H shows block success→0 using count of correctly decoded sequences. R* = infimum achievable rates = H.
- Distinguish asymptotically vanishing block-error fixed-length source coding from literal finite-n zero-error coding; for full m-element support, zero-error fixed-length rate ≥log2(m). No actual codec throughput/safety guarantees are inferred.

### 20.4. Reproduced numeric data, implementation and next work

- Bernoulli p(1)=0.1: H2(p)=0.4689955935892812 bits/symbol. n=10 type k=0/1/2/5 class masses .3486784401/.387420489/.1937102445/.0014880348.
- Entropy typicality δ=.15 bits: n=10 k=1, mass .387420489, log cardinality/n .3321928095; n=50 k=3..7 mass .76612616005, log cardinality/n .53631936383; n=100 k=6..14 mass .86985014825, log cardinality/n .55543412916; n=400 k=22..58 mass .99784710102, log cardinality/n .58749054204. Fixed δ explains excess rate versus H.
- KO: spaceship-ui/site/content/posts/information-theory-009-aep-typical-sets-source-coding.mdx; EN: spaceship-ui/site/content/english/en-information-theory-009-aep-typical-sets-source-coding.mdx.
- OriginalLecturePdfPage.astro adds UF L12 slides6/notes8, L13 slides6/notes9. Both editions have **12 original slide pages / 12 sticky reader panels / 42 matching Math expressions / three quantitative tables / identical 60-line standard-library Python experiment**. No handwritten scan pages embedded.
- scripts/information-theory-009-rendering-audit.mjs runs after Astro build, and browser-lecture-reader-audit.mjs tests KO/EN real lecture panel order at mobile/desktop sizes. All 001–008 audits continue. Roadmap retains exactly 26 modules and 324 learning units; published part 009 belongs to **I05** (processes and typicality), not I03 (divergence inequalities).
- 010: inspect UF Lecture 14 and if needed Lecture 15 original sources first, then advance source-with-memory and entropy-rate concepts without repeating the 009 AEP proof. Reserve prefix/Kraft/Huffman full proofs for the lossless-coding module.
- Completion states must be independently evidenced: PR head, quality CI job set, squash merge commit, Pages deploy, KO/EN live 200 and real PDF canvas pixel rendering. A static PDF placeholder is not proof of successful external PDF fetch.

## 21. 2026-12-09 — Lecture video captions: publication policy and source evidence

### 21.1. Reader-facing editorial policy

- In public information-theory articles, show the official video simply as "UF Lecture N 공식 강의 영상" / "UF Lecture N official lecture video". Remove production-status filler such as "발언·타임스탬프 미확인", "자막 검증 전", or "no unsupported transcript"; this belongs in internal research logs, not lecture notes.
- Update 003–007 and 009 in KO and EN. The 001–002 and 008 main articles have no matching captions-status boilerplate. Preserve original slides, equations, conceptual assumptions, empirical evidence, and safe interpretation limits.
- For 009 replace the process-oriented intro with a precise topic introduction: UF L12/L13, AEP, typicality and Shannon's theorem.

### 21.2. Actual source access, not a claim about caption absence

- University official course index: https://faculty.eng.ufl.edu/mingyueji/teaching/eel6532-information-theory-spring-2026/
- Lecture 12 (2026-02-09): https://www.youtube.com/watch?v=oK0h1jI7LMM
- Lecture 13 (2026-02-11): https://www.youtube.com/watch?v=NNOxiHPCWNc
- Source test [run 48244645386](https://github.com/JJo-0/JJo-0.github.io/actions/runs/48244645386): youtube-transcript-api returned RequestBlocked() for both video IDs from hosted CI; yt-dlp hit YouTube's "Sign in to confirm you're not a bot" on both. No actual captions retrieved.
- Cross-check [run 48244897069](https://github.com/JJo-0/JJo-0.github.io/actions/runs/48244897069): officially listed Invidious public caption proxies returned HTTP 403 or connection errors; public Piped response was 521. Cloud access failure is **not** evidence that videos have no subtitles. No instructor quotations, video-specific examples or timestamps were inferred.

### 21.3. Required video-to-original-slide enrichment workflow (reuse-first)

1. Verify the video ID and lecture date from the official university page before transcript extraction.
2. Prefer uploader's manual English captions, next the video's auto-generated English captions. Reuse youtube-transcript-api or yt-dlp rather than building a new scraper. Example CLI: yt-dlp --skip-download --write-subs --write-auto-subs --sub-langs "en.*,en" --sub-format "json3/vtt" VIDEO_URL. Cloud YouTube bot challenges require a legitimate authorized browser/network; never store private cookies or tokens in GitHub.
3. If the source contains no captions but permitted audio is retrievable, local faster-whisper/Whisper ASR is a fallback; distinguish machine speech recognition from uploaded captions and verify specialized mathematical terminology against audio.
4. Record cue-level start time, duration, video ID, source language, transcript mode (manual / auto / ASR), acquisition date. Compare spoken cues with original lecture pages. Slide order itself never establishes timestamps. Do not hallucinate page↔time mappings.
5. Extract **additional spoken teaching** not present on the slides: intuition, worked examples, proof steps, Q&A, caveats and applications. Separate verified professor statements from independent blog derivations. Cite short time-coded links to the original video; paraphrase in Korean/English rather than copying long transcripts.
6. Preserve the full original PDF pages in Lecture Reader and align meaningful spoken additions beside the corresponding page. No repetitive metadata or verification-status labels in reader prose. If transcripts are blocked, keep clean official video links only and log the issue here.
7. Update both editions, source SHA-256 translation manifest and any rendering/reading audit. Merge only after CI and verify deployed pages.

### 21.4. Open evidence gap

- The current 009 article is verified against the actual review slides and analytical derivations. **No additional content is attributed to the professor's audio** without verified timed captions or audio. When those become available, enrich the page-by-page lecture rather than publishing a superficial standalone transcript.
- Temporary caption-probe workflows used for these checks should be deleted from the feature PR before merge.

## 22. 2026-12-09 — 010 Markov Sources and Entropy Rate (UF Lectures 14–15)

### 22.1. Source bytes, dates, page counts, recorded evidence

Course listing: https://faculty.eng.ufl.edu/mingyueji/teaching/eel6532-information-theory-spring-2026/

GitHub Actions temporary source inspection: [run 48254058830](https://github.com/JJo-0/JJo-0.github.io/actions/runs/48254058830). This workflow fetched the exact four university-listed Dropbox PDFs and used pdfinfo, sha256sum and pdftotext page boundaries. **CreationDate is not the lecture date printed on the cover**.

| Original document | Class date | Verified pages | Bytes | SHA-256 |
| --- | --- | ---: | ---: | --- |
| [L14 review slides](https://www.dropbox.com/scl/fi/3ydrs9mim594mnddlozv1/EEL_6532_Lec_14_slides.pdf?dl=0&rlkey=eap3btpgggetmzejs8qxsqlx6) | 2026-02-13 | 7 | 210736 | aa0bc8363531993c77c212b2b05572fb88bd851b2106e51c9c5727e01bfde6a3 |
| [L14 handwritten notes](https://www.dropbox.com/scl/fi/lm9bscbxin7zjnbmkec0z/EEL6532_Lec_14.pdf?dl=0&rlkey=4hl3ofnyqnh89e3aw65wfsb7q) | 2026-02-13 | 8 | 4357156 | 89e552f7ddb4804cdcf625a96dc3f40d58e8341bfc204481e0b6db75cf8e45ac |
| [L15 review slides](https://www.dropbox.com/scl/fi/xuj1i6dtt4pn394zddj31/EEL_6532_Lec_15_slides.pdf?dl=0&rlkey=i4soul0733pai5mwu27iejaa8) | 2026-02-16 | 8 | 180924 | 324a52f7f836b47242b2e1f9dbf85d4e8afd5ad5e88b583ffbb2b82c32ab41a7 |
| [L15 handwritten notes](https://www.dropbox.com/scl/fi/c7mz3o2tkexmmhle716fo/EEL6532_Lec_15.pdf?dl=0&rlkey=cxl7a8fv01arm8oiw1uz0l57m) | 2026-02-16 | 10 | 6654348 | 7c3c080efacb58e216db95f855da2e28e3e6900db6762db8cdc30b7b0accad57 |

Original handwritten notes have machine-extractable text but substantially garbled glyphs; never treat it as verbatim professor audio, a transcription, or a verified math formula without looking at the original page. The published reader embeds original review slides (15) via remote PDF.js and links to handwritten notes only (0 scans embedded). The original PDFs are not rehosted.

Official videos: [L14](https://www.youtube.com/watch?v=Fu3qAF8UDAs) and [L15](https://www.youtube.com/watch?v=VFCxJedDOP8). Instructor speech must not be attributed to the lecturer or assigned timestamps until actual captions/audio are directly verified. Earlier GitHub-hosted attempts for L12/L13 encountered YouTube bot challenge, as detailed in §21; those tests are **not proof of missing subtitles**. Paraphrased "강의식 보충" is the author's pedagogical explanation based on verified topics, not a captured speech transcript.

### 22.2. Reviewed source slide order and lesson boundaries

| UF source page | Exact content from official PDF | 010 chapter |
| --- | --- | --- |
| L14 p1 | February 13 class cover | §1 |
| L14 p2 | Source coding, sources with memory, Markov outline | §1 |
| L14 p3 | DMS and point-to-point compression system review | §2 |
| L14 p4 | Fixed-length block source code and decoding error review | §2 |
| L14 p5 | Shannon first source coding theorem (R*=H) review | §2 |
| L14 p6 | Sources with memory, strict stationarity via joint distribution shifts | §3 |
| L14 p7 | Markov conditional independence definition | §4 |
| L15 p1 | February 16 class cover | §5 |
| L15 p2 | Sources with memory, Markov, entropy-rate outline | §5 |
| L15 p3 | Stationarity definition review | §6 |
| L15 p4 | Markov definition review | §6 |
| L15 p5 | Time-homogeneous transition matrix, row stochasticity, p_t propagation, invariant distribution | §7 |
| L15 p6 | Finite irreducible aperiodic convergence theorem; stationary initialization | §9 |
| L15 p7 | Entropy rate for generic sources; i.i.d.; independent non-identical variables | §10 |
| L15 p8 | For stationary source, entropy rate equals limit of conditional entropies | §11 |

The first three L14 source-coding slides are **recap**. The lesson preserves all 7 original pages but points to 009 for its proof. New main material begins with L14 p6, then unfolds source memory, stationarity, Markov, transition matrices and entropy rate in the PDF's original order.

### 22.3. Proofs, numeric example, and epistemic scope

- Markov does not imply stationary. Time homogeneous and stationary are separate: p_t=p_1P^(t−1), invariant pi satisfies pi=pi P, and pi initialization makes the chain stationary. Strict stationarity is equality of all finite-dimensional laws under shifts, not only constant marginals.
- Finite irreducible chain has unique invariant pi; aperiodicity additionally assures convergence to it from arbitrary starts. Period-2 flip chain has invariant pi=(1/2,1/2) and is stationary when initialized at pi, but single-state starts oscillate forever. Invariant initialization can exist for reducible chains too; example P=I.
- General entropy rate = lim_n H(X^n)/n when this limit exists. For a stationary finite-alphabet source, q_n=H(X_n|X^(n−1)) is nonincreasing, bounded below by 0, thus convergent; chain rule and Cesàro averaging prove the entropy rate equals lim q_n **without a Markov assumption**.
- For a stationary first-order homogeneous Markov source with pi, entropy rate = sum_r pi_r H(P_row_r). H(X^n)=H(pi)+(n−1)Hbar. Do not replace the marginal H(X_t) by Hbar unless independence actually holds.
- Reproducible pedagogical model: P=[[.9,.1],[.2,.8]], pi=(2/3,1/3), H(pi)=0.9182958340544896 bits, Hbar=(2/3)h2(.1)+(1/3)h2(.2)=0.5533064273553082 bits/symbol, MI one-step = 0.36498940669918134 bits. From X_1=0: P(X_t=1)=(1−0.7^(t−1))/3, e.g. t=10 .319882131. Exact stationary-block H(X^n)/n at n=1,2,3,5,10,50 ≈ .918296/.735801/.674970/.626304/.589805/.560606, approaching .553306.
- Numeric matrix, stationary distribution, Markov row entropies, per-symbol information, exact 2^n enumeration for n≤10 and periodic example are calculated and asserted by the shared KO/EN standard-library Python program. Three quantitative tables distinguish marginal vs conditional uncertainty.
- Stationarity **alone** is not a substitute for the stationary ergodic source assumptions of a general AEP; operational coding theorems for dependent sources require additional conditions. Hbar does not certify real robotic safety, data throughput, wall-clock latency, sensor reliability or finite-block codec performance.

### 22.4. 001–009 retroactive lecture-style enrichment

The original 001–009 content already contains source PDF pages and long mathematical derivations. Add one high-value, source-adjacent conceptual correction in **each of the nine published episodes**, in both Korean and English, without modifying original PDF panels or existing formula inventories:

| Episode | Anchored source slide | Added conceptual lesson |
| --- | --- | --- |
| 001 | L2 p3 | Surprise of one event versus duplicate/correlated observations |
| 002 | L3 p3 | Rare self-information versus probability-weighted entropy |
| 003 | L4 p8 | Realized posterior entropy versus average conditional entropy |
| 004 | L5 p5 | Negative pointwise MI versus nonnegative expected MI |
| 005 | L6 p3 | XOR synergy and conditional MI increasing with a new condition |
| 006 | L7 p4 | KL orientation, expectations under P, infinite mismatch penalty |
| 007 | L8 p4 | Jensen convexity/concavity and inequality direction |
| 008 | L11 p5 | Fano lower bound versus classifier performance and safety |
| 009 | L12 p5 | Type versus entropy typicality and high-mass sequence sets |

Every supplement is the **blog author's teaching-style derivation**, not a fictitious quote, audio-derived transcript or timestamp. If legitimate timed subtitles or direct audio become available, a further pass should compare those cues page by page for actual instructor-specific examples, proof steps and Q&A in 001–010. Preserve verified distinctions in §21; no public "unverified captions" production chatter is added.

### 22.5. Integration, CI and continuation

- KO: spaceship-ui/site/content/posts/information-theory-010-markov-sources-entropy-rate.mdx
- EN: spaceship-ui/site/content/english/en-information-theory-010-markov-sources-entropy-rate.mdx
- OriginalLecturePdfPage.astro supports 14 slides7/notes8 and 15 slides8/notes10, bilingual page annotations.
- Audit 010: 15 original slides and sticky panels, 28 matching KaTeX expressions, 3 numerical tables, shared standard-library Python and independent numerical invariants; asserts each earlier 001–009 edition received its source-adjacent supplement.
- Learning map keeps 26 modules, 324 learning units; I05.orders=[9,10]. Taxonomy and bilingual SHA256 manifest updated for every affected episode. Browser regression tests all 15 PDF panels and their two lecture IDs in mobile and desktop.
- Remove the temporary source check workflow before merge.
- Next 011: verify UF Lecture 16 and 17 source page counts/notes, distinguish entropy rate, hidden Markov processes and AEP of stationary ergodic sources before extending source coding; do not repeat the L14/L15 proof.
- Release record must separate successful PR CI, squash merge SHA, GitHub Pages deploy and KO/EN HTTP checks from any unverified video caption or PDF Canvas pixel concerns.

## 23. 2026-12-09 — 011 Hidden Markov, stationary ergodic AEP and zero-error coding

### 23.1. Authoritative original PDFs, measured bytes and checksums

University of Florida EEL6532 course listing: https://faculty.eng.ufl.edu/mingyueji/teaching/eel6532-information-theory-spring-2026/. Actual files were downloaded via the official Dropbox direct-content host and verified using SHA256, pdfinfo and pdftotext per-page extraction in [GitHub Actions original-source inspection 48259167767](https://github.com/JJo-0/JJo-0.github.io/actions/runs/48259167767). PDF creation timestamps are distinct from course lecture dates.

| University original source | Class date | PDF pages | Bytes | SHA256 |
| --- | --- | ---: | ---: | --- |
| [Lecture 16 review slides](https://www.dropbox.com/scl/fi/9i9q5x0b5yikq9sqhgemh/EEL_6532_Lec_16_slides.pdf?dl=0&rlkey=0ut5dmuh32mh2vpq46fqgzvpc) | 2026-02-18 | 6 | 151578 | 4c3fe5c49a5df2711d016cedd21368d29a129ccd10b3ed8d319aac4237d1fa34 |
| [Lecture 16 handwritten notes](https://www.dropbox.com/scl/fi/ba5u82humjqtb9v7mdlyl/EEL6532_Lec_16.pdf?dl=0&rlkey=gtu1gn6807rp0prabg7ws5344) | 2026-02-18 | 8 | 4824800 | 2e4dda3462a330883bec3deb654492db838c0786e11bddd7e44c41ce56d8c456 |
| [Lecture 17 review slides](https://www.dropbox.com/scl/fi/a4kb8ctj1ngki88koobqt/EEL_6532_Lec_17_slides.pdf?dl=0&rlkey=dfxsffz16wro8n41b2k5n45i3) | 2026-02-20 | 7 | 213813 | 511b8ebc660c84f6d839a91ae5369a2644bfde2a53f1b7a67195ecc54a602431 |
| [Lecture 17 handwritten notes](https://www.dropbox.com/scl/fi/nhbtct2gxq3v5vbpemfrv/EEL6532_Lec_17.pdf?dl=0&rlkey=4g583rm3882wc9dujxd99cvkp) | 2026-02-20 | 10 | 6902150 | ecb802a076da9c03bfb48d8362bc019b68128e6161763a7d13206107c514bae7 |

The official review-slide PDFs remain embedded page by page via remote PDF.js, not rehosted or replaced by recreated drawings. Handwritten notes remain source links rather than reproduced scans. The notes' automatically extracted handwritten text is unreliable for verbatim attribution. Official videos: [Lecture 16](https://www.youtube.com/watch?v=E2c7kKRqlJE), [Lecture 17](https://www.youtube.com/watch?v=c1OPKbnKIRE).

The same original-source inspection attempted the published video IDs through YouTube transcript API and yt-dlp: both returned hosted-IP RequestBlocked / YouTube bot sign-in. This does not demonstrate captions are absent. Do not invent or attribute any professor speech, Q&A or timestamps from inaccessible recordings. The public article contains clean official links and authored teaching-style explanations rather than procedural source-verification disclaimers.

### 23.2. Original slide ledger

| Original PDF page | Original material | Section |
| --- | --- | --- |
| L16 p1 | February 18 lecture cover | 1 |
| L16 p2 | Entropy rate and hidden Markov process outline | 1 |
| L16 p3 | Stationary source entropy rate as limit of conditional entropy | 2 |
| L16 p4 | Stationary Markov rate from invariant-state-weighted transition row entropies | 3 |
| L16 p5 | Deterministic/stochastic observations of Markov state, observation process need not be first-order Markov | 4 |
| L16 p6 | Hidden Markov entropy rate lower and upper bounds for deterministic state observation | 6 |
| L17 p1 | February 20 lecture cover | 8 |
| L17 p2 | Stationary ergodic AEP and fixed-to-variable coding outline | 8 |
| L17 p3 | Ergodic time averages, AEP, typical set, source coding extension | 9, 10, 11 |
| L17 p4 | Zero-error lossless codes, string spaces and code families | 12 |
| L17 p5 | Fixed-to-variable encoder, decoder and non-singular definitions | 13 |
| L17 p6 | Variable codeword length and expected length | 14 |
| L17 p7 | Typical/atypical two-length zero-error coding for DMS | 15 |

### 23.3. Mathematical audit trail and teaching supplements

- A stationary hidden finite-state Markov chain with a deterministic output Y=phi(S) is the context of the Lecture 16 p6 sandwich: H(Y_n given Y_2..Y_{n-1},S_1) <= entropy_rate(Y) <= H(Y_n given Y_1..Y_{n-1}), and the gap tends to zero. For a stochastic-emission HMM, additionally assume emissions conditionally independent given the full hidden state path. Do not blindly apply the original deterministic theorem to arbitrary emissions.
- Independent explanatory HMM: two-state stationary state transition [[.9,.1],[.1,.9]], pi=(.5,.5), independent binary-symmetric emissions epsilon=.05. The observed process is NOT first-order Markov: P(Y3=1 given Y2=1,Y1=0)=0.6840909090909091, whereas P(Y3=1 given Y2=1,Y1=1)=0.853883495145631.
- The exact Forward Algorithm computes one observation likelihood with time O(n M^2). Exhaustive enumeration across all observation sequences for block entropy remains exponential. H(Y^n) for n=1,2,4,8,12 is 1,1.6712478854,2.9742141741,5.5739364809,8.1736293276 bits. Conditional upper rate at n=12 is approximately .6499232 bits; **do not claim a finite-n approximation proves the exact infinite-horizon rate**. More general HMM bounds h2(.05)=.28639695711595625 <= rate(Y) <= h2(.1)+h2(.05)=.7553925507052375.
- Stationary finite-alphabet ergodic source: Shannon–McMillan–Breiman gives per-symbol negative log source probability converging almost surely to entropy rate. Typical-set probability approaches 1 and cardinality is bounded by entropy-rate exponential terms. Mean ergodicity of one observable alone is not identical to ergodicity of the full process; keep definitions distinct. Independent corroboration: MIT 6.441 Information Theory Spring 2016 Chapter 8, https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/5d8f16adc3385c9ff2975b121bd620e4_MIT6_441S16_course_notes.pdf .
- Stationary nonergodic counterexample: draw persistent latent Z in {0,1} with probability 1/2; conditional samples iid Bernoulli(.1) or Bernoulli(.4) based on Z. The process is stationary but nonergodic. Pathwise information rate tends to h2(p_Z) in {.468995593589,.970950594455}; process entropy rate = .7199730940219748 bits/symbol; one-time H(X_1)=h2(.25)=.8112781244591328 bits. No globally constant typical exponent.
- Lecture 17 distinguishes zero-error variable-length source codes from Part 009 vanishing-error fixed-length coding. Injectivity when fixed block boundaries are provided is weaker than decoding concatenated bitstreams uniquely. Prefix-free implies uniquely decodable. Example A→0, B→10, C→11 with probabilities .5,.25,.25 yields exact zero-error parsing and average length 1.5 bits, versus fixed 2 bits.
- Constructive zero-error prefix scheme: for a finite m-symbol source block x^n, emit bit 0 plus fixed-length typical-set index or bit 1 plus complete fixed-length raw block index. This is decodable for every source block, including atypical ones. Using AEP with atypical mass rho_n→0, L_n/n <= entropy rate + delta + 3/n + rho_n log2(m). The source lecture states a DMS theorem; extending achievability to stationary ergodic sources uses the separate general AEP theorem. Detailed Kraft-McMillan/Huffman bounds belong to Part 012.
- Both language editions must contain the same 37 original Math components and same standard-library Python demonstration. The CI audit executes that Python and independently computes HMP numeric invariants, zero-error decoding and PDF slide/page parity.

### 23.4. Integration and continuation

- Korean: spaceship-ui/site/content/posts/information-theory-011-hidden-markov-stationary-ergodic-aep.mdx
- English: spaceship-ui/site/content/english/en-information-theory-011-hidden-markov-stationary-ergodic-aep.mdx
- Source component: OriginalLecturePdfPage.astro has L16 slides6/notes8, L17 slides7/notes10 and exact bilingual page annotations. The public reader shows slides only, with 13 primary sticky panels.
- Rendering audit: information-theory-011-rendering-audit.mjs; numerical Python execution; responsive browser-lecture-reader audit includes both languages. Preserve all 001–010 audits, original panels and prior research material.
- Roadmap I05.orders=[9,10,11], 26 modules and 324 learning units unchanged. Update taxonomy and full bilingual SHA256 manifest entry. Remove temporary one-off inspection workflow from final feature diff.
- Next 012: verify official UF Lectures 18 and 19 actual page count and notes, then explain uniquely decodable and prefix codes, Kraft–McMillan inequality, optimal code fundamentals, and worked examples. Preserve original slide order and meaningful teaching derivations, avoid repeated content and any invented audio timestamp.
- Release status must distinguish source verification, feature CI, merged SHA, GitHub Pages deployment, live KO/EN HTTP checks, and the distinct unknown of actual remote PDF Canvas pixels/video speech.

## 24. 2026-12-12 — 012 Prefix codes, Kraft–McMillan and optimal lengths

### 24.1. Original sources

Downloaded from the direct byte URLs linked from the [UF EEL6532 Spring 2026 schedule](https://faculty.eng.ufl.edu/mingyueji/teaching/eel6532-information-theory-spring-2026/). Verified dimensions and page counts with PDF metadata, read all 12 review pages in order, and inspected the handwritten notes to confirm the class hierarchy example, counting and Shannon length bound.

| UF source | Scheduled date | PDF pages | Bytes | SHA-256 |
| --- | --- | ---: | ---: | --- |
| [Lecture 18 slides](https://www.dropbox.com/scl/fi/hed12eodsxjm7gx9lvael/EEL_6532_Lec_18_slides.pdf?rlkey=6ljstrphiii98glox3cymq0zg&dl=0) | February 23, 2026 | 6 | 190087 | ca912236a370e3a4ac7871420af8c2b16e35e3bf2672c0a0847b9192c394c10f |
| [Lecture 18 notes](https://www.dropbox.com/scl/fi/0vmnttkjgtabjybq9k7zr/EEL6532_Lec_18.pdf?rlkey=ua9xc48aafm5hq0ffbl3h6gz2&dl=0) | February 23, 2026 | 12 | 7113649 | 280906feada04d9f58c3403b61ce814f13e36d5429eee386f01be41a9f920976 |
| [Lecture 19 slides](https://www.dropbox.com/scl/fi/a3s34tc37tnfr2jvpuulc/EEL_6532_Lec_19_slides.pdf?rlkey=z7ksxwqqk1ohig0pu1qkmrnn5&dl=0) | February 25, 2026 | 6 | 168788 | dc9710f448a2594e95655ed040661dd94639156b8f960c8adbb6a37d022b2fec |
| [Lecture 19 notes](https://www.dropbox.com/scl/fi/1mx0uouuq1w9t2cdidz5t/EEL6532_Lec_19.pdf?rlkey=dj8pc08e6to01zoktuk5vnyj8&dl=0) | February 25, 2026 | 10 | 5549690 | d984d81e7483966db84bffb7ac49b5bf9e8c65fc1ae629f1a8dd1b874edee52d |

Lecture 18's cover shows February 20. The schedule lists the class on February 23. The article displays both dates at the cover. Lecture 19 slide 6 prints the upper bound without the minus sign. Handwritten page 9 gives −log₂ p(x) + 1. Official video locations are [Lecture 18](https://www.youtube.com/watch?v=gCVlUAeNd_s) and [Lecture 19](https://www.youtube.com/watch?v=RMn6DfexSm4). Video details in 012 are limited to those published resource links. Slide rendering uses the existing direct PDF viewer. The handwritten material is linked by page.

### 24.2. Source-to-lesson ledger

| PDF | Original content | Worked explanation |
| --- | --- | --- |
| L18 p1–2 | Cover and outline | Lecture dates and a question about decoding a stream |
| L18 p3 | Variable-length coding bound for a DMS | Units and the 011 typical/atypical block construction |
| L18 p4 | K-extension and star extension | Same-length message collision AC = BA at bitstream 010 |
| L18 p5 | Unique decodability and prefix codes | Left-to-right prefix parsing and the right-to-left example from notes p7 |
| L18 p6 | Kraft inequality and code tree | Count the leaves reserved by each codeword, then construct one from its lengths |
| L19 p1–2 | Cover and outline | Move from feasibility to expected-length optimization |
| L19 p3 | Review the binary prefix result | Use the slack to add a codeword |
| L19 p4 | D-ary uniquely decodable lengths | Count outputs at each length in the K-extension and take the Kth root |
| L19 p5 | Entropy lower bound and equality | Normalize the reserved tree shares, then separate the KL and unused-share terms |
| L19 p6 | Shannon rounding and upper bound | Contrast two feasible codebooks for the same non-dyadic source and decode actual strings |

### 24.3. Reproduction and continuation

- Shared English and Korean lab uses the Python standard library. Probabilities (0.4, 0.3, 0.2, 0.1) give entropy 1.846439 bits/symbol. Shannon lengths (2, 2, 3, 4) give Kraft 11/16 and mean 2.4. The comparison lengths (1, 2, 3, 3) give Kraft 1 and mean 1.9. The script tests 1,364 source strings per table up to length five.
- The repository map assigns 012 to I06, Lossless compression. The preceding release ends with the constructive large-block code. The [next official review deck](https://dl.dropboxusercontent.com/scl/fi/ckmep38p07pltb4vx8u2n/EEL_6532_Lec_20_slides.pdf?rlkey=nd2yw5j192g1c41j191153xf4&dl=0) starts with the Shannon bound and then builds binary Huffman codes.

## 25. 013 · 이진 Huffman 부호

I06에서 UF Lecture 20 PDF 3–4쪽의 Shannon 길이와 병합 절차를 다뤘다. 교환 논증과 축약 증명, 네 기호의 병합 비용 검산을 추가했다. 4·3·2·1회일 때 고정 길이 20비트, Shannon 24비트, Huffman 19비트다. 다음 질문은 동률 처리와 최대 깊이다.

## 26. 014 · 동점과 D진 Huffman 부호

I06에서 UF Lecture 21 PDF 3–7쪽을 따라 2·2·1·1회 표본의 동점 선택을 모두 열거했다. 이진 트리 세 길이 배열에서 총 12비트, 최대 깊이 2 또는 3을 확인했다. 삼진 비용 8트릿은 따로 계산했다.

## 27. 015 · Shannon–Fano–Elias

[Lecture 22 영상](https://youtu.be/krGCXm-mu4E) 영어 자동 자막과 PDF 3–4쪽을 대조했다. 11:01은 귀납법, 26:35는 중점 선택, 35:18은 절단 오차, 41:35 부근은 접두 관계와 구간 포함, 49:48은 순차 분할이다. 확률 1/2, 1/3, 1/6 예제의 81개 문자열 복호 검사는 별도 실습이다.

## 28. 016–017 · 구간과 상태

[EE274 Fall 2025 원본](https://stanforddatacompressionclass.github.io/Fall25/static_files/aec_rans_2025.pdf)과 강의 목록에 연결된 2023 영상의 영어 자막을 주제별로 대조했다.

- 016. [L6](https://youtu.be/L4n2u1TTkO4) 26:38 BACB, 56:39 중점, 72:00 정밀도. PDF 12, 21, 22, 25, 35, 45, 53, 57, 59쪽. 분수로 다섯 글자 문자열 243개 복호를 확인했다.
- 017. [L7](https://youtu.be/5Hp4bnvSjng) 14:58 나머지, 38:06 정수 나눗셈, 70:22 상태 축소. PDF 67, 69, 71, 75, 77, 83, 89, 93, 99–101쪽. 69쪽 주석은 입력 32415에 맞춰 직접 교정했다. 상태 [10,20)과 길이 1–7의 입력 3279개를 검산했다.

## 29. 018 · Tunstall

I06.08에서 Moser IT v6.22 인쇄면 133–134, 136–138쪽을 사용했다. 그림 5.6, 5.7의 확장 순서와 표 5.8의 여덟 항목을 복원했다. 평균 입력 길이는 3.056, 출력은 구문당 세 비트다. 독립 교재 예제로 영상 발화를 인용하지 않았다.

## 30. I06.09–12 · 019–023

- 019 · Moser 6.22 인쇄면 165–168. 식 7.27과 7.31의 길이로 식 7.33의 예외를 확인했다. 4–7은 양쪽 5비트다. 1–65535 연결 스트림 두 종류를 순서대로 복호했다.
- 020 · 같은 교재 인쇄면 163–164, 168–170. 식 7.23과 7.36의 순위 3, 거리 5를 구분했다. 019의 integer.py로 세 입력의 11, 34, 18비트와 복원을 확인했다.
- 021 · 같은 교재 인쇄면 112–115. 독립 이진 센서 p=0.1의 허프만 트리 병합 무게로 블록당 평균 길이를 구하고 M=1,2,3,4,8,12에서 한계를 대조했다.
- 022 · MIT OCW 6.441 Spring 2016 Chapter 7 인쇄면 76–77. 네 번의 이진 측정 결과를 전수 열거해 검출 조건에 따른 손실을 비교했다.
- 023 · RFC 1951 §3.2.3, §3.2.7 및 RFC 1952 §2.3. zlib 1.3.2에서 헤더와 꼬리, CRC, 여섯 번째 멤버 오프셋을 확인했다.

독립 교재와 표준에 기반한 실습이다. I07 범용 압축은 [EE274 강의 목록](https://stanforddatacompressionclass.github.io/Fall25/lectures/)의 2023 Lecture 10, [영상](https://youtu.be/amv9LiGyY5s), [필기 PDF](https://stanforddatacompressionclass.github.io/Fall25/static_files/23_files/L10_ann.pdf)를 대조할 차례다.

## 31. I07.01–12 · 024–032

원자료: Stanford EE274 2023 [Lecture 10](https://stanforddatacompressionclass.github.io/Fall25/static_files/23_files/L10.pdf) 71쪽 가운데 1–30쪽, Grünwald의 [MDL 튜토리얼](https://arxiv.org/pdf/math/0406077v1) PDF 10–12, 43–46, 48, 52–55쪽, Moser 6.22 PDF 189–190, 193–202, 218–225, 231–232쪽, O’Neill 외 [Adaptive CTW](https://arxiv.org/pdf/1201.2056v1) 2–8쪽, Cilibrasi–Vitányi [Clustering by Compression](https://arxiv.org/pdf/cs/0312044v2) 5–8쪽, Kozachinskiy–Shen [정규성과 유한 상태 차원](https://arxiv.org/pdf/1701.09060v6) 1–2, 14, 21쪽. 나머지 쪽은 완독으로 세지 않는다. Krichevsky–Trofimov 1981, Ziv–Lempel 1977·1978, Willems 외 1995, Kelly 1956은 서지만 연결했고 열람하지 못했다. 외부 그림은 싣지 않고 쪽 링크로 대신한다.

- 024 · I07.01–02. 후보 9개의 균등 혼합과 log2 9=3.17비트의 regret 상한. 순차 계산과 일괄 계산이 일치함을 확인했다.
- 025 · I07.03. KT와 라플라스. 0,0,1의 확률 1/16과 1/12, n=1–300 전체에서 ½log2 n+1 상한을 확인했다.
- 026 · I07.04. n=3의 Shtarkov 합 26/9, NML의 minimax 증명, 길이가 달라질 때의 불일치(0.4와 0.3974).
- 027 · I07.05, I07.10. 2차 마르코프 자료로 best fit, 두 부분 부호, KT를 비교하고 200회 반복했다. 새 자료 2만 개는 학습에 쓰지 않았다.
- 028 · I07.06. LZ77과 LZ78 복원, LZ78의 1백만 글자까지 수렴, gzip 32KB 창 밖 반복.
- 029 · I07.07. 깊이 2의 다섯 나무를 전수 합산한 값과 재귀를 대조했다. 가변 기억 자료와 변화점 자료, 할인 KT를 비교했다. Willems–Shtarkov–Tjalkens 원 논문은 열람하지 못해 정의를 위 논문의 §2에서 확인했다.
- 030 · I07.08. Moser 식 8.43의 유한 상태 하한과 LZ78 조각 수. 챔퍼노운 수열의 정규성과, 정규성과 유한 상태 비압축성의 동치는 Kozachinskiy–Shen을 연결하고 증명하지 않았다.
- 031 · I07.11. NCD를 gzip, bzip2, xz로 구현하고 창 크기, 글자 치환, 짧은 글의 실패를 확인했다. 단어를 공유하고 버릇만 다른 화자, 20단어 쪽지로 난도를 높인 시험을 더했다. 인공 언어이므로 실제 저자 판별 성능으로 읽지 않는다.
- 032 · I07.09, I07.12. 로그 손실과 Kelly 성장률. KT 부호 길이와 로그 자산의 합이 n임을 확인했다. 투자 조언이 아니다.

I07의 학습 단위를 모두 다루었다. 다음은 I08.01이며 UF 채널 부호화 강의와 Moser 6.22 채널 장의 쪽을 고정하고 시작한다.

## 32. I08.01–08 · 033–038

원자료: MIT OCW 6.441 Spring 2016 Chapter 14 PDF 1–3쪽, 15의 1, 3–4쪽, 16의 7, 9쪽, 20의 1–8쪽, Moser 6.22 PDF 240–241, 245–247, 249–251, 253–256, 260–270쪽. 나머지 쪽은 완독으로 세지 않는다. UF L24–31은 이번에 열지 않았다.

- 033 · I08.01. 길이 5인 부호의 전수 탐색(M=2, 3, 4), 평균 오류와 최대 오류, 절반 버리기.
- 034 · I08.02. BSC, BEC, Z 채널. Blahut–Arimoto의 상한과 하한이 공식과 8자리까지 일치했다.
  2026-12-24 교과서·슬라이드 판으로 다시 썼다. MIT 6.441(2010) 8강 2–17쪽과 9강 2–12, 14쪽을 순서대로 모두 싣고 읽었다(9강 13쪽은 빈 장). Moser 그림 11.2, 11.3, 12.4, 12.7. 원본 오식 네 곳을 본문에서 바로잡았다: 8강 12쪽 “모든 출력의 확률이 같다”(묶음 안에서만 성립), 9강 2쪽 둘째 합의 첨자, 9강 7쪽 지수의 합 첨자, 9강 9쪽 P_Y|X.
- 035 · I08.03. BSC(0.11) 무작위 부호 전체의 평균 오류를 계산하고 n=20, M=16의 모의실험과 대조했다.
  2026-12-24 교과서·슬라이드 판. MIT 6.441(2010) 10강 2–13쪽 전부, Moser 그림 11.4, 11.5, 11.7. 바로잡은 곳: 6쪽 마지막 줄의 ∈(∉여야 한다), 9쪽의 최대 오류 주장(10–12쪽을 거쳐야 성립), 11쪽 마르코프 부등식의 대상. 길이 12, 여덟 줄인 책 200권의 오류를 전수 계산했다.
- 036 · I08.04. Fano 바닥과 구 채우기 바닥. 비트 오류를 허용할 때의 한계도 구했다.
  2026-12-24 교과서·슬라이드 판. MIT 6.441(2010) 13강 2–11쪽 전부, Moser 그림 11.6. 바로잡은 곳: 4쪽(M을 X로 바꾸려면 부호 줄이 서로 달라야 하고, |M|-1은 조건 Y를 남겨야 나온다), 5쪽(+1의 자리), 11쪽("거의 고르다"의 뜻). 칸 채우기 한계와 뒤집히는 복도의 강한 역정리를 끝까지 증명했다.
- 037 · I08.05–06. 정보밀도와 DT 한계, 섀넌식 기준 한계. Feinstein 보조정리의 최대 오류판은 이름만 두고 유도하지 않았다.
- 038 · I08.07–08. BSC(0.11)에서 RCU 하한, 메타 역정리 상한, 정규 근사. n=1000, 오류 0.001에서 414와 416.8비트. 꼬리에서 정규 근사가 음수가 되는 예도 두었다.

남은 단위는 I08.09–14다.

## 33. I08.09–14 · 039–043

원자료: MIT OCW 6.441 Spring 2016 Chapter 21 PDF 1–10쪽, 20의 7–10쪽, 22의 1–2쪽. El Gamal–Kim arXiv:1001.3404v4 PDF 164–168, 358쪽. Scarlett 외 arXiv:2003.11694 PDF 17–22쪽. Wiechman–Sason arXiv:cs/0608042 PDF 1–2쪽. Durisi 외 arXiv:1504.06526 PDF 5쪽, Kostina–Verdú arXiv:1209.1317 PDF 1쪽, Bennis 외 arXiv:1801.01270 PDF 4쪽, Moser v6.22 PDF 291쪽. UF L32–34는 이번에 열지 않았다. Shannon(1956), Lovász(1979), Cover–El Gamal–Salehi 원논문은 직접 읽지 않았고 결과는 위 노트와 계산으로 확인했다.

- 039 · I08.10. 되먹임 역정리, BEC 재전송, BSC 순차 정지와 확률을 반으로 나누는 방법. 되먹임이 없는 비교값은 RCU로 계산했다.
  2026-12-24 교과서·슬라이드 판. MIT 6.441(2010) 14강 2–8쪽 전부. 슬라이드의 비잔틴 장군 문제는 두 장군 문제로 바로잡았다. 모르는 채널, 덧셈 잡음, 멈추는 때를 고르는 부호의 정리를 더했다.
- 040 · I08.11. 다각형 채널의 안전한 단어 전수 탐색, 로바스 우산, 되먹임이 있을 때의 영오류 전송.
- 041 · I08.12. 복합 채널(거울 채널 예는 El Gamal–Kim에 있다), 공유 난수를 둔 AVC의 한 예, GMI. 불일치 용량 자체는 미해결로 표시했다.
- 042 · I08.13. 센서 자료의 분리 부호 한계, 오류 전파, 분리가 실패하는 두 송신자 예.
  2026-12-24 교과서·슬라이드 판. MIT 6.441(2010) 15강 2–11쪽 전부. 12쪽은 제목만 있어 뺐다. 바로잡은 곳: 3쪽(빠진 “오류 확률”), 8쪽(ε 나누기), 9쪽(<는 ≤, 엔트로피율), 11쪽(닮은 자료의 다중 접속에서는 분리가 깨질 수 있다).
- 043 · I08.09와 I08.14. 무작위 부호 지수와 구 채우기 지수, 32비트 명령의 필요 횟수, 0.5밀리초 예산. 채널 사용 1회를 1마이크로초로 둔 값은 가정이다.
  2026-12-24 교과서·슬라이드 판. MIT 6.441(2010) 11강 2–14쪽과 12강 2–14쪽 전부. 바로잡은 곳: 11강 4쪽(첨자), 13쪽(괄호, x_N), 12강 4쪽(겹친 E_r), 6쪽(ρ₃, 횔더의 d), 7쪽(c의 지수), 9–10쪽(빠진 합과 log). 슬라이드가 확인을 맡긴 기울기=상호정보량과 E₀의 증가를 증명했다.

I08의 14개 단위를 033–043에 모두 배치했다. 다음은 I09다.

## 34. I09.01–12 · 044–054

원자료: MIT OCW 6.451 Spring 2005, G. David Forney 전체 강의 노트(202쪽) PDF 60, 68, 113, 125–126, 165, 168–173, 176, 180–182쪽과 MIT 6.441 Spring 2016 Chapter 22 PDF 1–4쪽. Arıkan arXiv:0807.3917 PDF 1–5쪽, Kudekar–Richardson–Urbanke arXiv:1001.1826 PDF 1, 5쪽, Durisi 외 arXiv:1504.06526 PDF 10쪽. 그림은 6.451의 113, 125, 170, 171, 176쪽에서 가져왔고 출처와 CC BY-NC-SA 4.0을 본문에 표시했다. 리드–솔로몬 장(99–112쪽)은 글자가 추출되지 않아 근거로 쓰지 않았다. Hamming, Reed–Solomon, Berrou 원논문은 직접 읽지 않았고, 부호의 동작은 구현과 전수 비교로 확인했다.

추가로 연 곳: Forney 6.451 PDF 100·101·106쪽(싱글턴 한계, 리드–솔로몬의 정의와 복호), 171·173·178쪽, MIT 6.441 16장 PDF 2쪽, Tal–Vardy arXiv:1206.0050 PDF 1쪽, Bioglio 외 arXiv:1804.04389 PDF 5쪽, RFC 3366. Berlekamp 외(1978)와 Berrou 외(1993) 원논문은 읽지 않았고 본문에도 그렇게 적었다.

- 044 · I09.01. 작은 부호의 최대 크기 전수 탐색, 공 채우기·싱글턴·GV 한계.
- 045 · I09.02. 신드롬이 자리 번호가 되는 해밍 부호, 무작위 선형 부호와 무제한 무작위 부호 비교.
- 046 · I09.03. 소수체 929 위의 리드–솔로몬, Berlekamp–Welch. BCH는 이름만 소개했다.
- 047 · I09.04. (111,101) 길쌈 부호, 비터비와 전수 비교, 연판정과 경판정을 같은 Eb/N0에서 비교.
- 048 · I09.05. BCJR과 16개 문장 전수 합의 일치, 확신의 보정 확인.
- 049 · I09.06. 기억 두 칸 재귀 부호 두 개의 터보 부호, 외재 정보를 빼지 않을 때의 실패.
- 050 · I09.07–08. (3,6) LDPC의 빈칸 채우기, 신뢰 전파, 밀도 진화 임계값 .4294.
- 051 · I09.09. 분극 비율과 SC 복호. 목록 복호(SCL)는 설명만 하고 구현하지 않았다.
- 052 · I09.10. 결합 사슬의 임계값 .488. 끝없이 큰 묶음의 밀도 진화이며 유한 길이 실험은 없다.
- 053 · I09.11. 해밍–리드–솔로몬 연접, 아다마르 지역 복호와 목록.
- 054 · I09.12. CRC, 재전송 횟수, 몰린 손실에서의 여분 패킷. 지연과 손실률은 가정한 값이다.

I09를 044–054에 모두 배치했다. 다음은 I10이다.

## 35. I10.01–11 · 055–065

원자료: MIT OCW 6.441 Spring 2016 Chapter 17 PDF 1–11쪽, Chapter 19 PDF 1–5쪽. Tse–Viswanath, Fundamentals of Wireless Communication 공개 PDF(2004-12-10판) 200, 205–206, 212, 221–223, 235–239, 271–273, 346, 349–351쪽. 뒤의 책은 저작권 자료라 그림을 옮기지 않았다. 그림은 Chapter 17의 6, 7, 9, 11쪽이고 출처와 CC BY-NC-SA 4.0을 본문에 표시했다. 추가로 연 곳: Tse–Viswanath 44·116·265쪽, 6.441 Chapter 19 PDF 12쪽, Etkin–Tse–Wang arXiv:cs/0702045 PDF 1쪽(초록만). Smith(1971) 원논문은 직접 읽지 않았다.

- 055 · I10.01. 잡음 공, 등확률 2·4·16단계, 종 모양·평평함·뾰족함 잡음 비교.
- 056 · I10.02. 같은 링크를 네 방법으로 계산해 두 배 오류와 3dB 오류를 구별.
- 057 · I10.03. 표본 복원 오차, 앨리어싱, 2WT 고윳값, 전화선 한계.
- 058 · I10.04. 물 채우기, KKT, 무작위 배분 20만 가지와 비교.
- 059 · I10.05. 순환 전치, 메아리 채널, 1차 자기회귀 잡음의 스펙트럼 물 채우기.
- 060 · I10.06. SVD, 물 채우기, 독립 레일리 안테나, 계수 1 채널.
- 061 · I10.07. CSIR·CSIT, 채널 반전, 파일럿 하한.
- 062 · I10.08. 아웃티지, 안테나·시간 다양성. 유한 길이 손해는 더하지 않았다.
- 063 · I10.09. Blahut–Arimoto 이산 입력. A=3, 4에서 대칭 4점과 5점 최적화로 점 수를 다시 확인했다.
- 064 · I10.10. −1.59dB, PPM 정확한 오류 적분.
- 065 · I10.11. 잡음 취급, 시분할, 공동 복호. Han–Kobayashi 방식은 설명만 했다.

I10을 055–065에 모두 배치했다. 다음은 I11이다.

## 36. I11.01–14 · 066–079

원자료: MIT OCW 6.441 Spring 2016 Chapter 23 PDF 1–8쪽, Chapter 24 PDF 1–4쪽, Chapter 25 PDF 1–8쪽. 그림은 Chapter 23의 2쪽(고율 근사)과 4쪽(로이드 알고리즘), Chapter 25의 2쪽(해밍 공)이고 출처와 CC BY-NC-SA 4.0을 본문에 표시했다. Agrell–Allen arXiv:2202.09605 PDF 8쪽, Kipnis 외 arXiv:1405.5329 PDF 2쪽, Kostina–Verdú arXiv:1102.3944 PDF 2, 7쪽, El Gamal–Kim arXiv:1001.3404v4 PDF 346, 351쪽, Ordentlich–Polyanskiy arXiv:2601.17187v2 PDF 5쪽. 초록만 확인: Korada–Urbanke arXiv:0903.0307, Tseng 외 arXiv:2402.04396, Bourtsoulatze 외 arXiv:1809.01733. Shannon(1959), Lloyd, Max, Ozarow, Equitz–Cover, Gastpar 원논문은 직접 읽지 않았다. 필요한 값은 아래 실험으로 다시 계산했다.

- 066 · I11.01. 같은 원천에 두 왜곡 측도, 3비트를 1비트로.
- 067 · I11.02. 시분할과 볼록성, 기울기 λ, KKT 검사값, 무작위 시험 채널 30만 개.
- 068 · I11.03. h(p)−h(D), 완전 부호의 덮기, 치우친 원천의 역방향 채널.
- 069 · I11.04. 가우스 시험 채널, 같은 분산의 다른 분포와 섀넌 하한.
- 070 · I11.05. 무작위 부호책의 정확한 평균과 실패 확률, 역정리.
- 071 · I11.06. Blahut–Arimoto, 정지 울타리, 언더플로, 격자 간격.
- 072 · I11.07. Lloyd–Max, 지역 최적, µ-law.
- 073 · I11.08. 과부하, 작은 신호, 엔트로피 부호 결합 균등 양자화 1.53dB.
- 074 · I11.09. 감산·비감산 디더, 균등·삼각 디더.
- 075 · I11.10. 육각형, D4, E8의 정규화 2차 모멘트, 다차원 Lloyd.
- 076 · I11.11. 역 물 채우기, DCT, 가중 제곱 오차.
- 077 · I11.12. 연속 정제, 가우스 다중 기술(Ozarow 식은 유도하지 않고 인용), 분실률 비교.
- 078 · I11.13. 초과 왜곡 확률, 공평한 원천과 치우친 원천의 분산.
- 079 · I11.14. 비부호화 전송, 절벽 효과, 작업 지향 1비트.

I11을 066–079에 모두 배치했다. 다음은 I12다.

## 37. I12.01–13 · 080–092

처음부터 교과서·슬라이드 판으로 공개한다.

원자료: MIT OCW 6.441 Spring 2010 Lecture 7b 슬라이드, MIT OCW 6.441 Spring 2016 Chapter 7, MIT OCW 6.441 Spring 2010 Lecture 20·21 슬라이드, 6.441 Spring 2016 Chapter 10·11·13·26·27, MIT OCW 6.02 Fall 2012 Lecture 18 슬라이드와 노트 15장, Stefan M. Moser *Advanced Topics in Information Theory* v6.5 2·14·16·19·20·22·23·24·26·27장, 6.441 Spring 2010 Lecture 19 슬라이드 10. 쓴 쪽 번호는 `THIRD_PARTY_NOTICES.md`에 있다.

- 080 · I12.01. 해밍 상자, 무작위 비닝, 달성과 역정리, 선형 부호, 무오류에서 이득 소멸.
- 081 · I12.02. 덮고 상자에 담기, 가우스 무손실, 이진 율 손실, 제곱 벌금의 반 비트 한계.
- 082 · I12.03. 도우미의 영역, 거버 부인 보조정리, Gács–Körner·상호정보·Wyner 공통 정보와 소프트 덮기.
- 083 · I12.04. 다중 접속 오각형과 오류 지수, 볼록화, 덧셈·곱셈·수축 채널, 최대 오류와 평균 오류.
- 084 · I12.05. 중첩 부호화, 저하 채널의 역정리, 가우스 방송, 상·하향 쌍대, Marton 영역.
- 085 · I12.06. 강한 간섭, Han–Kobayashi와 손으로 하는 변수 소거, 1비트 틈, W 곡선.
- 086 · I12.07. 절단 집합 한계, 해독 후 전달과 압축 후 전달, 가우스 중계의 반 비트 틈, 한계가 꼭 맞지 않는 예.
- 087 · I12.08. Gel'fand–Pinsker, 고장 난 칸이 있는 메모리, 더러운 종이, 접어 쓰기의 정확한 손해, Shannon 전략.
- 088 · I12.09. 나비 그물, 멀티캐스트 정리, 무작위 선형 부호, 나누어 압축하기의 오류 지수.
- 089 · I12.10. 멀리 있는 원천, Berger–Tung, 가우스 CEO의 율 영역과 1/R 감쇠, Körner–Marton.
- 090 · I12.11. 분리가 지는 네트워크: 덧셈 채널, 커버–엘가말–살레히 조건, 가우스 방송과 센서망, 공중 계산.
- 091 · I12.12. 네이만–피어슨, 슈타인, 두 지수의 맞바꿈, 알스베데–치사르의 분산 검정.
- 092 · I12.13. ALOHA, 반복 전송과 간섭 제거의 임계값, 비출처 접속의 무작위 부호화 한계.

I12를 080–092에 모두 배치했다. 다음은 I13이다.

## 38. I13.01–12 · 093–104

원자료: Stefan M. Moser *Information Theory* v6.22 21장(093), *Advanced Topics in Information Theory* v6.5 2장 일부·9장·20장·21장(094, 095, 097). 098·099는 MIT 18.405J(2016)와 6.080(2008) 강의 노트, 100은 MIT 6.441 11장, 101은 6.441 14장을 함께 썼다. 102는 고급편 2.7.3절(레니 발산), 103은 2.7.2절(조건부 레니 엔트로피), 104는 1장의 볼록 집합 정리와 논문을 썼다. 096은 맞는 강의 슬라이드가 없어 논문으로 썼다. 쓴 쪽 번호는 `THIRD_PARTY_NOTICES.md`에 있다.

- 093 · I13.01. 완전 비밀성의 여러 정의, 섀넌의 열쇠 한계와 등호 조건, 열쇠 재사용의 누출, 유일성 거리, 일회용 인증, 공개 열쇠와의 구별.
- 094 · I13.02. 약한 비밀성, 강한 비밀성, 구별·의미 비밀성과 그 사이의 화살표마다 증명 또는 반례, 상호정보량과 총변동의 양쪽 한계, 이상적인 열쇠와의 거리.
- 095 · I13.03. 부드러운 덮기, 도청 채널의 비밀 용량(되는 쪽은 강한 비밀성, 못 넘는 쪽은 약한 비밀성), 대칭·지움·가우스 채널.
- 096 · I13.04. 공개 대화로 비밀 열쇠 만들기, 한쪽 대화의 비율, 고유 정보 상한, 이점 증류.
- 097 · I13.05. 최소 엔트로피와 추측 횟수, 레니 엔트로피의 차례, 조건부·매끄러운 최소 엔트로피, 표본으로 재기 어려운 까닭.
- 098 · I13.06. 폰 노이만·일라이어스의 비트 뽑기, 고정된 추출기가 지는 까닭, 보편 해시와 남은 해시 보조정리, 도청자가 있을 때의 열쇠, 두 재료 추출기.
- 099 · I13.07. 의사난수 생성기와 혼합 논법, 야오의 다음 비트 정리, 하드코어 비트, HILL·메트릭·야오 엔트로피와 누출의 사슬 규칙.
- 100 · I13.08. 차등 프라이버시의 정의와 가설 검정 해석, 라플라스·가우스·지수 기계, 기본·고급 합성, 약속하지 않는 것.
- 101 · I13.09. 무작위 응답과 여러 보기의 부호화, 강한 수축과 nε² 하한, 되풀이 보고의 누출, 셔플링, 거짓 보고의 영향.
- 102 · I13.10. 레니 발산과 RDP, 합성과 (ε, δ)로 바꾸기, zCDP, 표본추출 증폭, DP-SGD의 정확한 값과 견주기.
- 103 · I13.11. 구성원 추론 게임, 낮은 오경보율, 차등 프라이버시 천장, ε 감사, 최소 엔트로피 누출과 최대 누출.
- 104 · I13.12. 프라이버시 깔때기와 정보 병목, 완전한 프라이버시의 조건, 숨기기와 뒤집기, 바깥 지식, 신뢰 경계.

I13을 093–104에 모두 배치했다. 다음은 I14다.

## 39. I14.01–13 · 105–117

원자료: MIT 6.450 Principles of Digital Communication I(Fall 2009) 17강 슬라이드 1–16과 19강 슬라이드 1. MIT 6.441 10장은 091편에서 이미 읽어 링크로 잇는다. 106은 MIT 6.262 Discrete Stochastic Processes(Spring 2011) 7장 7.4·7.5.5절과 6.441 11–13장, 107은 6.262 7장 7.5–7.9절, 108은 MIT 18.655 Mathematical Statistics(Spring 2016) 6강 슬라이드 2–20과 7강, 109는 18.655 4·11·12강 슬라이드다. 모두 CC BY-NC-SA 4.0이다.

- 105 · I14.01. MAP 규칙, 네이만–피어슨, ROC와 AUC, 드문 병의 예측도, p값과 다중 검정.
- 106 · I14.02. 슈타인 보조정리와 둘째 항, 체르노프 지수, 정보 사영, 회프딩 맞바꿈, 여러 후보.
- 107 · I14.03. 두 벽의 순차 검정, 왈드의 등식과 하한, 정확한 평균 횟수, p값 엿보기와 e값.
- 108 · I14.04. 인수분해 정리, 최소 충분통계량, 라오–블랙웰, 블랙웰 비교와 ROC. 008의 정의를 결정 문제로 넓혔다.
- 109 · I14.05. 손실과 위험, 베이즈 규칙, 허용성, 최소최대와 가장 불리한 사전 분포, 제임스–스타인.
- 110 · I14.06. 추정을 시험으로 바꾸기, 두 점의 바닥, 헬링거와 섞은 가설, 아수아드의 보조정리. 원문은 MIT 18.S997 High-Dimensional Statistics(Spring 2015) 5.1–5.3절.
- 111 · I14.07. 파노의 바닥, 바르샤모프–길버트, 채우기와 덮기, 거리 엔트로피, 국소 채우기. 원문은 18.S997 5.4절과 1장, 6.441 14·17장.
- 112 · I14.08. 피셔 정보, 크라메르–라오, 호지스, 해머슬리–채프먼–로빈스, 반 트레이스. 원문은 18.655 13강 슬라이드와 MIT 18.650 Statistics for Applications(Fall 2016) 3장.
- 113 · I14.09. 문턱 자르기와 성긴 벡터, 라쏘, 곡선의 속도와 차원의 저주. 원문은 18.S997 5.5절과 1–3장, 18.650 7장.
- 114 · I14.10. 한 비트의 피셔 정보와 2/π, k비트의 바닥, 좌표 나누기, 기계별 평균의 치우침. 강의 한 편이 통째로 다루는 공개 자료가 없어 부품만 18.650 1·2·4장, 18.655 16강, 18.S997 1장, MIT 14.385 Nonlinear Econometric Analysis(Fall 2007) 1강에서 가져오고 조립은 직접 했다.
- 115 · I14.11. 적정 점수 규칙, 접선 정리, 불순도와 대리 손실, 우산 문턱의 합, 로그의 국소성, CRPS. 원문은 MIT 6.867 Machine Learning(Fall 2006) 4·5강, MIT 15.097 Prediction(Spring 2012) 8·9강, MIT 18.657 Mathematics of Machine Learning(Fall 2015) 8강.
- 116 · I14.12. 보정과 구별력의 분해, 온도 조절과 등위 회귀, ECE의 치우침, 집단별 보정의 불가능성, 동전으로 이기는 온라인 보정. 원문은 18.657 17강(가보르 루고시)·22·23강, 6.867 4강, 18.650 10장.
- 117 · I14.13. 오염 모형, 붕괴점, 중앙값의 최악 치우침, Huber 추정과 잘린 확률비 검정, 틀린 모형의 최대가능도와 샌드위치 분산. 원문은 14.385 1·2·4·8·9강, MIT 14.382 Econometrics(Spring 2017) 6강, 18.655 17강.

I14를 105–117에 모두 배치했다. 다음은 I15다.

## 40. I15.01–04 · 118–121

원자료: MIT 18.657 Mathematics of Machine Learning(Fall 2015) 1–5·9강, MIT 9.520 Statistical Learning Theory and Applications(Spring 2006) 2·10강 슬라이드, MIT 18.465 Topics in Statistics: Statistical Learning Theory(Spring 2007) 10·17·20·22강, MIT 6.441(Spring 2016) 3장, 18.S997 1장, 18.650 8장. 모두 CC BY-NC-SA 4.0이다. 논문은 링크와 인용만 한다.

- 118 · I15.01. 경험 위험 최소화와 일반화 격차, 호프딩 부등식, 유한한 후보와 오컴, VC 차원과 사우어–셸라, 공짜 점심 없음, 닳는 시험지. 원문은 18.657 1–5강과 9.520 2강.
- 119 · I15.02. 떼어 놓기 보조정리와 Xu–Raginsky 한계, 개별 표본 한계, 깁스 알고리즘, 차등 프라이버시, 잡음 SGD. 이 주제를 통째로 다루는 공개 강의가 없어 부품만 6.441 3장과 18.S997 1장에서 가져오고 조립은 직접 했다.
- 120 · I15.03. 초표본과 조건부 상호정보, 대칭화와 VC 부등식의 증명, 압축, 경계 규칙의 정확한 CMI, 구성원 추론. 원문은 18.657 4·5강과 18.465 10강, CMI는 Steinke–Zakynthinou(2020).
- 121 · I15.04. PAC-Bayes 한계의 kl 꼴과 제곱근 꼴, 깁스 사후 분포, 다수결과 여유, 흔든 분류기, 자료를 본 사전 분포의 함정. 원문은 9.520 10강, 18.657 9강, 18.465 17·20·22강, 18.650 8장.

## 41. I15.05–08 · 122–125

원자료: MIT 6.262 Discrete Stochastic Processes(Spring 2011) 강의록 1장, 18.465(Spring 2007) 5·6강, 18.S997 1장, MIT 9.520(Spring 2006) 12·14·15강 슬라이드, 18.657(Fall 2015) 14·15·16·19강, MIT 6.867(Fall 2006) 3·9·10강, 18.650 5·7장, 14.382 6강. 모두 CC BY-NC-SA 4.0이다. 논문은 링크와 인용만 한다.

- 122 · I15.05. 천장 없는 손해, 크라메르 변환으로 묶는 격차, 부분지수와 번스타인, 1등의 자랑, 자르기, 묶음 평균의 중앙값과 카토니 추정. 원문은 6.262 1장, 18.465 5·6강, 18.S997 1장.
- 123 · I15.06. 균등 안정성과 바꿔치기 항등식, Bousquet–Elisseeff 한계, 능선 벌금의 1/(λn), k 이웃, SGD, 배깅, 안정성과 정보의 차이. 원문은 9.520 14·15강(사샤 라흘린)과 18.657 14강.
- 124 · I15.07. 적응적 데이터 분석, 투표 공격, 답의 비트와 가우스 잡음, 차등 프라이버시, Thresholdout, 사다리, 갈림길. 이 주제를 통째로 다루는 공개 강의가 없어 부품만 6.867, 18.650, 14.382에서 가져오고 조립은 직접 했다.
- 125 · I15.08. 후회, 1등 따라가기의 실패, 곱셈 가중치와 상대 엔트로피, 하한, 로그 손해, 흔들린 1등, 온라인에서 묶음 학습으로, 최소최대 정리, fixed share. 원문은 9.520 12강(안드레아 카폰네토, 산메이 다스)과 18.657 15·16·19강(19강은 알렉산더 라흘린).

다음은 I15.09(126)다.

## 42. I15.09–12 · 126–129

원자료: MIT 18.657(Fall 2015) 6·7·11·12·13·17·18·20강, 6.867(Fall 2006) 2·3·11·12·13강, 18.465(Spring 2007) 23·28·29·30강, 14.385(Fall 2007) 8강. 모두 CC BY-NC-SA 4.0이다. 논문은 링크와 인용만 한다.

- 126 · I15.09. 밴딧의 탐색과 이용, 탐색 후 고정, UCB, 하한 √(nK)/18, Exp3, 톰슨 샘플링과 정보 비율, 정보 지향 샘플링. 원문은 18.657 17·18·20강. 정보 비율은 Russo–Van Roy 논문을 따르고 조립은 직접 했다.
- 127 · I15.10. 오컴 한계, 표본 압축과 퍼셉트론, 서포트 벡터, 여유와 무작위 스케치, Arora 외의 압축 정리, 가지치기와 양자화 실험. 원문은 6.867 2·3·11·12강과 18.465 23강.
- 128 · I15.11. 분포 이동, KL·χ² 공과 CVaR의 쌍대, group DRO, 중요도 가중, 도메인 적응, 바서슈타인 공. DRO를 다루는 공개 강의가 없어 부품만 18.657 11·12·13강과 14.385 8강에서 가져왔다.
- 129 · I15.12. 라데마허 복잡도, 체이닝, 수축, 여유, 신경망 껍질 벗기기, 외울 수 있는 규칙 묶음의 한계, 이중 하강, 이 단원의 약속을 한 문제에서 견주기. 원문은 18.657 6·7강, 18.465 28·29·30강, 6.867 13강. I15 단원의 마지막이다.

다음은 130(I16)이다.

## 43. I16.01–04 · 130–133

원자료: MIT 6.7960(Fall 2024) 6·11·12강, 18.650(Fall 2016) 9장, 6.438(Fall 2014) 6·17·22강, 6.867(Fall 2006) 15·16강. 모두 CC BY-NC-SA 4.0이다. 논문은 링크와 인용만 한다.

- 130 · I16.01. 충분 통계량과 최소 메모, 병목 곡선, 율–왜곡과의 관계, 자기일관 방정식, 임계 β, 단단한 묶기와 k-평균. 원문은 6.7960 11강 슬라이드 18장과 12강 1장. 병목은 Tishby–Pereira–Bialek 논문을 따르고 조립은 직접 했다.
- 131 · I16.02. PCA 슬라이드 전부(18.650 9장 2–13·15·16쪽), 가우스 조건화(6.438 6강), 정준상관, 가우스 병목의 풀이와 물 채우기. 14쪽은 남의 그림(Nature)이라 뺐다. 병목은 Chechik 외 논문을 따른다.
- 132 · I16.03. 결정론적 신경망의 상호정보, 칸 나누기의 함정, 압축 단계 논쟁, ln N 한계, 변분 정보 병목. 원문은 6.7960 11강 11장과 6강 2장.
- 133 · I16.04. ELBO와 변분 추론, 평균장, EM, 중요도 가중 한계, 재매개화 기울기. 원문은 6.438 17·22강과 6.867 15·16강.

6.7960 11강에서 "All rights reserved" 표시가 있는 장(4, 14–21, 24, 36–38, 40, 41, 45, 53–55, 57, 58, 63)은 싣지 않는다.

다음은 134(I16.05)이다.

## 44. I16.05–08 · 134–137

원자료: MIT 6.7960(Fall 2024) 12·14·15·16강, 15.773(Spring 2024) 3B·9강, 6.438(Fall 2014) 19강. 모두 CC BY-NC-SA 4.0이다. 논문은 링크와 인용만 한다.

- 134 · I16.05. VAE와 bits-back 부호, 율과 왜곡, 사후 붕괴의 문턱. 원문은 6.7960 15강 30장과 6.438 19강 발췌 2장. bits-back은 슬라이드에 없어 Townsend–Bird–Barber 논문을 따르고 조립은 직접 했다.
- 135 · I16.06. 대조 학습과 InfoNCE 하한의 정확한 증명, 틈, 온도, 잘못 뽑은 가짜 짝. 원문은 6.7960 12강 11장과 15.773 3B강 1장.
- 136 · I16.07. ln K 천장, 필요한 후보 수, MINE·NWJ의 분산, 가짜 음성. 원문은 6.7960 12강 5장, 15.773 9강 1장, 6.438 19강 발췌 3장.
- 137 · I16.08. f-divergence의 변분 공식과 GAN, 모드 붕괴, 기울기 소실, 조건부 GAN. 원문은 6.7960 14강 9장과 16강 16장.

"All rights reserved" 표시나 남의 사진이 있는 장은 싣지 않고 글과 직접 그린 그림으로 설명한다. 14강 54–59쪽(GAN)이 여기에 든다.

다음은 138(I16.09)이다.

## 45. I16.09–12 · 138–141

원자료: MIT 6.7960(Fall 2024) 5·13·14·18강, 15.773(Spring 2024) 11강, 6.438(Fall 2014) 6·20강(모두 CC BY-NC-SA 4.0), Moser Information Theory. 논문은 링크와 인용만 한다.

- 138 · I16.09. 정규화 흐름, 변수 변환과 log|det J|, 결합 층, 이산 자료의 역양자화. 원문은 6.7960 14강 17장과 발췌 4장. 정규화 흐름은 슬라이드에 없어 논문을 따르고 조립은 직접 했다.
- 139 · I16.10. 확산 모형과 I-MMSE, 넓이로 읽는 정보, 걸음 수의 값, 외우기. 원문은 6.7960 14강 9장, 15.773 11강 1장, 6.438 발췌 3장.
- 140 · I16.11. 무작위 신경망의 가우스 과정, 쓸 수 있는 정보(V-information), 신경 붕괴, 표현 비교. 원문은 6.7960 13강 19장과 18강 5장.
- 141 · I16.12. 이웃과 그래프의 정보, 과평활과 과압착, 색 다듬기의 한계, 두 모달리티의 정보. 원문은 6.7960 5강 21장과 15.773 11강 3장. I16의 마지막 편이라 130–141의 지도를 붙였다.

이용 제한 표시나 남의 사진·그림이 있는 장은 싣지 않고 각 글의 출처 문단에 까닭을 적었다.

## 46. I17.01–04 · 142–145

원자료: MIT 6.345(Spring 2003) 11–12·19강, 6.864(Fall 2005) 3강, 15.773(Spring 2024) 9강(모두 CC BY-NC-SA 4.0). 논문은 링크와 인용만 한다.

- 142 · I17.01. 자기회귀 모델과 교차 엔트로피, 멈춤 표, 짧은 기억의 값, 인과 마스크, 뽑는 규칙과 온도. 원문은 6.864 3강 6장, 6.345 11–12강 3장, 15.773 9강 17장.
- 143 · I17.02. 퍼플렉시티와 토큰·바이트당 비트, 섀넌의 짐작 놀이, 토크나이저가 다른 모델의 비교, 모르는 낱말. 원문은 6.864 3강 4장, 6.345 11–12강 12장과 19강 4장.
- 144 · I17.03. 언어 모델로 만드는 압축기, 평탄화와 굿–튜링, EM, 모델 크기까지 더한 청구서. 원문은 6.864 3강 17장, 6.345 11–12강 6장.
- 145 · I17.04. BPE·unigram·바이트 토큰, 한 번 묶을 때의 비트, 낱말 묶기. 원문은 15.773 9강 7장, 6.345 19강 6장과 11–12강 7장.

빼거나 다른 편에 둔 슬라이드와 그 까닭은 각 글의 출처 문단에 적었다.

## 47. I17.05–08 · 146–149

원자료: MIT 6.345(Spring 2003) 6강과 11–12강, 6.7960(Fall 2024) 2·8·10강(모두 CC BY-NC-SA 4.0). 논문은 링크와 인용만 한다.

- 146 · I17.05. 앞 글자 하나의 값과 초과 엔트로피, 배우는 값(KT), 순환 신경망의 상태, 사라지는 기울기, 어텐션 창과 자리 부호, 압축기의 창. 원문은 6.345 11–12강 6장, 6.7960 10강 13장과 8강 5장.
- 147 · I17.06. 신호의 토큰, 거리와 축의 크기, 벡터·곱·잔차 코드북, 오차와 비트율과 예측하기 쉬움, 신호까지의 가능도. 원문은 6.7960 8강 7장, 6.345 6강 11장.
- 148 · I17.07. k-평균, straight-through가 맞고 틀리는 조건, 세 손실 항, 약속 항과 z의 크기, log K비트. 원문은 6.345 6강 8장, 6.7960 2강 14장.
- 149 · I17.08. 코드북 붕괴, 쪼개기와 합치기의 값, 되살리기, FSQ, 고른 쓰임과 쓸모의 차이. 원문은 6.345 6강 12장, 6.7960 2강 1장.

빼거나 다른 편에 둔 슬라이드와 그 까닭은 각 글의 출처 문단에 적었다.

## 48. I17.09–12 · 150–153

원자료: MIT 6.7960(Fall 2024) 7·23강, 6.336J(Fall 2003) 3·5강, 18.335J(Spring 2019) 2·10강, 2.29(Spring 2015) 1·2강, 6.172(Fall 2018) 1강, 6.341(Fall 2005) 6강, 18.S096(2023) 12장(모두 CC BY-NC-SA 4.0). 논문 GPTQ(2210.17323)와 Ordentlich–Polyanskiy(2601.17187)는 CC BY 4.0이라 발췌를 싣는다. QuIP, QuaRot, OCP 형식 문서는 링크와 인용만 한다.

- 150 · I17.09. 반올림의 손해 eᵀHe, 층 하나의 손해, 표본이 적은 H와 감쇠, 가장 가까운 반올림이 지는 때, 비트 나누기. 원문은 6.7960 7강 15장과 23강 5장, 18.S096 2곳.
- 151 · I17.10. LDL 분해와 LDLQ, GPTQ와 같은 답이 되는 조건, 순서와 감쇠와 잘림, 회전. 원문은 6.336J 5강 18장, 18.335J 10강 4장, 6.341 1곳, GPTQ 논문 3곳.
- 152 · I17.11. 두 행렬을 모두 반올림한 곱의 오차 세 조각, 쏠림과 디더, 바닥, INT8의 유효 비트, 누산기 폭. 원문은 6.172 5장, 2.29 5장, 6.336J 4장, 6.341 2곳, 논문 8곳.
- 153 · I17.12. FP4의 코드와 값, 부동소수점의 상대 오차와 유효 비트, 블록 스케일링의 값(4.25, 4.5비트), 묶음의 크기. 원문은 18.335J 2강 8장, 2.29 5장, 6.336J 3장, 논문 6곳.

이용 제한 표시가 있는 슬라이드(6.7960 7강 7, 25, 26번과 23강 여러 장, 2.29 1강, 6.172 1강 일부)는 싣지 않는다. 빼거나 다른 편에 둔 슬라이드와 그 까닭은 각 글의 출처 문단에 적었다.

## 49. I17.13–14, I18.01–02 · 154–157

원자료: MIT 6.823(Fall 2005) 7강, 6.172(Fall 2018) 14강, 2.29(Spring 2015) 3강, 18.335J(Spring 2019) 합의 정확도 노트, HST.582J(Spring 2007) 8장·정합 I·21강, 18.327(Spring 2003) 3·6·15강(모두 CC BY-NC-SA 4.0). 논문 PagedAttention(2309.06180), GQA(2305.13245), KIVI(2402.02750), Ordentlich–Polyanskiy(2601.17187)는 CC BY 4.0이라 발췌를 싣는다.

- 154 · I17.13. 리틀의 법칙, KV 캐시의 크기와 일의 양, 가중치만 줄일 때의 천장, 열쇠는 채널마다·값은 토큰마다 두는 자, 소프트맥스의 민감도, 자까지 센 비트. 원문은 6.823 11장, 6.172 4장, 논문 9곳.
- 155 · I17.14. 버린 곱 항, 정규 자료의 반올림을 정확히 푼 식, 잘림, INT8과 FP8의 유효 비트, 층마다 쌓이는 오차, 142–155의 정리표. 원문은 2.29 7장, 18.335J 노트 3곳, 논문 10곳.
- 156 · I18.01. 비트 나누기와 변환 이득, KLT, 하르, DCT가 최선에 가까운 까닭, 문맥 부호화. 원문은 HST.582J 21강 8장, 18.327 15장.
- 157 · I18.02. 닫힌 고리, 선형 예측과 예측 이득, 블록 맞추기, 블록의 크기, 장면 종류. 원문은 HST.582J 8장 8곳, 정합 I 15장.

이용 제한 표시나 외부 출처가 있는 슬라이드(6.823 7강 3, 5, 6, 17, 34, 35번, 18.327 6강 14–20번과 9강 14, 21, 22번, HST.582J 정합 I의 뇌 영상)는 싣지 않는다. 빼거나 다른 편에 둔 슬라이드와 그 까닭은 각 글의 출처 문단에 적었다.

## 50. I18.03–06 · 158–161

원자료: MIT 6.867(Fall 2006) 11강, 16.36(Spring 2009) 4강, 6.263J(Fall 2002) 1강과 24–25강, 6.345(Spring 2003) 5강, HST.582J(Spring 2007) 8장, 18.655(Spring 2016) 강의노트 5, 18.650(Fall 2016) 3장(모두 CC BY-NC-SA 4.0). 논문 Nonlinear Transform Coding(2007.03034), Entroformer(2202.05492), RVQGAN(2306.06546), LMCodec(2303.12984), 분산 영상 부호화(2303.11599), 율–왜곡–지각(2607.17232)은 CC BY 4.0이라 발췌를 싣는다.

- 158 · I18.03. 꼬리표가 본전을 넘는 조건, 묶음의 크기, 문맥 모델, 체커보드 복호, 두 쪽의 표가 어긋날 때. 원문은 6.867 6곳, 논문 14곳.
- 159 · I18.04. 비트와 오차를 묶은 손실, 반올림 대신 잡음, 어긋남(offset), straight-through, 곧은 변환과 휜 변환. 원문은 16.36 3장, 논문 19곳.
- 160 · I18.05. 잔차 벡터 양자화, 토큰의 엔트로피 부호, 묶음 길이와 비트의 환율, 머리말과 줄 서기, 앞을 보는 값. 원문은 16.36·6.263J·6.345 9장, HST.582J 4곳과 그림 8.5, 논문 9곳.
- 161 · I18.06. 평균이 흐린 까닭, 사후 표본의 두 배 오차, 최적 수송, 총변동 거리, 율–왜곡–지각 함수. 원문은 18.655 11장, 18.650 6장, 논문 6곳.

이용 제한 표시가 있는 6.345 5강 24–26번은 싣지 않는다. 빼거나 다른 편에 둔 슬라이드와 그 까닭은 각 글의 출처 문단에 적었다.

## 51. I18.07–12 · 162–167

독자 기준(글뿐인 슬라이드는 글로, 여백은 자르고, 복습과 배울 것을 둔다)으로 처음부터 만든 묶음이다. 원자료: MIT HST.582J(Spring 2007) 10–11강, 13강, 14강, 16강, 17강, 6.7960(Fall 2024) 4강, 15.773(Spring 2024) 4강, 6.441(Spring 2010) 2강과 6.441(Spring 2016) 3장, 18.443, 18.650, 18.655, 6.02(Fall 2012) 17강, 6.263J(Fall 2002) 2–6강과 24–25강, 6.895(Fall 2004) 5강, 2.29(Spring 2015) 11강, 18.330(Spring 2012) 3장, RES.9-0002(IAP 2009) 2강, 18.05(Spring 2022) 24강(모두 CC BY-NC-SA 4.0). 논문 1911.11000, 2611.07946, 2306.13982, 2305.14135, 2608.30202, 2605.15800은 CC BY 4.0이라 발췌를 싣는다.

- 162 · I18.07. 질문을 알면 1비트로 충분한 조건, 실수의 대가와 문턱, 나중에 올 질문, 정보 병목. 글 22곳, 그림 5곳.
- 163 · I18.08. 밝기가 다른 두 사진 맞추기, 짝의 표, 상호정보량, 겹침이 적을 때의 거짓 점수. 글 8곳, 그림 12곳.
- 164 · I18.09. 표로 센 정보의 부풀림, 카이제곱 어림, 이웃 픽셀을 섞을 때 생기는 거짓 봉우리와 고치는 법. 글 16곳, 그림 7곳.
- 165 · I18.10. 중간 결과의 크기와 정보, 자를 층 고르기, 줄인 사진과의 비교, 사생활. 글 10곳, 그림 17곳.
- 166 · I18.11. 조각 하나를 잃은 영상, 새 시작의 간격, 재전송과 기한, 몰린 손실과 여분. 글 18곳, 그림 6곳.
- 167 · I18.12. BD-rate, 점을 잇는 법, 평균의 함정, 부트스트랩과 부호 뒤집기. 글 19곳, 그림 5곳.

이용 제한 표시가 있는 쪽은 싣지 않는다. 바로잡은 오식과 뺀 쪽은 각 글의 출처 문단에 적었다.

## 52. I19.01–04 · 168–171

로봇과 센서 단원의 첫 묶음이며 51절과 같은 독자 기준으로 만들었다. 원자료: MIT 16.322(Fall 2004) 21–22강, 2.160(Spring 2006) 6·8강, 12.540(Spring 2012) 11–13강, 12.S990(Fall 2012) 4–5강, RES.6-012(Spring 2018) 12강, 2.830J(Spring 2008) 12·18강, 6.825(Fall 2002) 19강, 6.079(Fall 2009) 4·7강(모두 CC BY-NC-SA 4.0). 논문 2108.08789, 2307.14741, 2407.16212, 2412.06725는 CC BY 4.0이라 발췌를 싣는다.

- 168 · I19.01. 정밀도로 무게 주기, 정보 행렬의 합, 칼만 필터가 새고 버는 비트, 거짓 사양을 잡는 잔차 검사. 글 19곳, 그림 4곳.
- 169 · I19.02. 닮은 오차의 바닥, 같은 값을 거듭 센 장담, 공분산 교차와 나눈 공분산 교차. 글 20곳, 그림 2곳.
- 170 · I19.03. 첫 질문의 값은 상호정보량, 시끄럽기만 한 센서, 두 수 앞 계획, 중첩 몬테카를로의 치우침. 글 13곳, 그림 5곳.
- 171 · I19.04. D·A·E 세 잣대, 오차 타원, 단위 바꾸기, 동치 정리와 거리 표지 고르기. 글 14곳, 그림 4곳.

다음은 172(I19.05)이다.

## 연재 안내 · 000

- 000 · 순서 0. 1편 앞에 두는 안내 글이며 324개 학습 단위에는 넣지 않는다. 위키백과(영어판 2026-12-25, 한국어판 2025-07-28 판본), Cover–Thomas 1장, Polyanskiy–Wu 서문, Shannon 1948, ISIT 2025·2026 논문 모집 주제, Gallego 외 arXiv:1904.08405, CoWTracker2 저장소를 2026-12-26에 읽었다. 테슬라 카메라의 숫자는 2021년 AI 데이 발표의 녹취록이 근거이고 현재 차량의 사양은 확인하지 못했다. 이벤트 카메라 그림은 직접 계산했다(밝아질 때 로그 밝기 0.3, 어두워질 때 0.28마다 신호).
