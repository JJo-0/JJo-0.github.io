# 통신 연재 재개 기록

교육과정은 9단계, 32개 단원, 284개 학습 단위다. 글 수는 원본의 논리적 경계에 따라 정한다. 001–011은 첫 단계인 공통 출발점에 속한다.

| 회차 | 원본 범위와 독자의 질문 | 발행 기록 |
|---|---|---|
| 001 · 인터넷의 구성과 프로토콜의 역할 | 9판 Chapter 1 V9.0(2025년 6월), 1-1–1-8. 카메라의 장면이 서버에 도착했다고 어느 지점에서 말할 수 있는가? | [PR #249](https://github.com/JJo-0/JJo-0.github.io/pull/249)로 공개. [한국어](https://jjo-0.github.io/posts/communication-001-internet-and-protocols/) · [영어](https://jjo-0.github.io/en/posts/communication-001-internet-and-protocols/) |
| 002 · 카메라에서 첫 라우터까지, 어디에서 전송 경로가 겹칠까? | 같은 판본의 1-9–1-13. 로컬 서버와 외부 서버로 가는 유선·무선 경로에서 합쳐지는 자원과 그 용량을 어떻게 찾는가? | 2026-12-02 [PR #256](https://github.com/JJo-0/JJo-0.github.io/pull/256)로 배포 및 공개 화면 확인 완료. [한국어](https://jjo-0.github.io/posts/communication-002-network-edge-and-access/) · [영어](https://jjo-0.github.io/en/posts/communication-002-network-edge-and-access/) · [발행 기록](./episode-002-release.md) |
| 003 · 케이블과 전화선은 무엇을 공유하고, 업로드는 무엇에 막힐까? | 같은 판본의 1-14–1-16. FDM에서 대역을 어떻게 나누고, HFC와 DSL에서는 각각 어디에서 용량을 공유하며, 파일 업로드 시간을 어느 전송률로 계산하는가? | 2026-12-04 [PR #262](https://github.com/JJo-0/JJo-0.github.io/pull/262)로 배포 및 공개 화면 확인 완료. [한국어](https://jjo-0.github.io/posts/communication-003-cable-fdm-and-dsl/) · [영어](https://jjo-0.github.io/en/posts/communication-003-cable-fdm-and-dsl/) · [발행 기록](./episode-003-release.md) · [원본·계산·번역 검증](./episode-003-source-audit.md) |
| 004 · 집 안의 공유기부터 데이터센터까지, 패킷은 어디로 갈까? | 1-17–1-20. 가정·무선·기업·데이터센터의 실제 전달 경로와 공유 자원을 비교한다. | 2026-12-07 [PR #270](https://github.com/JJo-0/JJo-0.github.io/pull/270) 병합·Pages 배포·공개 화면 확인 완료. [한국어](https://jjo-0.github.io/posts/communication-004-access-networks/) · [영어](https://jjo-0.github.io/en/posts/communication-004-access-networks/) · [발행 기록](./episode-004-release.md) · [원본·계산·번역 검증](./episode-004-source-audit.md) |
| 005 · 패킷은 보내는 데 얼마나 걸릴까? 패킷화와 전송 지연 | 1-21. 계층별 데이터 단위, L/R, d/v, MTU·헤더·Ethernet 반복 슬롯, 카메라 전송 예제. | 2026-12-08 [PR #275](https://github.com/JJo-0/JJo-0.github.io/pull/275) 병합·Pages workflow 성공. [한국어](https://jjo-0.github.io/posts/communication-005-packet-transmission-delay/) · [영어](https://jjo-0.github.io/en/posts/communication-005-packet-transmission-delay/) · [배포](https://github.com/JJo-0/JJo-0.github.io/actions/runs/47975603622) · [집필 계획](./episode-005-spec.md) · [원본·계산·번역 검증](./episode-005-source-audit.md) |
| 006 · 물리 매체와 패킷 교환 네트워크 | 1-22–1-32 (11장). 물리 매체에서 코어·라우팅·포워딩·파이프라인·큐잉·손실까지 연결한다. | 2026-12-09 [PR #277](https://github.com/JJo-0/JJo-0.github.io/pull/277) 병합, 최종 PR CI 20/20 통과, Pages build/deploy/live-probe 성공. [전체 Pages workflow](https://github.com/JJo-0/JJo-0.github.io/actions/runs/48221334470)는 별도 기존 공개 회귀 검사 실패. [한국어 원고](../../spaceship-ui/site/content/posts/communication-006-physical-media-and-packet-switching.mdx) · [영어 원고](../../spaceship-ui/site/content/english/en-communication-006-physical-media-and-packet-switching.mdx) · [집필 계획](./episode-006-spec.md) · [원본·계산·번역 검증](./episode-006-source-audit.md) |
| 007 · 회선 교환과 인터넷 연결 구조 | 1-33–1-45 (13장). 자원 예약, FDM/TDM, 이항분포, 통계적 다중화, ISP·트랜짓·IXP·CDN. | 2026-12-09 [PR #277](https://github.com/JJo-0/JJo-0.github.io/pull/277) 병합, 최종 PR CI 20/20 통과, Pages build/deploy/live-probe 성공. 전체 Pages workflow의 기존 공개 회귀 검사 실패는 006과 동일. [한국어 원고](../../spaceship-ui/site/content/posts/communication-007-circuit-switching-and-internet-structure.mdx) · [영어 원고](../../spaceship-ui/site/content/english/en-communication-007-circuit-switching-and-internet-structure.mdx) · [집필 계획](./episode-007-spec.md) · [원본·계산·번역 검증](./episode-007-source-audit.md) |
| 008 · 네트워크 성능: 지연·손실·처리율과 대기행렬 | 1-46–1-58 (13장). 네 가지 지연, M/M/1과 Little의 법칙, traceroute/RTT, 손실, Goodput, 병목과 TCP BDP. | 2026-12-09 [PR #282](https://github.com/JJo-0/JJo-0.github.io/pull/282) 병합, 최종 PR CI 20/20 통과. 해당 병합의 Pages 실행은 후속 main 실행으로 취소되었으며 [후속 Pages 실행](https://github.com/JJo-0/JJo-0.github.io/actions/runs/48227988073)의 build/deploy/live-probe 성공, 전역 live-browser 및 live-smoke는 실패로 기록됨. [한국어 원고](../../spaceship-ui/site/content/posts/communication-008-network-performance.mdx) · [영어 원고](../../spaceship-ui/site/content/english/en-communication-008-network-performance.mdx) · [집필 계획](./episode-008-spec.md) · [원본·계산·번역 검증](./episode-008-source-audit.md) |
| 009 · 네트워크 보안: 기밀성·무결성·인증·가용성과 다층 방어 | 1-59–1-65 (7장). CIA, 위협 모델, AEAD·TLS·PKI·HMAC, 신선도, 가용성 및 OT 방어. | 2026-12-12 [PR #304](https://github.com/JJo-0/JJo-0.github.io/pull/304) 병합(`d48924ca`). 2026-12-17 공개 한영 경로 HTTP 200 확인. 한영 원고·원본 렌더·검산·로컬 HMAC 실습 확인. [한국어 원고](../../spaceship-ui/site/content/posts/communication-009-network-security.mdx) · [영어 원고](../../spaceship-ui/site/content/english/en-communication-009-network-security.mdx) · [집필 계획](./episode-009-spec.md) · [원본·계산·번역 검증](./episode-009-source-audit.md) |

| 010 · 프로토콜 계층과 캡슐화 | 1-66–1-77 (12장). 항공 여행의 계층 비유, UDP·IP·Ethernet, 스위치·라우터, 프레임 크기. | 2026-12-12 [PR #304](https://github.com/JJo-0/JJo-0.github.io/pull/304) 병합(`d48924ca`). 2026-12-17 공개 한영 경로 HTTP 200 확인. 한영 원고와 12장 원본 렌더. [원본·계산 검증](./episode-010-source-audit.md) |
| 011 · 인터넷의 역사와 패킷 관측 | 1-78–1-89 (12장). 인터넷의 설계 원리와 역사, 1장 요약, OSI·역캡슐화·관측 보충 자료. | 2026-12-12 [PR #304](https://github.com/JJo-0/JJo-0.github.io/pull/304) 병합(`d48924ca`). 2026-12-17 공개 한영 경로 HTTP 200 확인. 한영 원고와 12장 원본 렌더. [원본·계산 검증](./episode-011-source-audit.md) |

통신 011에서 Chapter 1의 본문과 보충 슬라이드까지 읽는다. 교재 순서로 이어지는 Chapter 2 원본 119장은 [응용 계층 원본 지도](./chapter-2-source-map.md)에 정리했다. 연재의 선행 순서를 따르는 독자는 [공통 기반 읽기 경로](./series-design.md#2-단계와-읽는-순서)를 함께 본다.


- [연재 설계 및 32개 단원 · 강의형 집필 기준](./series-design.md#강의형-집필-기준-2026-12-07)
- [001–004 강의형 개편 기록](./lecture-first-revision-2026-12-07.md)
- [1화 범위와 완료 기준](./episode-001-spec.md) · [1화 원본 조사](./episode-001-source-audit.md)
- [2화 범위와 완료 기준](./episode-002-spec.md) · [2화 원본 조사 및 검산](./episode-002-source-audit.md)
- [3화 범위와 완료 기준](./episode-003-spec.md) · [3화 원본 조사 및 검산](./episode-003-source-audit.md)
- [9판 저자 원본 PPTX](https://gaia.cs.umass.edu/kurose_ross/ppt-9e/Chapter_1_v9.0.pptx) · [저자 강의 목차](https://gaia.cs.umass.edu/kurose_ross/videos/1/)

### 012 · 소켓과 포트

[2장 원본 지도](chapter-2-source-map.md)의 2-1–2-16을 한영으로 작성했다. 카메라 요청 두 개를 로컬 TCP 연결로 보내 서버 포트 일치와 단말 포트 차이를 검산했다. 지도에서는 인터넷 공통 기반으로 분류했다. 다음 범위는 2-17–2-31 HTTP 요청·응답과 연결 시간이다.

### 013 · HTTP 요청과 응답

2-17–2-31 전체를 원본 순서로 수록했다. HTML과 JPEG 열 개를 직렬로 받는 경우의 대기와 전송 시간을 나눴다. 로컬 서버 한 연결에서 GET, HEAD, GET, GET 순으로 요청해 길이와 본문, 상태 코드를 비교했다.

### 014–022 · 응용 계층

[원본 대조 기록](chapter-2-source-map.md)에 영상별 대조 위치를 남겼다. 012–022에서 한영 각각 원본 119장을 한 번씩 사용한다. 물리 위치 117은 메일, 118–119는 스트리밍에 연결했다. 020은 M18에 맞춰 영상과 실시간 미디어에 배치하고, 글 목록은 회차순으로 유지한다.

### 023 · 전송 서비스

[공식 강의 3.1](https://youtu.be/lAvhH0XJLNE) 페이지의 영어 스크립트와 9판 3-1–3-9를 비교했다. 두 집에 열두 아이씩 있는 사례는 5–6장, 전송률과 지연 보장 질문은 9장에 연결했다. 원본 스크립트에 시간표시가 없었다. 두 소켓을 사용해 같은 주소에서 수신 순서와 대상이 독립적임을 실습했다. 3.2와 3.3은 자막 미확보다.
