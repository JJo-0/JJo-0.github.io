# 통신 002 발행 기록

2026-12-02 19:25:02 KST에 한국어 원고, 전체 영어 번역, 루트 README 정리를 `main`에 병합했다. 병합 커밋 `fa29c414695bb2ccd62899219cd8af2cd8b256a4`의 Pages 배포와 두 언어의 공개 화면 확인을 완료했다. [한국어](https://jjo-0.github.io/posts/communication-002-network-edge-and-access/) · [영어](https://jjo-0.github.io/en/posts/communication-002-network-edge-and-access/) · [PR #256](https://github.com/JJo-0/JJo-0.github.io/pull/256)

## 원본 범위와 다음 회차

Kurose와 Ross의 *Computer Networking: A Top-Down Approach* 9판 Chapter 1 V9.0(2025년 6월)에서 **1-9~1-13**을 다뤘다. 두 언어 각각 저자 표기를 넣은 원본 전체 프레임 5장(1920×1080), 블록 수식 6개, 유선·무선 경로 비교와 검산한 큐·무선 점유 시간 예제를 담았다. 보조 §1.2 영상은 8판 자료로 표시했다. [원본 조사 및 검산](./episode-002-source-audit.md) · [저자 원본 PPTX](https://gaia.cs.umass.edu/kurose_ross/ppt-9e/Chapter_1_v9.0.pptx)

**다음 시작점은 1-14다.** 가정에서 케이블 헤드엔드까지의 경로를 따라 주파수 분할 다중화(FDM)를 설명한다. 다음 회차의 끝은 1-15의 케이블 접속 후속 내용과 1-16의 DSL 전환을 확인한 뒤 정한다. 001과 002는 9단계·32개 단원·284개 학습 단위로 구성된 연재의 첫 단계에 속한다. [연재 재개 기록](./README.md)

루트 `README.md`에서 `AI Benchmark 집필 재개`와 `Research series plans` 두 블록에 해당하는 8줄을 제거했다. 두 번째 블록의 GCN 설계 링크도 제거 범위에 포함됐다. 링크가 가리키던 집필 자료는 계속 사용할 수 있다. [AI Benchmark 설계](../ai-benchmark/README.md) · [GCN 설계](../graph-neural-networks/README.md)

## 원본과 번역 해시

| 파일 | SHA-256 |
| --- | --- |
| 저자 원본 Chapter 1 PPTX | `82b5c78c1845c85f714ca8f7973f7252edae00265f75af5a12075d1b87591419` |
| 최종 한국어 MDX | `75583b56c8514f36ecb364c8f4ed5a81c8e36f01fce0da1ec9d9c4c0d0c494d1` |
| 최종 영어 MDX | `0335c2c56be2645d1843ab3acf824ea083e7c7b862c04400117d89a5458fc894` |

번역 매니페스트의 `sourceCommit`은 `16a073d681dc68802381c57347253d2925d4f2b1`이다. 이 커밋은 병합 이력에 포함되며 한국어 원고의 바이트가 최종본과 일치한다. 두 원고의 해시와 원본 이미지 5개의 일치 여부를 독립적으로 확인했다. [한국어 원본 스냅샷](https://github.com/JJo-0/JJo-0.github.io/commit/16a073d681dc68802381c57347253d2925d4f2b1)

## 검토, CI, 병합

- 작업 검토에서 IPv4 서브넷과 접근 가능한 기본 게이트웨이 전제를 명시하고 영어 도입부의 목적지 표현을 정리했다. 전체 변경 검토에서 발견한 한국어 확인 문제의 표현은 서버 목적지와 경유 자원을 구분하도록 수정했고, 범위 재검토를 통과했다. 기존 글과 이번 글의 저작권 고지, 분류, 번역 매니페스트, 브라우저 감사와 이미지가 모두 병합에 포함됐음을 독립적으로 확인했다. [PR #256](https://github.com/JJo-0/JJo-0.github.io/pull/256)
- 후보 `c72055ea5824b2b2b769593a45a09d727e93a490`의 Blog CI 첫 실행에서 소스·빌드·브라우저 검사와 최종 `quality`를 포함한 **20개 작업이 모두 통과**했다. 최종 `quality` 작업은 2026-12-02 19:24:33 KST에 완료됐다. Chrome 회귀 검사에서 390px와 1440px의 001·002 한·영 독자 화면 및 Writing 목록에 001·002가 포함된 것을 검증했다. [Blog CI](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46859060366) · [최종 quality 작업](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46859060366/job/143389236154)
- 실제 병합 커밋 `fa29c41`의 Blog CI도 **20개 작업을 모두 통과**했으며, 최종 `quality`가 2026-12-02 19:35:39 KST에 완료됐다. [병합 후 Blog CI](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46860946231)
- 이전 후보의 Home 동기화 검사는 두 차례 시간 초과가 발생했다. 이번 CI에서는 모션 준비 상태가 대기 전 `false`, 입력 직전 `true`였고 상태 동기화가 통과했다. 대기 조건은 기존 런타임 준비 표시와 애니메이션 프레임 두 번이며 입력과 검증 조건을 그대로 사용했다. 과거 두 실행의 입력과 런타임 초기화 순서는 로그에서 확인할 수 없었다. [Home 검사 로그](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46859060366/job/143384853388)
- `main`의 AI Benchmark 09 인계 문서가 반영된 상태로 일반 병합했다. CI 후보와 병합 커밋 사이의 변경은 `docs/ai-benchmark/README.md` 한 파일이며, 원고·이미지·실행 코드에는 CI에서 검사한 후보의 내용이 들어갔다. [후보와 병합 비교](https://github.com/JJo-0/JJo-0.github.io/compare/c72055ea5824b2b2b769593a45a09d727e93a490...fa29c414695bb2ccd62899219cd8af2cd8b256a4)

## Pages 배포와 공개 확인

| 항목 | 관찰 결과 |
| --- | --- |
| GitHub Pages | **통과.** 2026-12-02에 `fa29c41` 빌드 19:28:18 KST, 배포 19:28:53 KST, 공개 접속 검사 19:29:13 KST 완료. 공개 브라우저 검사 5개와 읽기 검사 4개를 포함한 총 13개 작업이 성공했으며, 실행은 19:34:30 KST에 완료됐다. [Pages 실행](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46860946213) · [빌드](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46860946213/job/143389769023) · [배포](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46860946213/job/143391657339) · [공개 접속](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46860946213/job/143392004558) · [최종 live-smoke](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46860946213/job/143395088335) |
| 한국어·영어 공개 페이지 | **확인 완료.** 2026-12-02 19:29~19:34 KST에 두 페이지의 정규 URL과 전체 본문을 확인했다. 각 페이지에서 `slide-09.webp`~`slide-13.webp`가 순서대로 1920×1080으로 로드됐다. 첫 이미지는 즉시 로딩, 나머지는 지연 로딩으로 설정됐다. 캡션, 원본 PPTX 링크와 전체 크기 이미지 링크를 확인했다. 각 페이지의 KaTeX 블록 수식은 6개, 렌더링 오류는 0개였다. [한국어](https://jjo-0.github.io/posts/communication-002-network-edge-and-access/) · [영어](https://jjo-0.github.io/en/posts/communication-002-network-edge-and-access/) |
| 시리즈와 공개 화면 | **확인 완료.** 9단계 지도에서 현재 1단계가 표시됐다. 한국어↔영어 전환과 두 언어 각각에서 001↔002 이동을 직접 확인했다. 공개 데스크톱 뷰포트 1363px에서 페이지 폭은 1348px였고 가로 넘침이 없었다. |

## 작업 결정

1. 사용자 요청 범위에 따라 이번 회차의 병합, 배포와 공개 확인까지 진행한다.
2. 최신 `main`에서 별도 작업 트리를 사용해 동시 작업을 보존한다.
3. 9판 원본 슬라이드, 8판 보조 영상과 필자 계산 모델의 출처를 구분한다.
4. 시리즈·언어 렌더링 검사는 해당 후보를 새로 빌드한 뒤 실행한다.
5. 두 언어의 원고, 슬라이드 경로, 시리즈 이동과 번역 출처를 한 회차로 검토한다.
6. 기존 분류 레지스트리에 002를 등록하고 계획에 범위를 기록한다.
7. 양언어의 경로 전제를 고칠 때 영어 도입부를 함께 명확히 하고 해시를 갱신한다.
8. `main`의 동시 변경을 통합하고 양쪽 내용을 보존한 후보를 다시 검증한다.
9. 두 차례 Home 시간 초과 뒤 기존 준비 대기를 재사용하고 원래 입력·비교·제한 시간을 유지한다. 준비 상태와 이벤트를 기록하고 이 수정만 독립적으로 재검토한다.
