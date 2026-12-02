# 통신 002 · 원본 대조와 계산 기록

2026-12-02 확인. 001의 마지막 원본은 1-8이다. 이번 글은 *Computer Networking: A Top-Down Approach* 9판 Chapter 1 “Introduction”, V9.0(2025년 6월), 1-9–1-13을 순서대로 싣는다. 같은 카메라 영상을 로컬 서버와 외부 서버에 보낼 때 어떤 링크가 경로에 포함되는지 묻는다. 다음 시작점은 1-14다. [저자 배포·사용 안내](https://gaia.cs.umass.edu/kurose_ross/ppt.php) · [9판 원본 PowerPoint](https://gaia.cs.umass.edu/kurose_ross/ppt-9e/Chapter_1_v9.0.pptx)

## 슬라이드와 해설의 대응

| 원본 번호 | 그림과 원문에서 확인한 내용 | 양쪽 언어 본문의 대응 위치 |
|---|---|---|
| 1-9 · Chapter 1: roadmap | 여덟 의제 중 에지의 호스트, 접속망, 물리 매체가 강조된다. 앞의 인터넷·프로토콜과 뒤의 코어, 성능, 보안, 계층·서비스 모델, 역사는 회색이다. | 첫 원본 아래에서 종단을 점, 접속망을 괄호, 매체를 각 링크의 표기로 읽는다. |
| 1-10 · A closer look at Internet structure | 호스트(클라이언트/서버), 서버의 흔한 데이터센터 배치. 붉은 타원이 이동·가정·기업 단말과 기업 서버, 두 데이터센터 랙을 강조한다. | 역할 전환, 서버와 라우터, 네트워크 에지와 계산 배치의 차이. 나타나기 애니메이션이 완료된 장면을 싣는다. |
| 1-11 · A closer look at Internet structure | 유선·무선 통신 링크가 추가되고 기지국·AP·스위치·라우터·데이터센터 연결을 강조한다. | 접속망의 장치와 매체를 구분한 뒤 같은 서브넷과 외부 목적지에 대한 유선/무선 네 경로를 표로 비교한다. |
| 1-12 · A closer look at Internet structure | 라우터 상호 연결, 네트워크들의 네트워크. 위쪽 국가·글로벌 ISP와 가운데 지역 ISP 및 콘텐츠 제공망 쪽 라우터를 서로 다른 타원이 감싼다. | 일곱 망 라벨을 읽고 지역 ISP와 콘텐츠 제공망 사이의 연결에서 가능한 경로와 실제 경로의 차이를 찾는다. |
| 1-13 · Access networks and physical media | 종단과 에지 라우터의 연결 질문, 가정·기관(학교/회사)·이동(Wi-Fi, 4G/5G) 접속 예. | 세 범주의 관점을 설명한 뒤 필자 보충으로 명시한 공유 자원, 유선 용량·버스트·무선 점유 예제, 관찰 실습과 확인 문제를 배치한다. 대역폭·공유/전용 질문은 이 9판 슬라이드의 원문 항목에 없다. |

원본 PPTX SHA-256은 `82b5c78c1845c85f714ca8f7973f7252edae00265f75af5a12075d1b87591419`다. 전체 89장 중 이 범위는 프레젠테이션 순서 9–13번째이며 바닥글은 각각 `Introduction: 1-N`이다. OOXML 본문·구성 및 슬라이드 노트 관계를 확인했다. 이 다섯 장에서 확인한 노트에는 장 번호 이외의 보충 설명이 없다. 슬라이드 1-10의 강조 묶음만 나타나기 단계가 있고, 나머지 네 장은 정적 화면이다. [원본 PowerPoint](https://gaia.cs.umass.edu/kurose_ross/ppt-9e/Chapter_1_v9.0.pptx)

저자 사용 안내에 따라 원본과의 관계 및 저작권을 각 그림에 표기했다. © 1996–2025 J.F. Kurose and K.W. Ross. All Rights Reserved. LibreOffice Impress 26.8.0.0.alpha0에서 해당 다섯 장 전체 프레임을 중간 PDF로 내보냈다. Calibri Light, Calibri, Gill Sans MT는 Carlito로 대체했고 목록 기호에는 OpenSymbol이 사용됐다. Poppler 26.05.0에서 1920×1080 PNG로 래스터화하고 Pillow 13.0.0/libwebp 1.6.0으로 WebP(quality 96, method 6)를 만들었다. 글꼴·줄바꿈과 애니메이션 표시는 PowerPoint와 차이가 있을 수 있다. 본문에는 슬라이드 번호, 전체 크기 이미지와 원본 PPTX 링크가 있다. [저자 사용 안내](https://gaia.cs.umass.edu/kurose_ross/ppt.php)

## 영상과 보조 출처

저자 목차의 §1.2 *The Network Edge*는 *Access networks, physical media*라는 설명과 Jim Kurose 영상(2022-01-15 업로드)으로 연결된다. 영상 설명과 공식 영상 노트에는 8판·Pearson 2020이 명시되어 있다. 공식 노트 17장 중 2–5번째의 주제가 9판 1-10–1-13과 대응하며 6번째가 케이블 접속으로 전환한다. 확인한 범위는 목차, 영상 공개 메타데이터, 노트의 내용이다. 본문에는 재생 시각이나 자막을 인용하지 않는다. [강의 목차](https://gaia.cs.umass.edu/kurose_ross/videos/1/) · [§1.2 영상](https://www.youtube.com/watch?v=k8NmM-hImBU) · [저자 영상 노트](https://gaia.cs.umass.edu/kurose_ross/videos/1/2/1.2_video_slides_posted.pptx)

- RFC 1122의 호스트 정의와 IPv4 로컬/원격 결정으로, 같은 연결 서브넷의 직접 다음 홉과 기본 게이트웨이를 거치는 예를 구분했다. 유선 카메라(192.0.2.10/24), 저장 서버(192.0.2.20/24), Wi-Fi 로봇(192.0.2.30/24)은 같은 서브넷·VLAN에 있고 AP는 브리지다. 두 송신자는 외부 목적지에 도달하기 위해 같은 서브넷에서 접근할 수 있는 기본 게이트웨이 192.0.2.1을 사용한다. 격리·터널·중계·별도 경로는 없다. [§1.1.1](https://www.rfc-editor.org/rfc/rfc1122.html#section-1.1.1) · [§3.3.1.1](https://www.rfc-editor.org/rfc/rfc1122.html#section-3.3.1.1)
- 스위치·라우터·무선 접속점의 일반적 기능은 Cisco의 소개 문서와 대조했다. 실험실 배치와 통합 공유기 안의 경로는 필자 예다. [Cisco · Networking Basics](https://www.cisco.com/site/us/en/learn/topics/small-business/networking-basics.html)
- RFC 6349 §1.2의 병목 대역폭 정의를 고정 속도 직렬 링크 모델에 적용했다. 실제 경로의 측정값이나 TCP 성능을 보장하는 값으로 사용하지 않는다. [RFC 6349 §1.2](https://www.rfc-editor.org/rfc/rfc6349.html#section-1.2)
- Cisco 설계 가이드의 Figure 2는 페이로드 길이와 전송률별 점유 시간의 관계를 설명한다. 글의 PHY 속도와 점유 시간 합은 필자의 가상 수치다. [Cisco · Wireless High Client Density Design Guide](https://www.cisco.com/c/en/us/td/docs/wireless/controller/technotes/8-7/b_wireless_high_client_density_design_guide.html)

## 필자 예제의 검산

십진 단위와 같은 계층에서 비교하는 비트 수를 사용했다. 유선 용량은 고정이며 버스트 모델은 빈 큐와 충분한 버퍼에서 시작한다. 무선은 순차 전송, 고정 PHY 속도, 오버헤드 없는 페이로드 서비스만 계산한다. bit/s와 초를 기준으로 유리수 산술로 재계산했다.

| 확인한 값 | 결과 |
|---|---|
| 세 유선 흐름의 합, 균등 서비스 조건의 몫 | 3 × 80 = 240 Mbit/s 유입, 120 / 3 = 40 Mbit/s 서비스. 한 흐름만 80을 요구하면 40 Mbit/s 여유. |
| 버스트 평균, 최대 큐와 배출 | 3 × 80 × 0.5 / 2 = 60 Mbit/s. 동기화하면 (240 − 120) × 0.5 = 60 Mbit = 7.5 MB. 배출 0.5초, 시작 후 1초에 빈 큐. 0, 0.5, 1초로 분산하면 최대 유입 80 Mbit/s. |
| 유한 버퍼 보충 문제 | 6 MB = 48 Mbit이므로 48 / 120 = 0.4초에 찬다. 남은 0.1초의 초과 유입은 12 Mbit = 1.5 MB. |
| 한 번의 무선 송신 | 1,500 byte = 12,000 bit. 120 및 24 Mbit/s에서 각각 0.10, 0.50 ms. |
| 목표 유효 전송률과 점유 시간 | 각 12 Mbit/s는 0.10 + 0.50 = 0.60 s/s. 각 24 Mbit/s는 0.20 + 1.00 = 1.20 s/s. |
| 관찰 예시 | 12 MB를 4초에 받으면 24 Mbit/s의 응용 유효 전송률. |

**계속 읽을 지점은 1-14**다. 케이블 접속망과 주파수 분할 다중화가 시작되며 이번 글은 그 질문만 남긴다.
