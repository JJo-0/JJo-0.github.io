# 01편 검증 기록

확인일: **2026-12-02 (Asia/Seoul)**. 현재 상태: **`reviewed_publish_pending`**. 문서/원본/계산 검증은 PASS이며, 전체 빌드·브라우저·PR·병합·배포·live 확인은 별도 단계다. 공개 URL은 아직 `null`이다.

## 원본 충실도와 읽은 범위

한국어 원고의 12개 원본 슬라이드가 PDF 21–32 순서와 실제 그림에 일치하는지 독립 검토했다. PDF25의 Sun/Wheel/Cart 구성 계층, PDF26의 테이블 스키마, PDF27의 Users–Sales–Products 행 노드를 구분한다. 관계의 유용성을 성능 보장으로 확대하지 않았고, 그래프의 불규칙성을 국소 이웃의 부재로 설명하지 않았다.

Hamilton은 PDF9–14,17–19의 선택 본문과 지정 4쪽의 시각 검수 범위에만 근거한다. Annual Reviews는 PDF1 라이선스, PDF4–6의 선택 설명과 Figure 1 전체 패널·캡션을 확인했다. 모델 유형 개념도를 로봇/비전의 성능 증거로 사용하지 않는다. 책·논문 전체를 정독했다는 상태는 부여하지 않았다.

자세한 원본 관찰은 [01-source-notes.md](./01-source-notes.md), 원본 URL·판본·SHA256·그림 크기·credit은 [01-source-assets.json](./01-source-assets.json)에 보존했다.

## 문서와 실제 파일의 일치 검사 — PASS

Python 표준 라이브러리, 이미지 메타데이터 검사와 생성된 HTML 파싱으로 다음을 확인했다. 기존 설계 검증의 “50편 전부 planned” 가정을 재사용하지 않고, 실제 01편 상태와 02–50편 예정 상태를 구분했다.

| 항목 | 실제 결과 |
|---|---|
| JSON 파싱 | 문서 폴더의 12개 JSON 통과 |
| 자료 ID | 124개, 중복 없음; 회차별 source 참조 유효 |
| 회차 상태 | 01편 reviewed_publish_pending, 02–50편 planned; 공개 URL 모두 null |
| source coverage | PDF 1–68 각 1행, 총 68행 유지 |
| 개별 원해상도 검수 | 정확히 PDF 1, 21–32의 13개만 true |
| 표지 1쪽 | 판본/사용 안내 확인, 공개 이미지 null 유지 |
| CSV/JSON | 68행의 모든 CSV 필드가 JSON과 일치 |
| 실제 본문 절 | PDF 21–32의 12개 heading이 한국어 MDX와 일치 |
| 생성된 HTML anchor | 12개 본문 h2 및 참고자료 h2가 실제 한국어 dist HTML의 id와 일치 |
| WebP 13개 | 저장소 실제 파일·SHA256·bytes·width/height 모두 manifest와 일치 |
| 한영 원본 이미지 | 원본 WebP 13개의src가 양쪽MDX에 존재 |
| 원본 PDF 3개 | 실제 Stanford/Hamilton/Annual 파일 SHA256이 manifest와 일치 |
| 자막 지도 | 네 구간의 페이지/시작/끝/anchor가 JSON·CSV·coverage와 일치 |
| 판본 구분 | 모든 대응은 `conceptual_cross_edition_not_frame_alignment`; `audio_frame_verified=false` |
| 자막 원문 재게시 | docs의 `short_quote`에 원문 text 없음. 9단어/한영 합계 18단어와 위치만 보존; 전체 자막 미포함 |
| 로컬 작업경로 | 공개 01편 메타데이터/메모에 scratch 절대 경로 없음 |
| Markdown 상대링크 | 실제 대상 존재 검사 통과 |
| CSV 줄바꿈 | 두 파일 모두 LF; git whitespace 검사 통과 |

Anchor 검사는 실제 생성된 `spaceship-ui/dist/posts/graph-neural-networks-01-why-graphs/index.html`을 파싱했다. 페이지 생성이 성공했다는 증거이며 전체 `pnpm build` 종료 성공이나 브라우저 렌더 검사 결과를 대신하지 않는다.

## 계산 검산 — PASS

[verify-01-examples.py](./verify-01-examples.py)를 실제 실행했고 다음 결과를 확인했다.

| 예제 | 결과 |
|---|---|
| 경로의 이웃 합 | `(1,2,1)` |
| 삼각형의 이웃 합 | `(2,2,2)` |
| 그래프 합 | 경로 4, 삼각형 6 |
| 이웃 평균 | 두 그래프 모두 `(1,1,1)` |
| 6-cycle과 두 개의 분리된 삼각형 | 각 노드 2, 합 12로 동일 |
| 순서 3, 1, 2로 변경한 경로 | `(1,1,2)`,합 4 유지 |
| 순열 검사 | 24건 통과 |

이는 필자가 만든 산술 예제이며 학습 모델이나 벤치마크 실험이 아니다. self-loop·정규화·학습 가중치를 사용하지 않았고, 평균 집계 및 정규 그래프 반례로 해석 범위를 명시한다.

## 저장소 검사와 출판 단계

2026-12-02 root의 실제 실행 보고를 반영했다. 문서 담당자의 검사와 root의 사이트 검사를 구분한다.

| 검사/단계 | 상태 |
|---|---|
| `pnpm check` | PASS (root 실행) |
| `pnpm lint` | PASS (root 실행) |
| `pnpm seo:check` | PASS (root 실행) |
| `pnpm blog:harness:check` | PASS (root 실행) |
| 한영 구조 비교 | 14개 figure·25개 Math·30개 URL 대응 PASS (root 확인) |
| 한영 최종 내용 검사 | 최종 확인 대기 |
| `pnpm build` | 1581페이지 생성 후 이미지 optimizer 수행 중이라는 보고; 전체 PASS는 아직 미확인 |
| `pnpm content:check` | 대기 |
| 390px/1440px 브라우저 검수 | 대기 |
| PR/커밋·병합 | root가 실제 원격 결과 기록 예정 |
| 배포·live 확인 | 대기; 공개 URL null |

현재 검사 결과는 [progress.json](../progress.json)에도 있다. 초기 설계 PR #251의 [VALIDATION.md](../VALIDATION.md)는 본문 집필 전의 역사적 기록으로 보존한다.

## 공개 확인 뒤 갱신할 곳

1. `progress.json`: 검사 결과/PR/merge/live 증거, `published_episodes`, `drafted_episodes`, `public_url`, `episode_01` 상태, `next_episode`와 `next_action`.
2. `curriculum.json`과[CURRICULUM.md](../CURRICULUM.md): 01편 상태·실제 공개 URL.
3. [source-assets](./01-source-assets.json), [transcript-map](./01-transcript-map.json), [coverage](../coverage/cs224w-2026-01.json)/CSV: publication/live 상태를 갱신하되 읽은 범위·hash·자막 검증 수준은 유지.
4. [01 brief](./01-brief.md), [README](../README.md), [HANDOFF](../HANDOFF.md), 이 검증 기록: 완료한 출판 단계와 다음 범위인 PDF 33–39쪽을 같은 상태로 반영.

공개 뒤에도 전체 68쪽 정독, 독립 음성 청취, 전체 책/논문 정독 상태를 자동으로 올리지 않는다.
