# 통신 1화 원본 자료 조사

확인일 2026-12-02. 1화의 질문은 **인터넷은 무엇으로 구성되고, 애플리케이션에 무엇을 제공하며, 통신 규칙은 어떻게 작동하는가?**로 잡는다. 공식 강의 목차 §1.1 *What is the Internet?*의 범위와 일치한다. [공식 Chapter 1 강의 목차](https://gaia.cs.umass.edu/kurose_ross/videos/1/)

## 사용 판본과 원본

| 자료 | 확인 결과 | 출처 |
| --- | --- | --- |
| 9판 Chapter 1 공식 PPTX | Jim Kurose, Keith Ross, *Computer Networking: A Top-Down Approach*, 9th ed., `Chapter 1: Introduction`, V9.0. 89장. 첫 장에는 `Pearson, 2025`, 같은 장의 발표자 노트에는 `Version 9.0: updated to 9th Edition, June 2025`라고 되어 있다. | [공식 슬라이드 목록](https://gaia.cs.umass.edu/kurose_ross/ppt.php) · [원본 PPTX 다운로드](https://gaia.cs.umass.edu/kurose_ross/ppt-9e/Chapter_1_v9.0.pptx) |
| 교재 서지 | Pearson은 9판 출간일을 2025-06-20, 교재 저작권 연도를 © 2026으로 표기한다. 공식 Chapter 1 영상 목차의 `Pearson, 2026`도 교재 서지에 해당한다. | [Pearson 9판](https://www.pearson.com/en-us/subject-catalog/p/computer-networking/P200000013385) |
| §1.1 공식 온라인 강의 | 공식 목차가 Jim Kurose의 `74sEFYBBRAY` 영상과 강의 노트 PPTX를 연결한다. 노트는 10장이며, 첫 장과 끝 장에 COMPSCI 453, 8th ed., Pearson 2020이 명시되어 있다. 끝 장은 영상 저작권을 `2020, J.F. Kurose`, PPT 저작권을 `1996–2020, J.F. Kurose, K.W. Ross`로 표기한다. 영상 시간표는 검증되지 않았다. | [공식 온라인 강의 안내](https://gaia.cs.umass.edu/kurose_ross/lectures.php) · [§1.1 영상](https://www.youtube.com/watch?v=74sEFYBBRAY) · [강의 원본 노트 PPTX](https://gaia.cs.umass.edu/kurose_ross/videos/1/1/1.1_video_slides_posted.pptx) |
| 같은 자료의 공식 PDF | 두 공식 배포 목록에 PDF가 없으며, PPTX와 같은 파일명의 `.pdf` 주소도 각각 HTTP 404를 반환했다. 아래 번호는 원본 PPTX 슬라이드 순서와 `Introduction: 1-N` 표기에서 직접 확인했다. | [9판 PPTX 배포 목록](https://gaia.cs.umass.edu/kurose_ross/ppt.php) · [공식 강의 목차](https://gaia.cs.umass.edu/kurose_ross/videos/1/) |

이 글의 이미지와 슬라이드 번호는 **9판 V9.0**에 맞춘다. §1.1 영상은 별도의 8판 기반 보조 자료로 연결한다. 영상 노트는 표지와 의제 사이에 추가 장이 있고, 상세 본문과 슬라이드 번호도 9판 PPTX와 일부 다르다.

## 1화 연속 범위 `1-1`–`1-8`

| 원본 슬라이드 | 실제 제목 | 해설의 초점 |
| --- | --- | --- |
| 1-1 | Chapter 1 Introduction | 교재·판본·저자와 출처. |
| 1-2 | Chapter 1: introduction | 장 전체의 의제에서 이번 범위인 인터넷과 프로토콜을 짚는다. |
| 1-3 | The Internet: a “nuts and bolts” view | 종단 시스템(end system), 패킷 교환 장치(packet switch), 통신 링크(communication link), 조직이 운영하는 네트워크를 그림에서 찾아 설명한다. |
| 1-4 | “Fun” Internet-connected devices | 카메라·차량·가전 사례로 호스트가 범용 컴퓨터 외에도 존재하는 이유를 설명한다. 예시 제품은 해당 시점의 사례로 읽는다. |
| 1-5 | The Internet: a “nuts and bolts” view | 지역·국가/글로벌 ISP와 콘텐츠 제공자 네트워크를 따라 상호연결을 읽는다. RFC와 IETF, 그림에 배치된 여러 계층 기술과 서비스의 역할을 구분한다. |
| 1-6 | The Internet: a “services” view | 분산 애플리케이션의 프로그래밍 인터페이스와 전송 서비스 선택지를 설명한다. 동일한 인프라를 앱 개발자가 보는 관점이다. |
| 1-7 | What’s a protocol? | 메시지 형식, 교환 순서, 송수신 및 다른 이벤트에 따른 동작을 하나의 상태 흐름으로 묶는다. |
| 1-8 | What’s a protocol? | 사람의 시간 묻기와 웹 요청 예시의 각 화살표를 위에서 아래로 읽는다. TCP 연결 설정과 HTTP 요청·응답의 역할을 각각 설명한다. |

1-2부터 1-8까지는 원본 OOXML에 애니메이션 타이밍이 있다. 특히 1-3, 1-5에서 우측 네트워크 그림과 연동된 설명, 1-8에서 양쪽 화살표와 `GET` 및 `<file>` 표기가 모두 보이는 완료 상태를 정적 이미지에서 확인한다. 그림과 슬라이드 프레임은 전체를 유지하고 번호와 출처는 이미지 밖에서도 표시한다. [9판 원본 PPTX](https://gaia.cs.umass.edu/kurose_ross/ppt-9e/Chapter_1_v9.0.pptx)

## 게시용 출처 문구

> 저자 원본 슬라이드의 정적 렌더링(일부 글꼴 대체) — Jim Kurose and Keith Ross, *Computer Networking: A Top-Down Approach*, 9th ed., Chapter 1, “Introduction,” V9.0 (June 2025), slides 1-1–1-8. © 1996–2025 J.F. Kurose and K.W. Ross. All Rights Reserved. [저자 공식 배포 페이지](https://gaia.cs.umass.edu/kurose_ross/ppt.php) · [원본 PPTX](https://gaia.cs.umass.edu/kurose_ross/ppt-9e/Chapter_1_v9.0.pptx)

저자 페이지는 웹 게재 시 슬라이드가 원본과 동일한지 또는 각색한 것인지 밝히고 저작권을 표기하도록 요청한다. 이번 게시본은 원본 PPTX의 전체 슬라이드를 LibreOffice Impress로 정적 렌더링했고, 환경에 없는 글꼴은 Carlito로 대체했다. 애니메이션이 표시되는 시점과 글꼴·줄바꿈은 PowerPoint의 원본 표시와 다를 수 있다. 결과 이미지는 1920×1080 WebP다. [저자 공식 사용 안내](https://gaia.cs.umass.edu/kurose_ross/ppt.php)

## 한국어 해설에서 구분할 지점

- **구성 관점과 서비스 관점.** 영상 앱을 예로 들면, 구성 관점은 이용자 단말, 링크, 패킷을 전달하는 장치 및 콘텐츠 제공 네트워크를 따라간다. 서비스 관점은 멀리 있는 프로세스끼리 통신하도록 앱이 호출하는 인터페이스와 그 전송 서비스의 특성을 살펴본다. 앱이 제공하는 영상 재생 기능과 앱이 사용하는 네트워크 전송 서비스를 구분한다. [9판 원본 PPTX](https://gaia.cs.umass.edu/kurose_ross/ppt-9e/Chapter_1_v9.0.pptx)
- **전송률과 실제 처리량.** 1-3의 bandwidth는 이 문맥에서 링크 전송률이며 단위는 bit/s다. 실제 종단 간 처리량(throughput)과 패킷 지연(delay)은 경로 전반을 따로 살펴야 한다. 자료의 그림을 특정 요청의 실측 경로처럼 해석하지 않는다. [공식 Chapter 1 강의 목차](https://gaia.cs.umass.edu/kurose_ross/videos/1/)
- **장비 역할과 프로토콜 분류.** 라우터(router)는 IP 패킷을 네트워크 사이에서 전달하고, 전형적인 이더넷 스위치(Ethernet switch)는 링크 계층 프레임을 전달한다. 이때 packet은 1-3의 개괄 표현으로 읽는다. HTTP, TCP, IP, Ethernet은 각기 다른 계층의 예다. Zoom과 스트리밍은 애플리케이션 또는 사용 사례로 분류한다. [RFC 1122](https://www.rfc-editor.org/rfc/rfc1122.html) · [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html)
- **RFC와 표준 여부.** RFC(Request for Comments)는 문서 시리즈이며 표준 트랙 외에 Informational, Experimental 등 여러 문서 분류가 있다. IETF(Internet Engineering Task Force)는 인터넷 기술 표준을 개발하는 조직이며 RFC에는 여러 발행 스트림이 있다. [IETF RFC 안내](https://www.ietf.org/process/rfcs/) · [RFC 1796](https://www.rfc-editor.org/rfc/rfc1796.html)
- **간결화한 시퀀스와 실제 교환.** 1-8의 TCP 요청/응답 화살표는 연결 수립 개념을 보여 준다. 표준 교환은 `SYN → SYN-ACK → ACK` 세 단계이고, `GET`과 자원 표현 응답은 그 뒤에 그려진 HTTP 예시다. 자료의 `GET http://…`는 설명용 표기다. HTTP/3은 QUIC 위에 HTTP 의미론을 매핑하며 해당 그림은 TCP를 쓰는 예시로 소개한다. [RFC 9293 §3.5](https://www.rfc-editor.org/rfc/rfc9293.html#section-3.5) · [RFC 9112 §3.2](https://www.rfc-editor.org/rfc/rfc9112.html#section-3.2) · [RFC 9114](https://www.rfc-editor.org/rfc/rfc9114.html)

## 다음 연속 범위

원본 1-9–1-24가 공식 §1.2 *The Network Edge*에 대응한다. 1-9는 장의 순서를 다시 보여 준다. 1-10–1-12는 인터넷 구조를 종단 시스템, 접속 네트워크와 물리 매체, 코어 순서로 보여 준다. 1-13–1-20은 접속 네트워크, 1-21은 호스트의 패킷 송신, 1-22–1-24는 물리 매체를 다룬다. 여러 편으로 깊게 해설할 경우 첫 후속편을 1-9–1-13에 맞추면 접속망 구현 사례까지 들어가기 전에 자연스럽게 끊긴다. 1-25는 코어로 넘어가는 다음 의제, 1-26은 `The network core`다. [원본 PPTX](https://gaia.cs.umass.edu/kurose_ross/ppt-9e/Chapter_1_v9.0.pptx) · [공식 Chapter 1 강의 목차](https://gaia.cs.umass.edu/kurose_ross/videos/1/)

## 2026-12-22 · 001과 010–012 대조 범위

공식 §1.1 영상 74sEFYBBRAY의 원본 노트에서 notesSlide5.xml의 연결 대상은 slide9.xml이다. 발표자 메모가 강조한 시간축, 메시지 형식과 순서, 수신 동작을 9판 1-8의 해설로 연결했다. §1.5 및 §1.7, §2.1 영상 자료의 발표자 노트는 번호에 그쳤다. 010–012는 9판 이미지별 대조와 패킷 실습을 사용했다. 이 네 강의의 YouTube 자막 전체나 음성 전사 대조는 미완료다.

011의 camera.pcap은 문서용 IPv4 주소와 로컬 관리 MAC으로 만든 합성 두 프레임이다. 두 UDP payload는 FRONT:01과 REAR:002이다. 60바이트 프레임에서 바이트 42–49에 해당하며, 마지막 10바이트는 패딩이다.
