# 다음 AI를 위한 재개 기록

작성 기준: **2026-12-02, Asia/Seoul**. 현재 상태는 **01편 `reviewed_publish_pending`**이다. [progress.json](./progress.json)과 현재 GitHub 상태를 먼저 확인한다. 공개 URL은 아직 `null`이며 published/deployed/live verified로 표시하지 않는다.

## 목표와 완료한 단계

GCN/GNN을 책 여러 권의 깊이로 공부하는 9개 Part·50편 연재다. 사용자가 지정한 `self-improving-ai-02-learning-targets`의 원본 그림 → 실제 강의 설명 → 한국어 풀이 → 수식/숫자 예제 → 보충 원본 흐름을 따른다. 중요한 정리·성능 주장은 원 논문까지 읽고 정확한 위치·판본·실제 읽은 범위를 남긴다.

설계 자료를 저장한 뒤 사용자가 **첫 단원부터 진행**하도록 요청했다. 01편 원본·자막 확보, 한국어 집필, 원본 충실도 및 계산 검토까지 진행했다. 이미 완료한 원본 조사를 다시 시작하지 않고 출판 전 단계부터 이어간다. 사용자의 기존 승인 범위를 유지한다.

## 다음 작업자가 읽을 순서

1. [progress.json](./progress.json), [01편 brief](./episodes/01-brief.md): 현재 상태와 정확한 다음 단계.
2. [01편 원본 메모](./episodes/01-source-notes.md), [자산 manifest](./episodes/01-source-assets.json): 실제 그림 관찰·source URL·해시·판본·읽은 범위·WebP 경로·credit.
3. [자막 확인](./episodes/01-transcript-verification.md), [JSON](./episodes/01-transcript-map.json)/[CSV](./episodes/01-transcript-map.csv): 실제 자막 시각과 2026 PDF의 개념 대응. 원문 자막 파일은 공개하지 않음.
4. [68쪽 coverage](./coverage/cs224w-2026-01.json), [01편 검증 기록](./episodes/01-validation.md), [검산 코드](./episodes/verify-01-examples.py): 본문 절과 원본 이미지 대응, 완료된 검사와 남은 검사.
5. [DESIGN.md](./DESIGN.md), [CURRICULUM.md](./CURRICULUM.md), [SOURCES.md](./SOURCES.md), [LITERATURE.md](./LITERATURE.md): 연재 전체 계약과 후속 회차의 자료.
6. 초기 조사: [예시 분석](./research/exemplar-analysis.md), [강의·책 조사](./research/courses-and-books.md), [PDF receipts](./research/pdf-receipts.json), [문헌 원기록](./research/literature-records.json), [최신 논문 조사](./research/latest-papers.md), [Undermind 후속 기록](./research/undermind-followup.json). 초기 기록보다 01편 증거와 progress가 최신 상태다.

## 현재 저장소와 기준 커밋

- 저장소: [JJo-0/JJo-0.github.io](https://github.com/JJo-0/JJo-0.github.io).
- 최초 조사 기준: `cd6daf90afdb3c98f33ca58eb787b053194cdf7e`.
- 설계 저장 기준: `dd658925337bae2a2d1ce1a2b072c4e4c26eae4c`; 동시 진행 Communication001 변경을 보존했다.
- 설계 저장: [PR #251](https://github.com/JJo-0/JJo-0.github.io/pull/251), 브랜치 `docs/gnn-research-series-20261202`.
- 01편 집필 checkout 기준: `4ade415e397df4a6437530f95ca2747ab1a7d793`. 후속 작업에서는 현재 HEAD·열린 PR·수정 파일을 확인해 다른 작업을 덮어쓰지 않는다.
- 한국어 원고: `spaceship-ui/site/content/posts/graph-neural-networks-01-why-graphs.mdx`.
- 영어 경로: `spaceship-ui/site/content/english/en-graph-neural-networks-01-why-graphs.mdx`. 한영 최종 검사는 아직 완료로 기록하지 않았다.
- 원본 이미지: `spaceship-ui/site/assets/assets/posts/graph-neural-networks-01-why-graphs/`의 WebP 13개. 설명용 SVG는 별도 필자 도해다.
- 설계 PR 저장과 게시글 공개는 다른 단계다. PR/commit 존재만으로 공개 URL을 확정하지 않는다.

## 완료와 남은 범위

| 대상 | 실제 상태 |
|---|---|
| 50편 질문·자료·실습·선행 관계 | 설계 완료; 02–50편은 planned |
| Stanford L1 전체 68쪽 | 텍스트·contact sheet 인벤토리 완료 |
| Stanford L1 개별 원해상도 시각 검수 | **1,21–32쪽 13개만** 완료. 68쪽 전체 완료 아님 |
| 본문 원본 이미지 | 21–32쪽 12개 WebP를 원순서대로 연결 |
| 보충 교재 | Hamilton draft PDF9–14,17–19 선택 본문 및 지정 4쪽 시각 검수 |
| Annual Reviews | PDF1 라이선스, PDF4–6 선택 본문, Figure1 전체 패널·캡션 확인; CC BY4.0 원본 영역 렌더 |
| 2021 Lecture1.1 자막 | manual en-US 212개 segment(5.358–709.650초) 읽음; 네 구간 개념 대응 |
| 음성·영상 프레임 정렬 | 독립 검수 미실시. 자막의 시간 경계 확인과 구분 |
| 한국어 원고 | 작성, 12슬라이드의 실제 그림·보충 범위·학술적 주장 독립 검토 |
| 계산 예제 | 경로/삼각형 합, 평균, 6-cycle/두 triangle 반례, 순열 결과 검산 PASS |
| 한영 최종 검사·시리즈/확대 UI | 출판 전 최종 확인 대기 |
| 저장소 check/lint/SEO/harness | root 실행 PASS; 한영14figure/25Math/30URL 구조 대조 PASS |
| 전체 빌드·content 검사·브라우저·PR·병합·live | 아직 완료로 기록하지 않음. [검증 기록](./episodes/01-validation.md) 참조 |

## 단일 next_action

**한영 최종 대조 → 저장소 검사/빌드 → 모바일·데스크톱 브라우저 확인 → PR·병합·배포·live 확인을 수행한다. 첫 편의 원본/자막 확보는 완료했다.**

1. 한국어와 영어의 정의·식·계산·가정·한계·원본 이미지·출처를 대조한다. 전체 자막을 공개하지 않으며 원문 인용은 본문 각 언어 9단어, 합계18단어로 유지한다. docs에는 원문 텍스트가 없다.
2. `LearningFigure`의 명시적 `originalSrc`가 GNN 원본 확대에 연결되는지 확인한다. 기존 게시글 동작·한영 시리즈 탐색도 함께 확인한다.
3. `pnpm check`, `pnpm lint`, `pnpm seo:check`, `pnpm blog:harness:check`, `pnpm build`, `pnpm content:check`를 현재 저장소 지침에 따라 수행하고 실제 결과를 기록한다.
4. 390px/1440px에서 원본 확대·수식 넘침·표·한영 링크를 검토한다. 소스 이미지의 개별 검수와 브라우저 배치를 혼동하지 않는다.
5. 사용자 요청이 허용한 PR·병합·공개 단계까지 진행한다. 배포 결과와 실제 live 페이지를 확인한다.
6. 성공 후 progress의 published/drafted/next_action/checks/public_url, curriculum01의 status/public_url, coverage12행의 배포 상태, manifest의 publication_status/public_url, brief/README/HANDOFF/검증 기록을 같은 결과로 갱신한다.
7. 다음 회차는 **2026 L1 PDF33–39쪽**이다. 해당 7쪽은 인벤토리만 있으므로 먼저 개별 원본 검토와 필요한 실제 영상/자막 대응부터 시작한다.

## 원본 해석을 유지할 지점

- PDF25의 Scene Graphs는 Sun/Wheel/Cart 구성 계층과 공유 부품 그림이다. 객체 관계 검출의 person–cup 예는 필자의 확장으로 구분한다.
- PDF26은 테이블 스키마, PDF27은 Users–Sales–Products의 행을 노드로 옮긴 그림이다. Sales도 노드다.
- PDF28의 관계 사용 동기는 성능 향상의 보장이 아니다.
- PDF29–31의 격자 비교는 그래프에 국소 이웃이 없다는 뜻이 아니다. 공통 좌표 방향·고정 이웃 틀이 보장되지 않는다는 뜻이다.
- 2021 자막은 2026 슬라이드와 개념적으로만 대응한다. PDF26–27의 최신 사례를 2021 발언으로 만들지 않는다.
- Annual Reviews Figure1은 모델/그래프 유형 개념도이며 비전·로봇의 성능 증거로 쓰지 않는다.
- 동일 특징에서 연결만 바꾸는 계산은 필자의 단순 집계 예제다. 정규화·학습 가중치·self-loop 없는 가정을 유지하고 모든 GNN의 일반 정리로 확대하지 않는다.

## 자료 판본과 Undermind 재개

Stanford2026 PDF17개 확인, L18·19는 초기 조사 시404였고 PPTX는 확보하지 않았다. Stanford2021 공개 영상은 별도 판본이다. Télécom 웹노트의2026 개정일과 PDF의2025 표지를 구분하며, Cambridge 공개 L4 PDF는 Lent2025다. GDL은 공개 draft이다. 최신 논문 online/preprint/issue 연도도 구분한다.

Undermind workspace: [Graph neural networks Korean research series](https://app.undermind.ai/projects/a5e94235-90bc-461a-8b86-0472d61f83f4), ID `a5e94235-90bc-461a-8b86-0472d61f83f4`. 기존 검색 경로는 `/Graph neural networks learning foundations and frontiers`다. 2026-12-02 마지막 관찰은 completed, 관련논문347편이며 초록·메타데이터 기반이다. `read_pdfs` 실행은0회이고 일부 원문은 공식 웹/저자 공개본에서 별도로 읽었다. 초기 사용량 재개 안내는2026-12-02 16:00 KST였으며, 이후 재개 시 기존 검색/도구 응답을 먼저 확인한다. 검색 완료를 원문 전체 정독으로 바꾸지 않는다.

## 상태 기록 규칙

`null`은 아직 확인하지 않은 값이다. 미확인 페이지·시간·공개 URL을 추측하지 않는다. 실제 파일·위치·실행 결과·PR·배포 증거가 있어야 완료로 기록한다. 공개 저장소에는 계정 비밀번호·세션·유료 원문 전체·임시 서명 URL·전체 작업용 자막을 넣지 않는다. DOI·공식 URL·판본·hash·읽은 범위로 다음 작업자가 자료를 재확보하게 한다.
