# AI 벤치마크 16–21편 원본 대조와 검산

## 집필 전 평가

2026-12-12 기준 `91e23d2`의 집필표 4·5절에는 질문과 실습 계획이 있었고 한국어와 영어 본문이 모두 없었다. 15편에서 저장소 수정을 채점한 뒤 22편의 웹 조사로 건너뛰면 모델과 도구를 바꾸는 실험, 실패에 든 비용, 반복해서 실험한 자료를 최종 평가에 다시 쓰는 문제를 놓친다. 16편의 일별 센서 평균 사례를 17편의 출력 파일, 18편의 중단 복구, 19편의 언어 이전, 20편의 속도 검사, 21편의 후보 선정까지 이어 썼다. 21편의 마지막 질문은 원문을 찾아 제대로 읽었는지를 분리하는 22편으로 넘긴다.

## 슬라이드와 설명의 대응

표지부터 센 PDF 뷰어 번호다. 표의 쪽을 그림으로 확인한 뒤 한영판 모두 각 장 바로 아래에 해설을 두었다. [CS329Z 강의표](https://cs329z.stanford.edu/)의 판본, 저자, 일자는 [그림 목록](../../spaceship-ui/src/data/benchmark-excerpts.json)에 있다. 59회 삽입 중 Z10 49쪽은 17편과 19편 두 곳에서 다른 예제로 읽으므로 고유한 페이지 수는 58장이다. 핵심 강의 주 담당 구간은 Z12의 36장이다.

| 편과 절 | 원본 | 해설에서 읽은 것 |
|---|---|---|
| 16편 2절 | [Z11 69–71](https://web.stanford.edu/class/cs329z/slides/lecture11.pdf#page=69) | 같은 검색 명령의 세 표현, 기술과 동작 형식, 반복되는 도구 호출 실패 |
| 16편 3절 | [Z12 42–50](https://web.stanford.edu/class/cs329z/slides/lecture12.pdf#page=42) | 42–44 성공한 실행 속 불필요한 단계와 SWE-Prime의 두 선별 단계, 45–47 NAT의 동전 계산 오류와 결과 표지, 48–50 어려운 과제의 탈락과 EEF의 중간 상태별 재시도 |
| 16편 4절 | [Z13 65·67](https://web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=65) | 시도 수를 바꾼 막대와 비용·오차 범위가 있는 표. 영상 연결을 붙이지 않은 PDF 구간 |
| 17편 1–3절 | [Z10 38·42–49·60–61](https://web.stanford.edu/class/cs329z/slides/lecture10.pdf#page=38) | 도면과 출력, 과제 폴더, 명세의 축약 전후, 포스터 재료 선택, 검증기 오류와 버전별 재실행·재채점·재사용 |
| 18편 2절 | [Z06 65·69·80](https://web.stanford.edu/class/cs329z/slides/lecture06.pdf#page=65) | 요약된 두 턴, 격리된 문맥, 대화 분기와 파일 상태 복구의 차이 |
| 19편 2절 | [Z10 49](https://web.stanford.edu/class/cs329z/slides/lecture10.pdf#page=49) | 한 요구에 하나의 대응 검사를 만드는 원칙을 빈 줄과 실제 0에 적용 |
| 20편 2절 | [Z13 57](https://web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=57) | 실행 명세를 공개하는 두 명령 예시. GPU 수치와 판정 조건은 아래 PMPP-Hard 원전에서 확인 |
| 21편 2절 | [Z12 25–34](https://web.stanford.edu/class/cs329z/slides/lecture12.pdf#page=25) | 25–27 DAPO의 표준화와 분산 0, 28–31 LEGO-RL의 단계별 분모와 4회·8회 차이, 32–34 WebRL의 실패를 이용한 과제 생성 |
| 21편 3–4절 | [Z12 51–67](https://web.stanford.edu/class/cs329z/slides/lecture12.pdf#page=51) | 51–52 전환과 설명용 곡선, 53–57 LIMI의 샘플과 도구, 58–60 Orchard의 행과 열, 61–64 AgentRefine의 복구와 일반화, 65–67 SWE-smith의 저장소 다양성 |
| 21편 5절 | [Z09 65](https://web.stanford.edu/class/cs329z/slides/lecture09.pdf#page=65)와 [Z08 82](https://web.stanford.edu/class/cs329z/slides/lecture08.pdf#page=82) | 예산 안에서 후보를 늘리는 GEPA와 협업 과정의 실패 유형 |

## 원논문과 공식 구현에서 확인한 범위

- 16편은 [DeepSWE v1.1의 채점 환경](https://deepswe.datacurve.ai/blog/deepswe-v1-1), [FrontierCode 2.0](https://cognition.com/blog/frontier-code-2.0)의 차단 조건과 [AA 실행 방식](https://artificialanalysis.ai/evaluations/frontiercode-2-0), [FrontierSWE v2의 34개 과제와 시간 한도](https://www.frontierswe.com/blog/v2)를 구별했다. [SWE-Prime v1 표 1](https://arxiv.org/pdf/2608.27449v1#page=6)은 상대 향상률과 %p를 분리했다. [NAT v2](https://arxiv.org/pdf/2402.11651v2)의 접두·접미 표지와 [EEF v2 표 3](https://arxiv.org/pdf/2504.13145v2#page=8)을 대조했다. Z12 50쪽의 53.6%는 RFT × 6이고 62%는 추가 자료가 있는 EEF다. 같은 데이터 조건의 EEF는 58.4%다.
- 17편은 [Terminal-Bench 공식 버전 목록](https://www.tbench.ai/benchmarks)과 2.0·2.1·3.0·4.0·4.1의 개별 발표를 대조했다. [4.1 발표](https://www.tbench.ai/news/terminal-bench-4-1)가 밝힌 비용 0은 추가 모델 추론료에 해당한다.
- 18편은 [CursorBench 소개와 3.1 주석](https://cursor.com/blog/cursorbench), [SWE-sweep v1 1·3쪽](https://arxiv.org/pdf/2611.35250v1#page=3), [SWE-Marathon v1 2·4·5쪽](https://arxiv.org/pdf/2606.07682v1#page=4)에서 요청과 커밋의 대응, 버그 수정 조건, 프로젝트별 검사 차이를 확인했다.
- 19편은 Vals AI [Vibe Code Bench 1–100 v1.1](https://www.vals.ai/benchmarks/vcb-1-100-v1-1)과 [Code Migration v1.1](https://www.vals.ai/benchmarks/code-migration-v1-1)의 방법론, [ProgramBench v1 1·6쪽](https://arxiv.org/pdf/2605.03546v1#page=6), [NL2Repo-Bench v2 2·8쪽](https://arxiv.org/pdf/2512.12730v2#page=8), [NL2Repo-Pro 공식 채점 예시](https://github.com/TokenWave-AI/NL2Repo-Pro)를 확인했다.
- 20편은 [PMPP-Hard 커밋 b18e845](https://github.com/SinatrasC/pmpp-hard/blob/b18e845bf989a71cd62dbf1d74f2c173c205ab23/README.md)의 릴리스 설정, 과제 `v2-pl-34-fused_csr_spmm_topk`의 출력 검사 427–489행과 측정 코드 441–509행을 대조했다. [PyTorch 2.15 allclose](https://docs.pytorch.org/docs/2.15/generated/torch.allclose.html)의 허용 오차는 독자 실습으로 분리했다.
- 21편은 [MLE-bench v6 1·3–4쪽](https://arxiv.org/pdf/2410.07095v6#page=3), [NanoGPT speedrun 주 트랙](https://github.com/KellerJordan/modded-nanogpt), [PostTrainBench v2 그림 2](https://arxiv.org/pdf/2603.08640v2#page=3)의 제출물과 비용을 구분했다. [DAPO v2 3.2절](https://arxiv.org/pdf/2503.14476v2#page=5), [LEGO-RL v1 10–12쪽](https://arxiv.org/pdf/2608.17393v1#page=10), [WebRL v3 표 1](https://arxiv.org/pdf/2411.02337v3#page=7), [LIMI v2 표 2·4](https://arxiv.org/pdf/2509.17567v2#page=8), [Orchard v3 표 10](https://arxiv.org/pdf/2605.15040v3#page=22), [AgentRefine v2 그림 4](https://arxiv.org/pdf/2501.01702v2#page=4), [SWE-smith v2 7–8쪽](https://arxiv.org/pdf/2504.21798v2#page=7)을 읽었다. Z12 34쪽의 70B는 47.3%, WebRL 표 1은 49.1%로 다르다. SWE-smith의 그림 첫 눈금은 5, 본문은 4이므로 양쪽에서 일치하는 25·100개를 비교했다.

## 영상 및 검증 한계

[기존 자막 검토 기록](stanford-cs329z-sources.md)에서 Z11 1:22:15, Z10 1:10:01, Z06 1:11:25, Z09 44:03, Z08 1:09:48의 주제를 골라 각 예제 옆에 연결했다. 이번 작업에서 Z12 녹화 페이지 요청은 HTTP 403으로 끝났다. 새로 음성·자막을 대조하거나 각 장의 전환 시각을 확인했다는 의미는 없다.

`python3 docs/ai-benchmark/check-chapters-16-21.py -v`로 수치, 그림, 식, 한영 링크와 코드 짝을 확인했다. 일곱 검사 통과. MDX 12개와 KaTeX 식 6개 컴파일을 확인하고 본문의 Python 다섯 블록과 JavaScript 한 블록을 직접 실행했다. 19편의 세 결과 열은 2/4, 3/4, 4/4, 21편의 선택은 C, 최종 속도 배수는 1.091이다. 소규모 재계산이며 GPU 실측, 원논문 학습, 유료 모델 호출은 하지 않았다.
