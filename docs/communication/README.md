# 통신 연재 재개 기록

교육과정은 9단계, 32개 단원, 284개 학습 단위다. 글 수는 원본의 논리적 경계에 따라 정한다. 001–007은 첫 단계인 공통 출발점에 속한다.

| 회차 | 원본 범위와 독자의 질문 | 발행 기록 |
|---|---|---|
| 001 · 인터넷의 구성과 프로토콜의 역할 | 9판 Chapter 1 V9.0(2025년 6월), 1-1–1-8. 카메라의 장면이 서버에 도착했다고 어느 지점에서 말할 수 있는가? | [PR #249](https://github.com/JJo-0/JJo-0.github.io/pull/249)로 공개. [한국어](https://jjo-0.github.io/posts/communication-001-internet-and-protocols/) · [영어](https://jjo-0.github.io/en/posts/communication-001-internet-and-protocols/) |
| 002 · 카메라에서 첫 라우터까지, 어디에서 전송 경로가 겹칠까? | 같은 판본의 1-9–1-13. 로컬 서버와 외부 서버로 가는 유선·무선 경로에서 합쳐지는 자원과 그 용량을 어떻게 찾는가? | 2026-12-02 [PR #256](https://github.com/JJo-0/JJo-0.github.io/pull/256)로 배포 및 공개 화면 확인 완료. [한국어](https://jjo-0.github.io/posts/communication-002-network-edge-and-access/) · [영어](https://jjo-0.github.io/en/posts/communication-002-network-edge-and-access/) · [발행 기록](./episode-002-release.md) |
| 003 · 케이블과 전화선은 무엇을 공유하고, 업로드는 무엇에 막힐까? | 같은 판본의 1-14–1-16. FDM에서 대역을 어떻게 나누고, HFC와 DSL에서는 각각 어디에서 용량을 공유하며, 파일 업로드 시간을 어느 전송률로 계산하는가? | 2026-12-04 [PR #262](https://github.com/JJo-0/JJo-0.github.io/pull/262)로 배포 및 공개 화면 확인 완료. [한국어](https://jjo-0.github.io/posts/communication-003-cable-fdm-and-dsl/) · [영어](https://jjo-0.github.io/en/posts/communication-003-cable-fdm-and-dsl/) · [발행 기록](./episode-003-release.md) · [원본·계산·번역 검증](./episode-003-source-audit.md) |
| 004 · 집 안의 공유기부터 데이터센터까지, 패킷은 어디로 갈까? | 1-17–1-20. 가정·무선·기업·데이터센터의 실제 전달 경로와 공유 자원을 비교한다. | 2026-12-07 [PR #270](https://github.com/JJo-0/JJo-0.github.io/pull/270) 병합·Pages 배포·공개 화면 확인 완료. [한국어](https://jjo-0.github.io/posts/communication-004-access-networks/) · [영어](https://jjo-0.github.io/en/posts/communication-004-access-networks/) · [발행 기록](./episode-004-release.md) · [원본·계산·번역 검증](./episode-004-source-audit.md) |
| 005 · 패킷은 보내는 데 얼마나 걸릴까? 패킷화와 전송 지연 | 1-21. 계층별 데이터 단위, L/R, d/v, MTU·헤더·Ethernet 반복 슬롯, 카메라 전송 예제. | 2026-12-08 [PR #275](https://github.com/JJo-0/JJo-0.github.io/pull/275) 병합·Pages workflow 성공. [한국어](https://jjo-0.github.io/posts/communication-005-packet-transmission-delay/) · [영어](https://jjo-0.github.io/en/posts/communication-005-packet-transmission-delay/) · [배포](https://github.com/JJo-0/JJo-0.github.io/actions/runs/47975603622) · [집필 계획](./episode-005-spec.md) · [원본·계산·번역 검증](./episode-005-source-audit.md) |
| 006 · 물리 매체와 패킷 교환 네트워크 | 1-22–1-32 (11장). 물리 매체에서 코어·라우팅·포워딩·파이프라인·큐잉·손실까지 연결한다. | 원고·원본 이미지·수치 검산 완료. 병합·배포 여부는 PR 및 workflow 결과로 확인. [한국어 원고](../../spaceship-ui/site/content/posts/communication-006-physical-media-and-packet-switching.mdx) · [영어 원고](../../spaceship-ui/site/content/english/en-communication-006-physical-media-and-packet-switching.mdx) · [집필 계획](./episode-006-spec.md) · [원본·계산·번역 검증](./episode-006-source-audit.md) |
| 007 · 회선 교환과 인터넷 연결 구조 | 1-33–1-45 (13장). 자원 예약, FDM/TDM, 이항분포, 통계적 다중화, ISP·트랜짓·IXP·CDN. | 한영 원고, 원본 렌더 및 검산 완료. 병합·배포 상태는 PR/CI 확인. [한국어 원고](../../spaceship-ui/site/content/posts/communication-007-circuit-switching-and-internet-structure.mdx) · [영어 원고](../../spaceship-ui/site/content/english/en-communication-007-circuit-switching-and-internet-structure.mdx) · [집필 계획](./episode-007-spec.md) · [원본·계산·번역 검증](./episode-007-source-audit.md) |

**007 원고 다음 원본 위치는 1-46, 네트워크 성능(performance)이다.** 처리·큐잉·전송·전파 지연의 합성, 손실 및 처리율을 다음 논리적 경계까지 다룬다. 006부터 한 편당 원본 8~15장을 편집 목표로 하되 개념의 완결성에 따라 조정한다.

- [연재 설계 및 32개 단원 · 강의형 집필 기준](./series-design.md#강의형-집필-기준-2026-12-07)
- [001–004 강의형 개편 기록](./lecture-first-revision-2026-12-07.md)
- [1화 범위와 완료 기준](./episode-001-spec.md) · [1화 원본 조사](./episode-001-source-audit.md)
- [2화 범위와 완료 기준](./episode-002-spec.md) · [2화 원본 조사 및 검산](./episode-002-source-audit.md)
- [3화 범위와 완료 기준](./episode-003-spec.md) · [3화 원본 조사 및 검산](./episode-003-source-audit.md)
- [9판 저자 원본 PPTX](https://gaia.cs.umass.edu/kurose_ross/ppt-9e/Chapter_1_v9.0.pptx) · [저자 강의 목차](https://gaia.cs.umass.edu/kurose_ross/videos/1/)
