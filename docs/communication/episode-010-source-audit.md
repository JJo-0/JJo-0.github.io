# 통신 010 원본과 계산 검증

Kurose & Ross, *Computer Networking: A Top-Down Approach*, 9판 Chapter 1 V9.0(2025년 6월)의 1-66–1-77을 읽는다. PDF 물리 쪽수와 슬라이드 번호의 뒤 두 자리가 일치한다. 공식 영상 색인에서는 계층화가 §1.5, 보안이 §1.6이다. 9판 PPTX는 보안 슬라이드 다음에 계층화 슬라이드를 둔다. 본문은 9판 순서를 따른다. [공식 PPTX](https://gaia.cs.umass.edu/kurose_ross/ppt-9e/Chapter_1_v9.0.pptx) · [SFU PDF](https://www.sfu.ca/~ljilja/ENSC427/News/Kurose_Ross/Chapter_1_v9.0.pdf#page=66) · [강의 영상 색인](https://gaia.cs.umass.edu/kurose_ross/videos/1/)

| 확인한 PDF 및 PPTX 위치 | 본문의 수업 |
| --- | --- |
| 66–67 | 로드맵과 구성 복잡성. 통신 경로에서 계층을 나누는 질문 |
| 68–69 | 항공 여행의 단계와 서비스. 같은 층의 규칙과 아래 층 서비스의 분리 |
| 70 | 공통 인터페이스의 구현 교체와 성능 조건 |
| 71 | 인터넷 5계층과 호스트·프로세스·링크의 식별자 |
| 72 | 메시지 M에 전송 헤더 Ht 추가. UDP 8 B와 TCP 바이트 스트림 |
| 73 | 네트워크 헤더 Hn과 IP 목적지, IPv4·IPv6 길이 비교 |
| 74 | 링크 헤더 Hl, FCS, 프레임 시간. 원본 “using network-layer services”는 69·71과 반대 방향으로 적힌 표기로 읽고 올바른 의존 관계를 풀이 |
| 75–76 | 중첩 비유와 수신 시 역캡슐화. 인형 그림의 원본 저작자 표기 보존 |
| 77 | 같은 VLAN에서 스위치, 두 링크 사이에서 라우터, 목적지 호스트까지 따라가기 |

공식 PPTX 89장과 SFU PDF 89쪽을 내려받아 66–77의 식별 문구를 양쪽에서 대조했다. 비율과 문구를 유지한 전체 렌더와 SHA-256은 [렌더 기록](./episode-010-render-receipt.json)에 있다. 영상과 노트는 저자 사이트에서 직접 제공하는 보충 경로다. 본문의 64 B 측정 메시지와 계산은 별도로 작성했다.

| 독립 검산 | 값 |
| --- | ---: |
| UDP 데이터그램 | 64 B + 8 B = 72 B |
| IPv4 헤더 20 B를 더한 데이터그램 | 92 B |
| IPv6 고정 헤더 40 B를 더한 패킷 | 112 B |
| Ethernet 14 B 헤더·4 B FCS와 IPv4 데이터그램 | 110 B |
| 프리앰블·시작 구분자·간격을 넣은 반복 슬롯 | 130바이트 시간, 100 Mbit/s에서 10.4 μs |
| MTU 1500 B, 옵션 없는 IPv4·UDP의 최대 응용 payload | 1472 B |
| 16 B 응용 payload, IPv4·UDP·Ethernet | 44 B 데이터그램, 2 B 패딩, 64 B 프레임 |

현장 실측이 필요한 값은 링크·드라이버별 캡처나 패딩, 경로 MTU, 손실률이다. 예제는 VLAN 태그, IP 옵션·확장 헤더, 주소 변환이 없는 경로를 가정한다. 표의 IP는 [RFC 5737](https://www.rfc-editor.org/rfc/rfc5737.html)의 문서 전용 주소 범위를 사용한다.
