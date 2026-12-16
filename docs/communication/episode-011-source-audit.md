# 통신 011 원본 및 계산 검증

## 원본 범위

Kurose & Ross, *Computer Networking: A Top-Down Approach*, 9판 Chapter 1 V9.0 (2025년 6월), 원본 슬라이드 78–89를 양 언어에서 같은 순서로 사용한다. PDF 파일은 89쪽이다. 79쪽은 슬라이드 하단의 장 번호가 인쇄되지 않아 원본 PPTX의 79번째 슬라이드와 PDF의 79쪽에서 위치를 확인했다. 저자 PPTX의 텍스트와 SFU 공개 PDF의 해당 페이지를 대조했다. 87쪽의 티셔츠 사진은 PDF에서 별도 출처 표기가 보이지 않으며, 원본 슬라이드 한 장의 일부로만 표시한다. 출처와 저작권은 각 그림에서 확인할 수 있다.

| PDF 뷰어 위치 | 확인한 내용 | 본문에서 하는 일 |
|---|---|---|
| 78 | 마지막 장 로드맵과 역사 | 공유 링크, 망 사이 연결, 웹의 문제 범위를 시간 순서로 구분한다. |
| 79 | 초기 패킷 교환, ARPANET, NCP, 전자우편 | 공유 링크의 효율과 버스트 큐를 연결하고, 원 연구자들의 역사에서 Davies의 독립 연구를 보충한다. |
| 80 | 독립 네트워크와 Cerf·Kahn의 원칙 | 다른 링크 위의 IP 전달, 망의 자율성, 최선형 전달, 게이트웨이의 흐름 상태를 읽는다. |
| 81 | TCP/IP 전환, SMTP, DNS, FTP, 혼잡 제어 | 네트워크와 전송의 역할, 이름 위임 및 재전송과 혼잡 제어의 목적을 구분한다. |
| 82 | NSFNET, 웹, 브라우저, 상업화 | NSF와 W3C의 연표에서 망의 발전과 그 위의 응용을 이어 읽는다. |
| 83 | 광대역, 무선, SDN, 자체 백본, 클라우드 | CDN에서 거리와 캐시의 영향을 살펴보고 수치가 2023년 추정치임을 확인한다. |
| 84 | 1장 개념 요약 | 로봇 카메라 업로드로 접속, 성능, 보안, 응용의 관측 지점을 연결한다. |
| 85 | 부록 전환 표지 | 참조 모형의 기능과 패킷 레코드의 바이트를 두 가지 질문으로 연결한다. |
| 86 | OSI 표현·세션 계층 | 인코딩·직렬화와 중단 후 교환 재개를 예로 읽는다. |
| 87 | 사진의 정치·금융 항목 | 비유를 상호 접속 정책의 예로 해설한다. |
| 88 | 메시지와 헤더, 양 종단 캡슐화 | Ethernet 타입, IPv4 프로토콜, UDP 길이 순서로 읽는다. |
| 89 | Wireshark 캡처와 분석기의 관측 경계 | Ethernet 패딩이 있는 합성 프레임의 길이를 계산한다. |

- [원본 사용 안내](https://gaia.cs.umass.edu/kurose_ross/ppt.php) · [9판 원본 PPTX](https://gaia.cs.umass.edu/kurose_ross/ppt-9e/Chapter_1_v9.0.pptx) · [SFU PDF 78쪽](https://www.sfu.ca/~ljilja/ENSC427/News/Kurose_Ross/Chapter_1_v9.0.pdf#page=78)
- PPTX SHA-256은 `82b5c78c1845c85f714ca8f7973f7252edae00265f75af5a12075d1b87591419`다. PDF SHA-256은 `aa4b0197dc0e7987812413e4e698fe922c0130b6c06d5fb279798e54dd67cd68`이다. [그림 렌더 영수증](./episode-011-render-receipt.json)
- 저자 강의 목차에서 §1.7의 역사·요약 영상과 노트 링크를 확인했다. 영상 발언의 타임스탬프나 전사는 이 회차의 검증 범위에 포함하지 않았다. 본문은 PPTX/PDF와 역사·표준 자료를 근거로 작성했다. [저자 강의 목차](https://gaia.cs.umass.edu/kurose_ross/videos/1/)
- 역사 도표의 개별 수치에 새 추정치를 덧붙이지 않았다. 예를 들어 83쪽 장치 수는 슬라이드에 표기된 2023년 기준으로 소개한다. [Internet Society 기술사](https://www.internetsociety.org/internet/history-internet/brief-history-internet/) · [NSF](https://www.nsf.gov/impacts/internet) · [W3C 웹 연표](https://www.w3.org/History.html)

## 독립 검산과 한영 일치

태그 없는 Ethernet, 옵션 없는 IPv4, 헤더 8바이트 UDP를 가정했다. IPv4 전체 길이에서 Ethernet 패딩을 분리한다. 표의 캡처 레코드는 패딩이 있고 FCS 4바이트가 없는 한 관측 예다. 프리앰블 및 프레임 간격은 MAC 프레임의 길이 계산 밖에 있다.

| UDP Length (B) | IPv4 Total Length (B) | UDP 페이로드 (B) | Ethernet 패딩 (B) | 합성 레코드 (B) | FCS를 포함한 MAC 프레임 (B) |
|---:|---:|---:|---:|---:|---:|
| 16 | 36 | 8 | 10 | 60 | 64 |
| 20 | 40 | 12 | 6 | 60 | 64 |

Python에서 `ipv4_length = 20 + udp_length`, `padding = max(0, 46 - ipv4_length)`, `record_length = 14 + ipv4_length + padding`으로 두 행을 재계산했다. 교육용 길이 표는 합성 자료로 준비했다. [RFC 768](https://www.rfc-editor.org/rfc/rfc768.html) · [RFC 791](https://www.rfc-editor.org/rfc/rfc791.html) · [RFC 894](https://www.rfc-editor.org/rfc/rfc894.html)

한영 원고는 원본 12장과 같은 표시 수식 1개, 두 개의 본문 표, 세 개의 확인 문제를 해당 절에 둔다. 다음 차례는 공식 2장 응용 계층 자료를 이어 읽는 것이다. [저자 2장 목차](https://gaia.cs.umass.edu/kurose_ross/videos/2/)
