# 다음 AI를 위한 재개 기록

> **2026-12-28 변경:** 이용 허락이 확인되지 않은 강의 슬라이드와 논문 그림은 글에 싣지 않는다. 01–11편의 원본 그림은 직접 그린 그림과 원문의 해당 쪽 링크로 바꿨다. 01편의 Annual Reviews 그림 1은 CC BY 4.0이라 그대로 둔다. 아래에서 "원본 슬라이드를 싣는다"고 적은 대목과 이미지 수는 그 전의 기록이다. 새 그림은 원본의 배치와 예시를 베끼지 않고, 글의 수로 다시 계산해 그린다.

2026-12-17 KST 갱신: 02편은 [PR #305](https://github.com/JJo-0/JJo-0.github.io/pull/305)(merge `91e23d29`, 2026-12-12)로 한영 공개됐고, 2026-12-17 두 공개 경로의 HTTP 200을 확인했다. 2026-12-12 KST. 02편 원고와 원본 7장을 준비했다. 공개 상태는 [progress.json](./progress.json)에서 확인한다. 다음 원본은 03편의 PDF 40–68쪽이다. 아래 01편 실행 기록은 2026-12-02 기준이다. **01편은 한영 공개 및 live 확인을 완료했다.** [한국어](https://jjo-0.github.io/posts/graph-neural-networks-01-why-graphs/) · [English](https://jjo-0.github.io/en/posts/graph-neural-networks-01-why-graphs/). [progress.json](./progress.json)과 [출판 증거](./episodes/01-publication.json)를 먼저 읽는다.

## 목표와 완료한 단계

GCN/GNN을 책 여러 권의 깊이로 공부하는 9개 Part·50편 연재다. 사용자가 지정한 `self-improving-ai-02-learning-targets`의 원본 그림 → 실제 강의 설명 → 한국어 풀이 → 수식/숫자 예제 → 보충 원본 흐름을 따른다. 중요한 정리·성능 주장은 원 논문까지 읽고 정확한 위치·판본·실제 읽은 범위를 남긴다.

설계 자료를 저장한 뒤 사용자가 **첫 단원부터 진행**하도록 요청했다. 01편 원본·자막 확보, 한영 집필, 전체 의미 대조, 계산, 빌드 및 브라우저 검증을 완료했다. 첫 단원 공개까지 끝났으며 다음 사용자의 이어가기 요청이 오면 02편을 시작한다. 이미 완료한 01편의 원본 확보·집필을 다시 시작하지 않는다. 사용자의 현재 의도는 첫 단원이므로 02편은 자동으로 진행하지 않는다.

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
- 영어 경로: `spaceship-ui/site/content/english/en-graph-neural-networks-01-why-graphs.mdx`. 한영 전체 의미 대응을 독립 검토해 PASS했다.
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
| 한영 최종 의미 대조·시리즈/확대 UI | PASS; 4개 화면 조건에서 원본 확대·언어 전환·Writing 확인 |
| 저장소 check/lint/SEO/harness | root 실행 PASS; 한영14figure/25Math/30URL 구조 대조 PASS |
| 전체 빌드·content·브라우저 | PASS; 1581페이지, Chromium 141, 한영 × 390/1440px, 24개 스크린샷 |
| PR #253 CI·병합·Pages 배포·live | 완료. [출판 증거](./episodes/01-publication.json) 참조 |

## 01편 마감 당시의 원본 인수인계

**이번 요청인 첫 단원은 완료했다. 다음 사용자가 이어가기를 요청하면 02편을 시작한다.** `next_episode=02`는 재개 위치이며 다음 편을 이미 집필했거나 자동으로 시작한다는 뜻이 아니다.

1. 다음 원본은 **Stanford CS224W 2026 L1 PDF 33–39쪽**이다. 해당 7쪽은 인벤토리만 있으며 개별 원해상도 검수는 아직 하지 않았다.
2. [01편 brief](./episodes/01-brief.md)와 [원본 메모](./episodes/01-source-notes.md)를 읽고 노드·엣지·방향·특징을 정의하는 질문부터 이어간다. 01편의 원본·자막 확보나 본문을 다시 만들지 않는다.
3. 02편에 필요한 실제 슬라이드·교재 위치와 영상/자막 대응만 추가로 확인한다. 2021 자막과 2026 PDF 판본 구분을 유지한다.
4. 02–50편은 모두 planned이며 공개 URL이 없다. 예정 회차를 실제 글 링크로 만들지 않는다.
5. 원본 읽기·자막·이미지·계산·한영·출판 증거를 이번과 같은 방식으로 회차별 기록한다.

## 다음 회차의 등록·검사 순서

1. 본문 frontmatter를 정한 뒤 `scripts/normalize_tags_current.py`에 같은 taxonomy entry를 등록한다. 원고에만 새 분류를 추가하고 정규화 목록을 빠뜨리지 않는다.
2. `spaceship-ui/site/english-edition.json`에 실제 한영 파일, 최종 파일의 현재 SHA256, 전체 번역 상태를 반영한다. 원고를 고친 뒤 해시도 다시 계산한다.
3. `spaceship-ui/src/data/graph-neural-networks-series.json`에는 이미 50편 계획이 있다. 발행 링크는 실제 글 존재를 기준으로 연결하며 예정 회차를 공개 글처럼 링크하지 않는다.
4. 원본 그림마다 `LearningFigure`의 `originalSrc`와 공식 source PDF의 `#page=` 위치를 명시한다. 원본 확대와 한영 대응을 확인한다.
5. 등록·원고·해시를 먼저 맞추고 기존 check/lint/SEO/harness와 **전체 build/content gate**를 통과시킨 뒤 최종 PR head를 업로드한다. 이 순서로 taxonomy·번역 manifest 누락으로 인한 재작업을 줄인다.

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


## 이번 게시글의 출판·검증 식별자

PR [#253](https://github.com/JJo-0/JJo-0.github.io/pull/253), tested tree `300897c1817471e01a0e32b5fc0435dbb9b5c859`, merge `7c54ebb4a04b7800af609f43412b87cc346b0a1e` at `2026-12-02T07:19:46Z`, [배포 run](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46831755187), live `2026-12-02T07:34:09.808657+00:00`. 로컬 검증 커밋은 `160fe778b1c832d96dc393755ba235b075bcf6e3`, PR head는 `6f6a2a294caf93423d65499b1205d93b1064382a`이며 동일 tree를 확인했다. build/content exit 0, check/lint/SEO/harness와 한영 의미·구조 비교 PASS. 브라우저 검사 시각은 **2026-12-02 15:59:28 KST**다. 상세 원격 결과는 [01-publication.json](./episodes/01-publication.json)에 있다.


## 공개 이미지 수

공개 이미지는 **14개: Stanford 원본 슬라이드 12개 + Annual Reviews 원본 그림 1개 + 필자 SVG 1개**다. `source_assets_count`는 13이며 전체 크기 이미지 링크와 HTTP/hash 검사 대상은 공개 이미지 14개다.
