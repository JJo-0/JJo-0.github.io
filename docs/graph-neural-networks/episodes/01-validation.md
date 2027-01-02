# 01편 검증 기록

확인일: **2026-12-02 (Asia/Seoul)**. 현재 상태: **`published`**. 원본·문서·계산·한영 전체 의미 대조·전체 빌드·content·브라우저 검증은 PASS다. PR #253 병합·배포·한영 live 확인까지 완료했다.

## 원본 충실도와 읽은 범위

한국어 원고의 12개 원본 슬라이드가 PDF 21–32 순서와 실제 그림에 일치하는지 독립 검토했다. PDF25의 Sun/Wheel/Cart 구성 계층, PDF26의 테이블 스키마, PDF27의 Users–Sales–Products 행 노드를 구분한다. 관계의 유용성을 성능 보장으로 확대하지 않았고, 그래프의 불규칙성을 국소 이웃의 부재로 설명하지 않았다.

Hamilton은 PDF9–14,17–19의 선택 본문과 지정 4쪽의 시각 검수 범위에만 근거한다. Annual Reviews는 PDF1 라이선스, PDF4–6의 선택 설명과 Figure 1 전체 패널·캡션을 확인했다. 모델 유형 개념도를 로봇/비전의 성능 증거로 사용하지 않는다. 책·논문 전체를 정독했다는 상태는 부여하지 않았다.

자세한 원본 관찰은 [01-source-notes.md](./01-source-notes.md), 원본 URL·판본·SHA256·그림 크기·credit은 [01-source-assets.json](./01-source-assets.json)에 보존했다.

## 문서와 실제 파일의 일치 검사 — PASS

Python 표준 라이브러리, 이미지 메타데이터 검사와 생성된 HTML 파싱으로 다음을 확인했다. 기존 설계 검증의 “50편 전부 planned” 가정을 재사용하지 않고, 실제 01편 상태와 02–50편 예정 상태를 구분했다.

| 항목 | 실제 결과 |
|---|---|
| JSON 파싱 | 원본 등록부와 새 출판 증거를 포함한 13개 JSON 통과 |
| 자료 ID | 124개, 중복 없음; 회차별 source 참조 유효 |
| 회차 상태 | 01편 published, 02–50편 planned; 실제 공개 URL은01편에만 있음 |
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

Anchor 검사는 생성된 한국어 dist HTML을 파싱했다. 이후 전체 build 종료 코드0과 브라우저 검사도 별도로 확인했다. 각 검증의 식별자와 범위는 [출판 증거](./01-publication.json)에 구분했다.

## 계산 검산 — PASS

[verify-01-examples.py](./verify-01-examples.py)를 실제 실행했고 다음 결과를 확인했다.

| 예제 | 결과 |
|---|---|
| 경로의 이웃 합 | `(1,2,1)` |
| 삼각형의 이웃 합 | `(2,2,2)` |
| 그래프 합 | 경로 4, 삼각형 6 |
| 이웃 평균 | 두 그래프 모두 `(1,1,1)` |
| 6-cycle과 두 개의 분리된 삼각형 | 각 노드 2, 합 12로 동일 |
| 특징 2, 3, 5인 경로를 순서 3, 1, 2로 변경 | `(8,5,10)`, 합 23 유지 |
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
| 한영 최종 내용 검사 | PASS; 두 원고 전체를 읽고 그림 해석·판본·계산·반례·순열·Annual 범위를 대조 |
| `pnpm build` | PASS, exit0; 1581페이지, image optimizer와 rendered-markdown audit 포함 |
| `pnpm content:check` | PASS, exit0 |
| 390px/1440px 브라우저 검수 | PASS, Chromium141; 한영4경우·24스크린샷 직접 검토, 제품 이슈 없음 |
| PR #253 CI·병합 | PASS/merged; 실제SHA·run은[출판 증거](./01-publication.json) 참조 |
| 배포·live 확인 | PASS; [배포 run](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46831755187), [한국어](https://jjo-0.github.io/posts/graph-neural-networks-01-why-graphs/), [English](https://jjo-0.github.io/en/posts/graph-neural-networks-01-why-graphs/) |

현재 검사 결과는 [progress.json](../progress.json)에도 있다. 초기 설계 PR #251의 [VALIDATION.md](../VALIDATION.md)는 본문 집필 전의 역사적 기록으로 보존한다.

## 실제 검증 식별자와 화면 범위

- 로컬 테스트 커밋: `160fe778b1c832d96dc393755ba235b075bcf6e3`.
- 원격 PR #253 head: `6f6a2a294caf93423d65499b1205d93b1064382a`.
- 동일 tree: `300897c1817471e01a0e32b5fc0435dbb9b5c859`.
- 브라우저 검사 시각: 2026-12-02T06:59:28.000Z, **15:59:28 KST**.
- 한영 각390/1440px의4경우에서14이미지·25수식·9 Part/50편 지도, 공개 이미지 HTTP200, 언어 전환, Writing 링크를 확인했다. 예정02편에는 실제 글 링크가 없다.
- 24스크린샷의 직접 시각 검토에서 제품 이슈가 없었다. 모바일의 긴 수식/표는 내부 가로 스크롤을 사용하며 페이지 전체 넘침은 없었다.
- 신규 taxonomy 누락과 MDX 강조4곳은 수정했다. 기존 검사 gate는 유지했다.

## 공개 완료와 재개

PR [#253](https://github.com/JJo-0/JJo-0.github.io/pull/253), tested tree `300897c1817471e01a0e32b5fc0435dbb9b5c859`, merge `7c54ebb4a04b7800af609f43412b87cc346b0a1e` at `2026-12-02T07:19:46Z`, [배포 run](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46831755187), live `2026-12-02T07:34:09.808657+00:00`. 한영 live 확인 시각은 `2026-12-02T07:34:09.808657+00:00`다. 이번 요청인 첫 단원은 완료했으며 다음 사용자 요청에서 02편 PDF33–39쪽부터 이어간다.

## GitHub CI 재시도 이력

Candidate articles reading run `46828389486`의 첫 시도는 build·static gate 통과 후 Chrome DevTools endpoint 시작 시간초과로 실패했다. 페이지 탐색 전이었고 stderr는 비어 있었다. 원고/제품 소스 오류는 식별되지 않았다. 기존 gate와 규칙을 유지한 채 실패한 job만 재실행 요청했다. 최종 결과는 [출판 증거](./01-publication.json)의 `github_ci.retry_history`에 남긴다.

재실행 최종 결과: 동일 head의 attempt 2가 **2026-12-02 16:15:20 KST**에 completed/success로 갱신되었다.

## 테스트한 소스와 공개 소스의 연속성 — PASS

로컬 테스트 커밋 `160fe778b1c832d96dc393755ba235b075bcf6e3`과 공개 merge `7c54ebb4a04b7800af609f43412b87cc346b0a1e` 사이에서, 이번 PR의 docs를 제외한 GNN 콘텐츠·자산·UI·taxonomy **24개 경로**가 `git diff --quiet`로 바이트 동일함을 확인했다. `english-edition.json`은 다른 회차 변경을 보존하면서 GNN 한영 pair 객체 전체가 동일하다. Root가 실행한 추가 확인이며 제품 파일 수정은 없었다.

## 관찰 시점의 Pages 배포와 전역 검사 상태

관찰 시각: **2026-12-02T16:34:55.298000+09:00**. 아래 상태는 이 시각의 기록이며 이후 전역 검사 결과를 추정하지 않는다.

| 대상 | 관찰한 상태 | 결론 |
|---|---|---|
| Pages build/content job | completed | success |
| Pages deploy job | completed | success |
| 배포 workflow 전체 | in_progress | 미확정 |
| 사이트 전역 live-smoke | in_progress | 미확정 |

Pages build/content·deploy 성공 및 새 한영 글 및 공개 이미지 14개(원본 자료 13개와 필자 SVG 1개)의 HTTP200·hash 일치를 공개 확인 기준으로 사용한다. 배포 workflow 전체와 별도 사이트 전역 live-smoke는 위에 관찰한 상태를 그대로 기록한다. 진행 중인 workflow를 PASS로 표시하지 않으며 기존 자동 검사나 gate를 변경하지 않는다.

공개 후에도 개별 시각 검수는 PDF1,21–32쪽만 완료이며, 전체 책/논문 정독·독립 음성/프레임 검수·전체 자막 공개 상태를 확대하지 않는다. 문서 마감 push도 배포 workflow를 실행하므로 후속 원격 반영 결과를 별도로 확인한다.


## 공개 이미지 수

공개 이미지는 **14개: Stanford 원본 슬라이드 12개 + Annual Reviews 원본 그림 1개 + 필자 SVG 1개**다. `source_assets_count`는 13이며 전체 크기 이미지 링크와 HTTP/hash 검사 대상은 공개 이미지 14개다.
