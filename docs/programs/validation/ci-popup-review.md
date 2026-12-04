# DDPM 원본 이미지 팝업 CI 검토

검토일: **2026-12-04 (KST)**. 대상: PR [#264](https://github.com/JJo-0/JJo-0.github.io/pull/264)의 `reading (0)` 중 `browser-modern-ai-continuation.mjs` 검사. 이 문서는 읽기 전용으로 확인한 기존 CI 증거를 기록한다. 본문·브라우저 검사·하네스를 변경하거나 로컬 검사를 재실행하지 않았다.

## 판단과 검사 대상

**이번 Research/Programs 링크 수정이 DDPM 원본 이미지 링크를 회귀시켰다는 근거는 확인되지 않았다.** 두 CI의 저장된 6–8편 HTML과 그림 manifest가 바이트 단위로 동일했고, 관련 테스트와 공통 런타임 소스도 변경되지 않았다. 동일 입력에서 브라우저 실행 결과가 달라졌다는 증거이며, 입력·포커스·좌표 처리의 어느 단계가 원인이었는지는 확정되지 않았다.

| 항목 | 이전 검사 | 이번 검사 |
|---|---|---|
| CI run | [47260234989](https://github.com/JJo-0/JJo-0.github.io/actions/runs/47260234989) | [47261360456](https://github.com/JJo-0/JJo-0.github.io/actions/runs/47261360456) |
| `reading (0)` job | [144798338694](https://github.com/JJo-0/JJo-0.github.io/actions/runs/47260234989/job/144798338694), **success** | [144802588959](https://github.com/JJo-0/JJo-0.github.io/actions/runs/47261360456/job/144802588959), **failure** |
| PR head | `43c6142deef0490a12cfdfbae89a7fe14563231d` | `48e390a2cf1a4aa9507053da95bd6474dc444b02` |
| 실제 검사한 merge commit | `d0ff260df291539e7b07bb0f943c78f15367e6a5` | `0a133296078103988f3f377f76e76eff51fa1904` |
| merge base | `1a8127a39f50aabc8dbca5a834c4ddc44afe5a51` | `6f76d66ccc54ebad99539caf9d593ce3e174b306` |
| continuation 검사 결과 | 12개 본문·화면 폭·테마 조합, 28회 원본 이미지 활성화 통과 | 390px/light의 DDPM 통과 후 390px/dark의 DDPM 팝업 탐지 실패 |

이전 **전체 run**의 conclusion은 `cancelled`이고, 위 **개별 job**은 `success`였다. 이 기록은 이전 전체 CI가 통과했다는 주장이 아니다. merge commit은 job의 checkout 로그와 저장된 `tested-head.txt`로 확인했다.

## 비교한 원본 artifact와 파일

GitHub Actions API에서 아래 artifact를 내려받아 ZIP 내부의 파일 바이트를 직접 비교하고 SHA-256을 계산했다. archive digest는 **GitHub API가 보고한 값**이며, 아래 개별 파일 digest는 압축을 푼 파일 바이트에서 계산한 값이다.

- 이전: [`reading-0-47260234989-attempt-1`, artifact `15806103278`](https://api.github.com/repos/JJo-0/JJo-0.github.io/actions/artifacts/15806103278), 43,462,647 bytes. API archive SHA-256: `d8b72c2395398130e0f30966593147a66250c169e4054cfa126067ad7a31ee79`.
- 이번: [`reading-0-47261360456-attempt-1`, artifact `15807016653`](https://api.github.com/repos/JJo-0/JJo-0.github.io/actions/artifacts/15807016653), 27,612,566 bytes. API archive SHA-256: `8140555ae7b657f2d41fa14474f0a7b54c5237b262c2004e8485835f5f5e933b`.

모든 비교 경로는 artifact 안의 `continuation-review/` 기준이다.

| 파일 | 양쪽 크기(bytes) | 바이트 비교 | 양쪽 파일 SHA-256 |
|---|---:|---|---|
| `part-6.html` | 430,535 | 동일 | `3b208cb06982797a9904f5384f735664a92ff745b73448146056a890b7a1b4d9` |
| `part-7.html` | 364,505 | 동일 | `bc2c652bddf475a25851536a46bfc48d62f2375502dfac2697a8282e225f956b` |
| `part-8.html` | 332,418 | 동일 | `d3e1d8f8077e48cd400a9be1eb7900066981abca04a66cf9c6152147108282ca` |
| `figures.json` | 13,936 | 동일 | `db0bdab0973bd2ae09beec5ae7583a8042837dcb3eb522daccb7e395519d1c9b` |

두 archive 전체가 같다는 뜻은 아니다. 실패 run은 검사 도중 중단되어 캡처 수가 다르다. 위 결과는 저장된 HTML과 manifest 4개에 대한 비교이며, 전체 `dist`의 모든 파일을 개별 비교한 결과는 아니다.

## 실행 로그와 코드에서 확인한 범위

실패 run에서도 **12:48:12 KST**에 7편의 390px/light 조합이 `nativeFullSize: true`로 통과했다. 이후 같은 `touchStart`→`touchEnd` 활성화 경로를 사용한 390px/dark의 `ddpm-fig-2`가 **12:48:28 KST**에 실패했다. 이전 job은 390px/dark를 포함한 12개 조합과 28회 활성화를 모두 통과했다. 실패 artifact의 `failure.json`은 `part: 7`, `width: 390`, `theme: dark`, `figure: ddpm-fig-2`를 기록한다. `failure.png`를 직접 확인했을 때 PNG는 정상 표시되며 이미지 위를 덮은 패널은 보이지 않았다.

`spaceship-ui/scripts/browser-modern-ai-continuation.mjs`의 실패 지점은 `originalPopup()`의 line 45이다. 이미지 로딩·크기·출처·정확한 `src` 검사와, 폰트 완료·두 프레임 위치 안정성·`elementFromPoint()` 검사를 거친 뒤 단 한 번의 터치 입력을 보낸다. 이후 10초 동안 **예상한 정확한 PNG URL의 새 page target을 발견하지 못한 것**이 이번 assertion의 직접적인 의미다. 이벤트 발생·취소 여부나 예상과 다른 URL의 target 목록을 저장하지 않아 실제 원인은 구별할 수 없다.

두 PR head 사이 사이트 소스 변경은 `research.astro`의 링크 속성, `programs.astro`의 내부 경로, `IntelligenceObservatory.astro`의 Programs 링크뿐이다. Header, `PaperReadingFigure.astro`, 논문 본문, 공통 navigation runtime, 검사 및 하네스에는 delta가 없다. `PaperReadingFigure.astro`는 일반 `target="_blank"` 링크를 사용하고, 공통 `transition.ts`는 `_self` 이외 target을 제외한다. Observatory는 해당 논문 본문에 포함되지 않는다. base 변경인 `6f76d66`도 `1a8127a`를 부모로 가지며 `docs/information-theory/`의 공개 검증 기록·스크린샷 5개만 바꾼다.

## 다음 확인 원칙

Research/Programs의 한국어 글 canonical 경로와 영어 절 링크 규칙 수정 후 **새 전체 CI에서 기존 팝업 검사를 변경 없이 재실행한다.** 이 문서는 그 새 실행의 성공을 미리 기록하지 않는다. 이번 실패만으로 본문 수정, 추가 클릭 재시도, assertion 제거 또는 timeout 확대를 정당화하지 않는다.

동일 실패가 반복되면 한 번의 활성화 조건을 유지한 채 입력 직전·직후 rect와 hit element, scroll/visual viewport, focus·visibility, touch/click 이벤트의 `defaultPrevented`, 새 target의 URL·opener를 수집해 원인을 좁힌다. 현재 결론은 **관련 회귀를 입증할 근거가 없고 브라우저 실행 변동 가능성이 남아 있다**는 범위다.

## 후속 실행 결과

2026-12-04 후속 [run `47263377717`](https://github.com/JJo-0/JJo-0.github.io/actions/runs/47263377717)의 [`reading (0)` job `144809288059`](https://github.com/JJo-0/JJo-0.github.io/actions/runs/47263377717/job/144809288059)은 **success**로 완료되었다. 대상 head는 `12b35d17af8f0cfdeb5940d76c58040703f09ee9`이며, DDPM 본문·팝업 검사·하네스를 변경하지 않았다. 이 성공은 앞선 실행 차이의 원인을 확정하지 않는다. 해당 전체 run은 영어 404 메뉴의 별도 Programs 경로 누락 때문에 failure였으며, 모든 검사 통과로 표현하지 않는다.
