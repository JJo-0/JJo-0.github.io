# GCN·Graph Neural Networks 심층 연재

> **2026-12-28 변경:** 이용 허락이 확인되지 않은 강의 슬라이드와 논문 그림은 글에 싣지 않는다. 01–11편의 원본 그림은 직접 그린 그림과 원문의 해당 쪽 링크로 바꿨다. 01편의 Annual Reviews 그림 1은 CC BY 4.0이라 그대로 둔다. 아래에서 "원본 슬라이드를 싣는다"고 적은 대목과 이미지 수는 그 전의 기록이다. 새 그림은 원본의 배치와 예시를 베끼지 않고, 글의 수로 다시 계산해 그린다.

기준일 2026-12-12 KST. 01편은 공개 확인을 마쳤고, 02편의 한영 원고와 원본 7장을 준비했다. [02편 원본 대조](episodes/02-source-notes.md)

이 폴더는 Jiho의 GCN/GNN 연재를 다른 AI나 다음 세션이 같은 기준으로 이어가기 위한 작업 기준이다. 사용자가 지정한 [자가개선 AI 02](https://jjo-0.github.io/posts/self-improving-ai-02-learning-targets/)처럼 원본 슬라이드·논문 그림, 실제 강의 설명, 한국어 보충, 수식 풀이를 한 흐름으로 읽을 수 있게 만든다. **출처 링크 모음만으로 집필을 완료하지 않는다.**

## 다음 작업자가 처음 읽을 순서

1. [HANDOFF.md](./HANDOFF.md): 현재 상태, 바로 다음 작업, 실제 접근 제한.
2. [DESIGN.md](./DESIGN.md): 원본 이미지·스크립트·보충 자료를 배치하는 집필 계약.
3. [CURRICULUM.md](./CURRICULUM.md): 9개 Part, 50편의 질문·출처·실습·연결.
4. [SOURCES.md](./SOURCES.md)와 [sources.json](./sources.json): 공식 URL, 판본, 확인 수준, PDF/영상 구분.
5. [LITERATURE.md](./LITERATURE.md): 리뷰·서베이 선정 이유, 원 논문과 연결, 읽은 범위.
6. [01편 작업 명세](./episodes/01-brief.md), [원본 관찰 메모](./episodes/01-source-notes.md), [자산 manifest](./episodes/01-source-assets.json): 실제 읽은 쪽·해시·이미지 경로·credit.
7. [자막 확인 기록](./episodes/01-transcript-verification.md), [JSON 지도](./episodes/01-transcript-map.json)/[CSV](./episodes/01-transcript-map.csv), [68쪽 coverage](./coverage/cs224w-2026-01.json): 원본 페이지와 실제 자막/본문 대응.
8. [01편 검증 기록](./episodes/01-validation.md), [계산 검산](./episodes/verify-01-examples.py), [ACCESS.md](./ACCESS.md). 초기 근거는 [강의·책 조사](./research/courses-and-books.md), [PDF receipts](./research/pdf-receipts.json), [예시 분석](./research/exemplar-analysis.md), [문헌 원기록](./research/literature-records.json)에서 추적한다.

## 사용자가 요청한 결과

- **본문 형식:** 원본 사진을 먼저 보여 주고 그 장면의 의미, 강사의 실제 설명, 수식 유도, 숫자 예제, 다른 강의·책·논문의 보충을 연결한다.
- **연속성:** 자료를 찾은 이유, 실제 읽은 범위, 남은 작업, 다음 회차의 시작 위치를 저장해 대화 기록 없이도 재개할 수 있게 한다.
- **논문 보강:** Undermind와 공식 출처를 사용해 권위 있는 리뷰와 중요한 원 논문을 함께 고른다. 실제 Annual Reviews 논문과 다른 출판사의 종합 리뷰를 구분한다.
- **접근 지원:** 원문이 필요하면 정확한 자료·판본·페이지·사용 목적을 Jiho에게 요청한다. 공개 자료로 가능한 작업은 계속한다.

## 학습 구조

| Part | 회차 | 핵심 질문 | 중심 자료 |
|---|---:|---|---|
| I | 01–05 | 무엇을 노드와 관계로 모델링하는가? | CS224W 2026 L1–2, Télécom Paris L1, Hamilton |
| II | 06–11 | 그래프의 주파수와 필터는 어떻게 정의하는가? | Télécom Paris L2, UPenn AAAI 2025, Shuman |
| III | 12–17 | ChebNet에서 GCN이 어떻게 나오는가? | CS224W L3, ChebNet·GCN 원 논문 |
| IV | 18–23 | 메시지를 만들고 모으는 선택이 무엇을 바꾸는가? | CS224W L4–5, MPNN·GAT·GIN·DiffPool |
| V | 24–29 | 어떤 그래프를 구분하지 못하고 왜 깊이가 문제가 되는가? | CS224W L6–7, GDL, 이론 논문 |
| VI | 30–35 | 좌표·시간·사람·로봇을 다루려면 무엇이 필요한가? | GDL 기하 그래프, Télécom L4, EGNN·ST-GCN |
| VII | 36–40 | Attention에 그래프 구조를 어떻게 넣는가? | CS224W L8, Graphormer·SAN·GraphGPS |
| VIII | 41–45 | 관계 종류·추천·사전학습·생성은 어떻게 달라지는가? | CS224W L9–11, Télécom L5–6 |
| IX | 46–50 | 그래프를 넘어 전이되는 모델을 어떻게 평가하는가? | CS224W L12–17, GFM·RDL·GraphRAG |

50편은 편집상 기본 단위다. 실제 원본 범위가 과도하게 길면 `28a/28b`처럼 분할하고 부모 번호와 변경 이유를 남긴다. 기존 번호를 조용히 바꾸거나 분량을 맞추기 위해 원본을 생략하지 않는다.

## 이번 작업에서 확인한 것

- 예시 글의 실제 MDX, 이미지 배치, 수식 컴포넌트, 기존 연재 작업 기록.
- Stanford CS224W의 실제 Fall 2026 일정과 공개 자료 정책.
- L1 PDF의 **68쪽 인벤토리**를 보존했고 **1,21–32쪽만 개별 원해상도 시각 검수**했다. 본문21–32쪽의 원본12장을 순서대로 한국어 원고에 연결했다.
- 공개 영상은 Stanford Online의 **2021 영상**이며 2026 강의 녹화가 아니다. manual en-US 자막212개 segment를 읽고 네 구간의 개념 대응을 기록했다. 독립 음성/프레임 검수는 미실시다.
- Hamilton의 정의·특징·차수 선택 범위와 Annual Reviews Figure1 및 주변 선택 본문을 읽었다. 원본 WebP13개를 준비/저장소 복사했고 책 전체나 전체 자막은 공개하지 않는다.
- 경로/삼각형, 평균 집계, 반례, 순열 예제를 실행해 검산했다.
- Télécom Paris 원본 PDF는 2025년 표지, 웹노트는 별도 개정일을 갖는다.
- Undermind 심층검색 완료: 관련논문347편(초록·메타데이터기반). 전부정독한것은아님.
- 실제 Annual Reviews 리뷰, TNNLS·AI Open·Proceedings of the IEEE·Foundations and Trends 리뷰 및 후속 연구.

상세 증거와 아직 확인하지 않은 부분은 [조사 기록](./research/), [검증 기록](./VALIDATION.md), [이전 추천 감사](./PRIOR-RECOMMENDATIONS.md)에 남긴다. `sources.json`의 `verification`은 접근 증거이며 논문 전체 정독 여부를 대신하지 않는다.

## 산출물과 진행 상태

| 항목 | 현재 상태 |
|---|---|
| 50편의 질문·자료·실습 설계 | 작성 |
| 원본 목록 및 판본 구분 | 작성, 미확정 항목은 명시 |
| L1 페이지 지도 | 68쪽 보존; 1,21–32쪽 개별 검수, 본문12쪽의 실제 절/원본 이미지 연결 |
| 실제 강의 자막 | 2021 manual en-US 확보/읽음, 자막 경계 확인·개념 대응; 음성/프레임 독립 확인 아님 |
| GNN 01 본문·이미지 | 한영 전체 의미 대조·원본 WebP 13개·계산 검산 완료 |
| check/lint/SEO/harness·한영 구조 대조 | root 실행 PASS; 상세 증거는01편 검증 기록 |
| 한영 최종 검사·전체 빌드·content·브라우저 | PASS; 1581페이지, 4개 화면 조건·24개 스크린샷 검토 |
| PR #253 CI·병합·Pages 배포 | 완료, [출판 증거](./episodes/01-publication.json) 참조 |
| 새 GNN 게시글 공개 | [한국어](https://jjo-0.github.io/posts/graph-neural-networks-01-why-graphs/) · [English](https://jjo-0.github.io/en/posts/graph-neural-networks-01-why-graphs/); live 확인 완료 |

02편은 PDF 33–39쪽의 표현 선택을 다룬다. 인용 그래프의 방향과 영화 출연표의 투영을 계산한다. 다음 원본 범위는 PDF 40–68쪽의 03편이다.

공개 상태의 기준은 [progress.json](./progress.json)과 실제 게시글·배포 결과다. 설계 PR의 병합은 게시글 발행이 아니다.


출판·검사 증거: [01-publication.json](./episodes/01-publication.json), [01-validation.md](./episodes/01-validation.md). 문서만 수정한 push도 배포 workflow를 실행하므로 후속 마감 기록의 원격 반영 상태는 해당 run에서 확인한다.


## 공개 이미지 수

공개 이미지는 **14개: Stanford 원본 슬라이드 12개 + Annual Reviews 원본 그림 1개 + 필자 SVG 1개**다. `source_assets_count`는 13이며 전체 크기 이미지 링크와 HTTP/hash 검사 대상은 공개 이미지 14개다.
