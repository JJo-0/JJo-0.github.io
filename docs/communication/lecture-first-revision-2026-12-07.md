# 통신 001–004 강의형 개편 — 2026-12-07

## 변경 요구

강의 본문을 슬라이드의 시각적 요소를 설명하는 해설보다 개념 중심 수업으로 바꾼다. 앞 회차와 이번 학습 내용을 짧게 잇고, 출처는 링크 줄과 기존 그림 캡션에 유지한다. 전문 용어는 개념이 처음 설명되는 위치에서 참고 문서로 연결한다.

## 적용 범위

| 회차 | 수정 |
|---|---|
| 001 | Top-Down, 학습 목차, 호스트/통신 링크, 인터넷 구조, 응용 서비스와 프로토콜의 설명부터 시작하도록 도입 및 핵심 슬라이드 절 재작성. |
| 002 | 에지, 호스트, 접속망, 물리 매체, 코어를 실제 기술 제목과 정의로 설명. 에지/에지 컴퓨팅, 장치 기능, 전용/공유 자원을 구별. 003 대역폭으로 본문 내부 연결. |
| 003 | 주파수·시간 영역·필터·FDM부터 변조 및 심볼률·비트율, 주파수 대역폭/네트워크 대역폭, 스펙트럼 효율, AWGN 용량, HFC·CMTS·DOCSIS, 다중화/이중화/다중 접속, DSLAM·가입자선까지 순서대로 학습. 기존 6개 블록 수식을 보존하고 3개 추가. 확인 문제 5개. |
| 004 | 가정·무선·기업·데이터센터의 정의부터 설명하도록 절 도입 변경. 주요 장비 및 네트워크 용어에 참조 링크 추가. |

기존 한영 원고의 원본 슬라이드 1–20과 캡션·이미지는 그대로이며, 계산 예제와 출처 고지를 지우지 않는다. 원래 발행일은 유지한다. 한국어 및 영어 수정 원고는 sourceCommit `cf5c7b0a48ba17ca379a672967f29aea1dd725e9`에 기록되고 매니페스트에서 두 언어 해시를 다시 고정한다.

### 핵심 검산

- 100–106 MHz와 200–206 MHz는 중심 주파수가 다르나 각각 6 MHz 폭이다.
- 1 Mbaud에서 QPSK 2 bit/symbol은 2 Mbit/s, 16-QAM 4 bit/symbol은 4 Mbit/s (부호화·오버헤드 차감 전).
- 10 MHz × 2/4 bit/s/Hz = 20/40 Mbit/s. 20 MHz × 1 bit/s/Hz = 20 Mbit/s.
- 20 MHz, 선형 SNR 10: 20 × log2(11) = 69.18863237 Mbit/s. AWGN 채널의 이론적 용량이며 실제 goodput이 아니다.
- 120 Mbit/s 그룹에 3가구 × 60 Mbit/s 요구, 균등 할당 가정에서 각 40 Mbit/s.

원본 출처: 각 글의 공식 PPT/영상 링크와 기존 source-audit. 보충 출처: [Bandwidth (computing)](https://en.wikipedia.org/wiki/Bandwidth_(computing)), [Bandwidth (signal processing)](https://en.wikipedia.org/wiki/Bandwidth_(signal_processing)), [RFC 5136](https://www.rfc-editor.org/rfc/rfc5136.html), [MIT 6.451 Chapter 3](https://ocw.mit.edu/courses/6-451-principles-of-digital-communication-ii-spring-2005/resources/chap_3/). 새 개념의 참고 링크는 본문에 포함한다.

기존 브라우저 감사의 003 수식 기대값을 9로 수정하고, 양 언어에서 두 bandwidth 용어 링크와 spectral efficiency, RFC 5136 실제 DOM 링크를 확인하도록 추가했다. 기존 001–004 브라우저 검사, 이전 계산과 이미지 순서는 유지한다. 실제 CI/병합/공개 확인 상태는 PR에서 확인한다. 다음 미해설 원본은 1-21이다.

첫 PR 빌드의 Rendered Markdown audit에서 한국어 조사와 인접한 강조 문법 3곳(001, 002, 003)의 리터럴 `**`가 검출됐다. 해당 세 곳만 명시적 strong 요소로 수정하고 한국어 sourceCommit을 `24c2594ffe06221712ea28c44a9205afeb13cff1`로 갱신했다. 기존 수식·원본 그림·링크는 변경하지 않았다. 검사 완화 없이 재검증한다.
