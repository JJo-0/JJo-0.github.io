# 통신 시스템 연재 설계 — 기초에서 영상·로봇·AI 인프라까지

기준일: 2026-11-30, Asia/Seoul\
대상: Jiho의 기술 블로그\
상태: 원본 목차를 조사해 재구성한 편집 설계. 게시글·사이트 배포 완료를 뜻하지 않는다.

## 1. 연재의 목표와 구성 결정

원본 PPT·PDF의 그림을 먼저 보여 주고 한국어 해설, 수식 풀이, 작은 실험, 적용 조건을 뒤에 붙인다. 독자는 원본의 어느 부분을 읽는지 항상 알 수 있어야 한다. 공통 개념은 담당 단원에서 완결하고, 다른 분야에서는 그 개념을 재사용할 때 달라지는 조건을 설명한다.

현재 설계는 32개 단원과 284개 학습 단위로 구성한다. 자료의 수와 게시글 수는 다르다. 아래 M01–M32는 주제별 단원이며, 각 항목은 하나의 학습 단위다. 실제 글은 원본의 논리적 경계에 맞춰 학습 단위를 합치거나 나눈다. 총 글 수를 먼저 고정해 설명을 자르지 않는다.

### 강의형 집필 기준 (2026-12-07)

독자 요청: 그림의 색·배치·강조·문구를 반복 설명하는 슬라이드 해설이 아니라 **교사가 개념을 가르치는 강의 본문**으로 집필한다.

1. 강의 도입은 앞 회차에서 무엇을 배웠고 이번에 무엇을 배우는지 짧게 연결한다. 강의 제목은 기술·개념 이름 또는 실제 학습 질문을 사용한다. 출처 안내는 공식 배포·원본 PPTX/PDF·영상·영상 노트의 간결한 링크 줄로 정리한다. 판본, 저작권, 렌더 방식, 원본/보충 구별, 체크섬은 그림 캡션과 source-audit에 보존하고 본문 도입에 작업 과정을 반복하지 않는다.
2. 원본 슬라이드 다음에 개념의 정의 → 필요성 → 동작 원리 → 다른 개념과의 구분 → 계산 또는 예제를 배치한다. 원본의 색상·화살표·위치 설명은 그 자체가 원리를 이해하는 데 필요한 경우에만 사용한다. 충분히 설명하되 이미 배운 개념은 회차 내부 링크로 연결한다.
3. 새 핵심 용어의 첫 실제 설명에서 한·영 명칭과 클릭 가능한 용어 링크를 붙인다. 독자가 기술을 이해할 수 있도록 Wikipedia의 용어 항목이나 신뢰할 수 있는 공식 문서·강의·RFC를 제공한다. Wikipedia만을 규격·수학적 증명의 유일한 근거로 쓰지 않는다. 동일 개념의 반복 출현에 링크를 남발하지 않는다. 서로 다른 분야에서 같은 단어를 쓰면 단위와 측정 계층을 반드시 비교한다.
4. 예: 003편은 Bandwidth (computing)와 Bandwidth (signal processing)를 별도로 링크하고 bit/s와 Hz를 구분한다. 심볼률(baud), 변조 상태 수, 스펙트럼 효율(bit/s/Hz), 처리량·goodput, AWGN 용량의 차이를 먼저 가르친다. 정보이론/신호처리의 엄밀한 유도는 해당 정본 단원에서 완결하고 이곳에는 접속망을 이해할 만큼의 정의와 예제를 제공한다.
5. 수식에 등장하는 기호·단위·가정·수치 대입·결과의 의미를 설명한다. 모델링된 예제나 강의의 예시 속도를 실측값·보장 속도로 해석하지 않는다. 한영판에는 같은 설명·링크·수식·확인 문제를 포함한다. 기존 원본 순서와 이미지, 캡션, 다음 위치 및 CI를 유지한다.

### 회차 분량 기준 (2026-12-08)

독자는 005편의 원본 한 장 분량이 지나치게 작다고 지적했다. 006편부터 한 회차에 원본 PPT/PDF 8~15장을 목표로 한다. 이 수치는 강제 최소·최대가 아니라 편집 목표다. 하나의 개념이 끝나는 위치에서 회차를 종료하고, 도입 로드맵과 원본 예제·그림을 포함해 누락 없이 연속 진행한다. 기존 001–005의 원본 위치는 변경하지 않는다. 006은 1-22–1-32의 연속 11장, 다음 위치는 1-33 회선 교환이다. 수식·예제·보충 설명은 분량을 채우기 위한 반복이 아니라 이해에 필요한 수준으로 확장한다.

### 검토한 구성 방식

| 방식 | 장점 | 비용 | 이번 설계의 선택 |
|---|---|---|---|
| 대학 강의별 완주 | 원본 순서를 보존하기 쉽다 | TCP·라우팅·엔트로피가 반복된다 | 원본별 읽기 인덱스로 보존 |
| 개념별 통합 | 공통 정의와 선행 관계가 분명하다 | 원본의 위치를 별도로 추적해야 한다 | 본문 목차의 기본 방식 |
| 프로젝트부터 시작 | 사용 목적을 바로 이해한다 | 필요한 기초를 중간에 반복 설명하기 쉽다 | 각 분야 마지막 실험과 M32에서 활용 |

위 선택은 사용자가 지정한 중복 최소화·기초부터의 진행·원본 그림 중심 형식을 충족하기 위한 편집 제안이다.

### 정보이론 연재와의 정합 (2026-12-04)

[정보이론 통합 마스터](../information-theory/MASTER.md)를 공통 수학의 정본으로 연결한다. 이 문서의 M03–M04 학습 목표는 유지하되, 자기정보·엔트로피·MI·KL·AEP·부호화 정리·율–왜곡의 완전한 정의·증명·조건·반례는 정보이론 I01–I13에서 맡는다. 통신 연재에서는 그 결과를 실제 링크·부호율·지연·코덱·오류율에 적용하는 새로운 문제와 측정을 다룬다. 필요한 정의는 짧게 복원하고 이미 공개된 정본을 연결한다. 정보이론 회차가 미공개인 경우에는 최소 도입과 예정 상태를 표시하며, 존재하지 않는 글 URL을 만들지 않는다. 기존 공개 통신 001/002의 범위는 그대로 유지한다.

### 서로 다른 세 종류의 계층

- 학습 계층: 정의와 계산 → 구현 → 측정 → 연구·설계.
- 프로토콜 계층: 물리·링크·네트워크·전송·응용. OSI 표와 실제 구현이 항상 일대일 대응하지 않는다.
- 시스템 역할: 미디어 압축, 전송, 메시지 전달, 상태 관리, 시간 보장, 계산 통신.

H.265, WebRTC, MQTT, DDS, TSN, NCCL을 하나의 프로토콜 계층에 나란히 넣지 않는다. 기술의 역할을 먼저 배운 뒤 한 시스템에서 조합한다.

## 2. 단계와 읽는 순서

| 단계 | 단원 | 목적 |
|---|---|---|
| 공통 출발점 | M01–M02 | 통신 구조, 단위, 지연·처리율·실험 해석 |
| 정보의 한계 | M03–M04 | 압축과 신뢰 통신의 한계 |
| 신호와 무선 | M05–M09 | 파형·수신기·채널·무선망·SDR |
| 인터넷 공통 기반 | M10–M15 | 링크·IP·TCP·QUIC·응용·보안 |
| 영상과 실시간 미디어 | M16–M19 | 압축 구조·코덱·스트리밍·WebRTC |
| 메시지와 분산 서비스 | M20–M21 | MQTT·메시징·복제·장애·일관성 |
| 로봇과 산업 통신 | M22–M24 | 시간·신선도·ROS 2·산업 네트워크 |
| 고성능 통신과 AI | M25–M29 | 호스트 경로·데이터센터·RDMA·학습·서빙 |
| 연구 확장과 종합 | M30–M32 | 정보복잡도·최신 연구·통합 비교 |

단원 번호는 분야를 분류하는 번호다. 실제 공개 순서는 아래 선행 관계를 따르며, 앞번호 전체를 끝내야 뒷번호를 읽는 구조는 아니다.

| 읽기 경로 | 실제 순서 |
|---|---|
| 공통 인터넷 기반 | M01 → M02 → M10 → M11 → M12 → M15.01–.04 보안 기초 → M13 → M14 → M15.05–.09 보안 응용 |
| 신호·정보·무선 | M02 → M03 기초 → M05 → M06의 무부호 모뎀 → M04 → M07 → M09. M08의 MAC·망 구조 전에는 M10–M11 필요 부분을 먼저 읽는다 |
| 영상·WebRTC | 공통 기반 → M03.06–.08 → M05의 변환 기초 → M16 → M17 → M22.04·.06의 시각 기초 → M18 → M19 |
| 메시징·분산 | 공통 기반 → M20 → M21 |
| 로봇·산업 | 공통 기반 → M20 → M22 → M25.01·.05의 메모리/버퍼 기초 → M23 → M24 → M25 나머지 |
| AI 통신 | 공통 기반 → M21 → M22.01–.04의 시간·실행 기초 → M25 → M26 → M27 → M28 → M29 |
| 연구·종합 | 필요한 기본 경로 → M30 또는 M31 → M32의 선택 프로젝트 |

선행 관계는 단원 전체 대신 필요한 항목을 지정한다. M04.04의 SNR은 M05.08, M04.07의 연판정은 M06.06을 먼저 읽는다. M22.04·.06의 시각 기초는 M02만으로 시작하며, 논리 시계·인과성 심화에서 M21.02를 연결한다. M15.01–.04에는 M13 전체가 선행하지 않으므로 QUIC/TLS 순환을 만들지 않는다.

## 3. 분야별 세부 목차

원본 ID는 뒤의 자료 등록표와 연결된다. ‘추가 확보’는 이번에 해당 주제를 담당할 전용 강의/PDF까지 확보했다는 뜻이 아니다. 이미 확인한 범위와 추가 조사할 범위를 구별한다.

### M01. 통신의 공통 언어

선행: 없음. 주자료: K9 1장, CAM 1·2, U461 소개·구성요소.\
완료 기준: 한 프레임·메시지·요청이 지나가는 장치와 계층을 그린다.

- M01.01 통신의 문제: 보낼 대상, 전달 경로, 받았다고 판단할 조건
- M01.02 비트·바이트·심볼·샘플·프레임·패킷·메시지의 구분
- M01.03 엔드포인트, 프로세스, 소켓, 포트와 주소
- M01.04 단방향·반이중·전이중과 유니캐스트·멀티캐스트·브로드캐스트·애니캐스트
- M01.05 회선 교환·패킷 교환, 통계적 다중화, 버스트 트래픽
- M01.06 계층화·캡슐화·추상화·종단 간 설계, 미들박스와 계층 경계
- M01.07 카메라·로봇·브라우저·서버·GPU를 연결한 전체 통신 지도

### M02. 계산과 성능 측정의 기초

선행: M01. 주자료: K9 1.4, CAM 1, PUR 실측 과제, UF-C 기초.\
완료 기준: 단위와 측정 지점을 명시한 지연 예산표·측정 계획을 만든다.

- M02.01 bps·B/s·Hz·baud·FPS·메시지율과 오버헤드 계산
- M02.02 전송 지연·전파 지연·처리 지연·큐잉 지연
- M02.03 편도 지연·RTT·재생 지연·센서부터 제어기까지의 지연
- M02.04 확률분포·기댓값·분산·상관·조건부 확률을 통신 사례로 읽기
- M02.05 평균·중앙값·p95·p99·관측 최댓값·deadline miss의 차이
- M02.06 Little의 법칙과 대기행렬: 안정 조건, 부하와 큐 길이
- M02.07 대역폭–지연 곱, in-flight 데이터, 병목·활용률·goodput
- M02.08 Wireshark·tcpdump·iperf3·netem을 이용한 재현 가능한 실험 설계

### M03. 정보량과 정보원 압축

선행: M02의 확률. 주자료: UF-I 1–23·32–39, NYU 1–4; 영상 적용은 M16.\
완료 기준: 작은 확률표에서 엔트로피·평균 부호 길이를 계산한다.

- M03.01 자기정보량과 로그의 의미
- M03.02 엔트로피·결합 엔트로피·조건부 엔트로피
- M03.03 상호정보량·조건부 상호정보량·연쇄법칙
- M03.04 KL divergence·Jensen·log-sum·데이터 처리 부등식
- M03.05 전형집합(AEP), 압축 한계와 허용 오류
- M03.06 접두 부호·Kraft 부등식·Shannon/Huffman 부호
- M03.07 산술 부호의 기본 아이디어, 범용 압축·Lempel–Ziv
- M03.08 기억 있는 정보원·엔트로피율·연속 정보량과 율–왜곡 이론

### M04. 채널 용량과 오류 제어

선행: M03, 일부 항목은 M05–M06을 병행. 주자료: UF-I 24–35·40, NYU 5–7, PSDR 13. UF-I 36–39의 율–왜곡은 M03이 담당.\
완료 기준: 전송률·오류율·부호율을 서로 다른 축으로 비교한다.

- M04.01 BSC·BEC·이산 무기억 채널의 입력–출력 모형
- M04.02 채널 용량과 상호정보량 최적화
- M04.03 채널 부호화 정리, 도달 가능성과 역정리
- M04.04 AWGN 용량과 대역폭·전력의 절충
- M04.05 Hamming 거리·선형 블록 부호·검출과 정정
- M04.06 길쌈·Viterbi·Reed–Solomon·LDPC·Polar의 역할 비교
- M04.07 hard/soft decoding·interleaving·FEC/ARQ/HARQ
- M04.08 피드백 용량·정보원–채널 분리·분산 정보원 부호화

### M05. 신호와 디지털 신호 처리

선행: M02. 주자료: UF-C 4–12·25–32, PSDR 2·3·10·11.\
완료 기준: 샘플링·FFT·필터에 따른 파형 변화를 직접 그린다.

- M05.01 복소수·위상·복소 지수와 선형대수 보충
- M05.02 신호의 에너지·전력·내적과 LTI 시스템
- M05.03 푸리에 급수·푸리에 변환·시간–주파수 대응
- M05.04 합성곱·주파수 응답·스펙트럼 해석
- M05.05 샘플링 정리·aliasing·복원·PCM·NRZ/Manchester 선로 부호와 클록 복원
- M05.06 IQ 표본·기저대역·통과대역·직교 복조
- M05.07 FFT·창 함수·스펙트로그램·주파수 해상도
- M05.08 확률과정·AWGN·PSD·SNR·SINR·dB
- M05.09 FIR/IIR·필터 상태·블록 처리·overlap-add/save

### M06. 변조와 수신기

선행: M05, 검출 부분은 M02 확률. 주자료: UF-C 13–24·33–39, PSDR 4·16–18.\
완료 기준: 송신 파형에서 동기·검출을 거쳐 비트를 복원한다.

- M06.01 AM·SSB·VSB·FM·PM과 아날로그 통신의 위치
- M06.02 ASK·FSK·PSK·QAM과 성상도
- M06.03 심볼률·비트율·스펙트럼 효율·BER
- M06.04 펄스 성형·ISI·matched filter·RC/RRC
- M06.05 심볼 타이밍·반송파 주파수·위상 동기와 PLL
- M06.06 MAP/ML 검출·신호 공간·기저함수·오류 확률
- M06.07 OFDM·순환 전치·부반송파·채널 추정·등화
- M06.08 무부호 비트열에서 수신 비트까지 모뎀 실험, M04 이후 채널 부호를 붙이는 확장

### M07. RF 채널과 다중 안테나

선행: M05–M06. 주자료: PSDR 12·15·19–22, B07·B02.\
완료 기준: 링크 버짓과 수신 신호 행렬로 성능 변화를 설명한다.

- M07.01 안테나·RF 송수신단·케이블·광 전송 매체
- M07.02 송신전력·안테나 이득·경로손실·잡음의 링크 버짓
- M07.03 반사·회절·차폐·다중경로·페이딩
- M07.04 coherence time/bandwidth·Doppler·주파수 선택성
- M07.05 다이버시티·결합·적응 변조와 링크 적응
- M07.06 MIMO·공간 다중화·채널 행렬·빔포밍
- M07.07 MVDR·LCMV·MUSIC·2D 배열과 방향 추정
- M07.08 스펙트럼 감지·주기정상성·인지무선의 문제 설정

### M08. Wi-Fi·셀룰러·위성 통신

선행: M07, M10–M11 일부. 주자료: K9 7장, B08–B10, SYSU 5강.\
완료 기준: 접속 방식·이동성·주파수·지연 조건을 비교한다.

- M08.01 무선 링크와 무선 네트워크, 접속망과 코어망
- M08.02 Wi-Fi 연결·공유 매체·스케줄링·전력 절약
- M08.03 Wi-Fi 6/6E/7의 기능을 검증할 비교 틀
- M08.04 Bluetooth·IoT 무선·저전력 링크
- M08.05 5G NR 프레임·numerology·OFDMA·MIMO
- M08.06 5G 코어·등록·세션·사용자 평면
- M08.07 핸드오버·이동성·간섭·MAC 스케줄러
- M08.08 5G-Advanced·O-RAN·6G 연구와 표준화 상태
- M08.09 LEO 위성·Starlink 측정·direct-to-cell·지상망 비교

### M09. SDR·RF 실습과 위치 추정

선행: M05–M07. 주자료: PSDR 5–9·14·18·21·23–27.\
완료 기준: IQ 데이터와 계측 설정을 보존한 재현 실험을 만든다.

- M09.01 PlutoSDR·USRP·bladeRF·RTL-SDR·HackRF의 실습 역할
- M09.02 샘플 취득·드라이버·호스트 처리율·버퍼 손실
- M09.03 IQ 파일·SigMF·데이터형·정규화·포화
- M09.04 FM/RDS 수신기와 실제 방송 신호 처리
- M09.05 PyQt 실시간 표시와 DSP worker 분리
- M09.06 상관 검출·CFAR·GPS/DSSS·패킷 프리앰블
- M09.07 TDOA·GCC-PHAT·기하·추정 오차·수신기 동기
- M09.08 GNU Radio·FutureSDR 등 처리 구조와 아날로그 FPV 실험

### M10. 링크 계층과 Ethernet

선행: M01–M02. 주자료: K9 6장, CAM 3b, U461 Link.\
완료 기준: 비트열이 프레임이 되고 LAN에서 전달되는 과정을 추적한다.

- M10.01 프레이밍·길이·구분자·bit/byte stuffing
- M10.02 parity·checksum·CRC의 링크 적용
- M10.03 TDM/FDM·ALOHA·CSMA·공유 매체 접근
- M10.04 Ethernet 프레임·MAC 주소·링크 속도·duplex
- M10.05 ARP와 인접 장치 주소 해석
- M10.06 스위치 학습·포워딩·루프·스패닝 트리
- M10.07 VLAN·트렁크·링크 가상화의 출발점
- M10.08 숨은 단말·노출 단말·RTS/CTS와 유선/무선 MAC 비교

### M11. IP·라우팅과 망 관리

선행: M10. 주자료: K9 4–5장, CAM 4, U461 Network/Routing, C144 CP5–7.\
완료 기준: 주소 계획과 포워딩 테이블로 소규모 망을 구성한다.

- M11.01 IP 데이터그램·주소·프리픽스·서브넷
- M11.02 IPv4·IPv6·MTU·단편화·경로 MTU
- M11.03 DHCP·SLAAC·Neighbor Discovery와 설정 절차
- M11.04 라우터 구조·최장 접두 일치·입출력 버퍼
- M11.05 링크 상태·Dijkstra·거리 벡터·수렴
- M11.06 OSPF와 자율시스템 내부 라우팅
- M11.07 BGP·경로 속성·정책·피어링·애니캐스트
- M11.08 NAT·CGNAT·터널·VPN 경로와 미들박스
- M11.09 ICMP·ping·traceroute·장애 위치 찾기
- M11.10 SNMP·MIB·NETCONF·YANG와 라우터 구현 실험

### M12. 신뢰 전송과 TCP 구현

선행: M11. 주자료: K9 3.1–3.5, C144 reliability/TCP·CP0–4, U461 Transport.\
완료 기준: 손실·중복·역순·종료·재접속에서 송수신 상태를 설명한다.

- M12.01 포트 다중화·UDP 데이터그램과 TCP 바이트 스트림
- M12.02 ACK·sequence number·재전송·중복 제거
- M12.03 stop-and-wait·Go-Back-N·Selective Repeat
- M12.04 TCP 세그먼트·연결 수립·종료·상태 전이
- M12.05 재조립·순서·수신 윈도·흐름 제어
- M12.06 RTT 추정·RTO·재전송 모호성과 타이머
- M12.07 TCP 송신기·수신기의 자료구조와 경계 조건
- M12.08 부분 읽기/쓰기·프레이밍·timeout·backpressure
- M12.09 자체 실험용 전송 모형과 패킷 추적 검증

CS144 체크포인트는 읽기 경로로 활용하되, 과제 정답 배포 대신 독립적인 예제와 실험 모형을 만든다.

### M13. 혼잡 제어와 QUIC

선행: M12. 주자료: K9 3.6–3.8, C144 혼잡 제어, PUR, C244, RFC9000.\
완료 기준: 수신기 제한과 네트워크 혼잡을 구분하고 실험 결과를 해석한다.

- M13.01 혼잡 붕괴·버퍼블로트·흐름 제어와 혼잡 제어의 차이
- M13.02 slow start·AIMD·Reno·fast recovery
- M13.03 CUBIC·BBR의 신호와 모델
- M13.04 ECN·AQM·공정 큐잉과 스케줄링
- M13.05 공정성·경쟁 흐름·재현 가능한 TCP_INFO 실측
- M13.06 QUIC의 연결·스트림·패킷·흐름 제어
- M13.07 QUIC handshake·TLS 통합·0-RTT·경로 이동
- M13.08 손실 복구·HOL blocking·스트림/데이터그램 요구 비교
- M13.09 인터넷 혼잡 제어와 데이터센터·미디어 제어의 문제 차이

### M14. 웹·RPC·직렬화

선행: M12–M13. 주자료: K9 2장, IOT 3–4·7–9; 전용 문서 보충.\
완료 기준: 요청·응답, 지속 연결, 스트림, RPC를 요구에 맞게 선택한다.

- M14.01 DNS·재귀/반복 조회·캐시·이름과 위치
- M14.02 HTTP 메시지·메서드·상태·캐시·쿠키
- M14.03 HTTP/1.1·2·3의 연결과 다중화
- M14.04 이메일의 SMTP·MIME·접근 프로토콜
- M14.05 polling·long polling·SSE·WebSocket
- M14.06 WebTransport와 스트림·데이터그램 인터페이스
- M14.07 REST·RPC·gRPC와 서비스 계약
- M14.08 JSON·Protobuf·FlatBuffers·MessagePack·CDR
- M14.09 schema evolution·호환성·길이·endianness·정렬
- M14.10 timeout·취소·재시도·멱등성·오류 전달

WebTransport·gRPC·직렬화의 상세 원본은 집필 전 공식 규격·문서를 추가 확보한다.

### M15. 통신 보안

선행: M15.01–.04는 M11–M12, M15.05–.09는 M14의 필요한 응용 개념. 주자료: K9 8장; WebRTC 보안은 M19에서 적용.\
완료 기준: 보호 대상·공격면·신뢰 경계·키 수명주기를 구분한다.

- M15.01 기밀성·무결성·가용성·인증·인가
- M15.02 대칭키·공개키·키 교환·난수
- M15.03 해시·MAC·서명·인증서·PKI
- M15.04 TLS 1.3의 인증과 세션, mTLS
- M15.05 DTLS·SRTP와 메시지/미디어 보안
- M15.06 IPsec·VPN·터널·키 관리
- M15.07 Wi-Fi·5G 인증과 무선 구간의 보안
- M15.08 메일 보안·방화벽·IDS·DDoS와 운영 관찰
- M15.09 IoT·로봇·AI 서비스의 접근 제어와 비밀정보 관리

### M16. 미디어 표현과 압축 원리

선행: M03·M05의 필요한 부분. 주자료: IVC 1–10, UF-I 율–왜곡.\
완료 기준: 비트레이트·왜곡·계산량·인코딩 지연을 다른 축으로 본다.

- M16.01 RGB·YCbCr·4:4:4/4:2:0·bit depth·해상도·FPS
- M16.02 raw 대역폭·컨테이너·코덱·비트스트림의 구분
- M16.03 KLT·DCT·변환·양자화·JPEG
- M16.04 intra 예측·잔차·블록 분할
- M16.05 inter 예측·움직임 추정·보상·보간
- M16.06 entropy coding·CABAC와 M03 기본원리의 적용
- M16.07 율–왜곡 최적화·Lagrange 승수·모드 결정
- M16.08 PSNR·SSIM·지각 품질과 머신비전 과업 성능의 차이

### M17. 영상·음성 코덱과 인코더 설정

선행: M16. 주자료: IVC 7–11, ITU H.265; AV1·음성 공식 자료 추가.\
완료 기준: 같은 입력과 지연 조건에서 코덱·설정별 결과를 비교한다.

- M17.01 H.264/AVC 구조와 profile·level·호환성
- M17.02 H.265/HEVC의 CTU·분할·예측·변환·필터
- M17.03 VP8/VP9·AV1·H.266/VVC의 도구와 지원 조건
- M17.04 GOP·IDR·참조 프레임·B-frame·reordering delay
- M17.05 CBR/VBR·CRF/QP·VBV·lookahead·low-delay 설정
- M17.06 소프트웨어/하드웨어 인코더·복사 경로·프로파일 검증
- M17.07 Opus·AAC·PCM·G.711과 오디오 프레임 크기
- M17.08 RGB·depth·마스크·포인트클라우드의 보존 조건과 압축 전략

H.265 문법의 존재, 디코더 지원, 브라우저 협상 성공, 하드웨어 가속 가능 여부를 각각 기록한다.

### M18. 미디어 전송과 스트리밍

선행: M12–M14·M17. 주자료: K9 2.5, WRTC 미디어, GStreamer, RFC7798.\
완료 기준: 코덱 비트스트림이 네트워크와 플레이어를 지나는 단계를 추적한다.

- M18.01 NAL unit·MTU·RTP packetization·HEVC 분할·집합 패킷
- M18.02 RTP sequence·timestamp·SSRC와 RTCP
- M18.03 PTS·DTS·clock·A/V sync·지터 버퍼
- M18.04 RTSP·RTP와 카메라 스트림 세션
- M18.05 RTMP·SRT·RIST와 방송·기여망의 요구
- M18.06 HLS·LL-HLS·MPEG-DASH·segment·CDN
- M18.07 ABR·대역폭 추정·버퍼 기반 선택·QoE
- M18.08 FFmpeg·GStreamer pipeline·queue·caps·clock
- M18.09 인코딩·네트워크·재생의 glass-to-glass 지연 분해

RTSP/SRT/RIST/LL-HLS 상세는 별도 공식 규격·구현 문서를 추가한다.

### M19. WebRTC 전체 경로

선행: M11 NAT·M13·M15·M18. 주자료: WRTC 1–9, RFC8835·7742·7798.\
완료 기준: 영상·데이터의 연결 실패와 품질 문제를 구간별로 격리한다.

- M19.01 PeerConnection·track·transceiver·상태·이벤트
- M19.02 signaling·SDP·offer/answer·코덱 협상
- M19.03 NAT 유형·ICE 후보·STUN·TURN·연결 검사
- M19.04 DTLS handshake·SRTP 키와 전송 경로
- M19.05 RTP/RTCP의 피드백·NACK·PLI/FIR·FEC
- M19.06 손실·혼잡·적응 비트레이트·지터 버퍼
- M19.07 DataChannel·SCTP·DCEP·순서·부분 신뢰성
- M19.08 P2P·mesh·SFU·MCU와 다자 확장
- M19.09 simulcast·SVC·코덱 capability·브라우저별 검증
- M19.10 getStats·패킷 분석·종단 지연·장애 재현

### M20. 메시징 모델과 MQTT

선행: M12·M14. 주자료: IOT 5강, OASIS MQTT 5.0.\
완료 기준: 상태값·이벤트·명령에 맞는 전달·보존·중복 처리를 설계한다.

- M20.01 point-to-point·request/reply·pub/sub·queue·log
- M20.02 publisher·subscriber·broker와 결합도
- M20.03 MQTT 패킷·topic·필터·와일드카드
- M20.04 QoS 0·1·2의 흐름·ACK·중복·구독 상한
- M20.05 세션·Clean Start·Session Expiry와 재연결
- M20.06 retained message·Message Expiry·Last Will
- M20.07 shared subscription·브리지·다중 브로커 설계
- M20.08 TLS·인증·ACL·tenant·토픽 구조
- M20.09 MQTT·AMQP·NATS·ZeroMQ의 모델 비교
- M20.10 센서 상태·이벤트·명령의 멱등성·신선도 실험

QoS 2의 프로토콜 전달 보장과 응용 부작용의 단 한 번 실행을 구분한다. 비교 대상의 전용 원본은 추가 확보한다.

### M21. 분산 서비스·이벤트 로그·일관성

선행: M14·M20. 주자료: C244 2PC/ZooKeeper/Raft/Spanner, IOT 6–9.\
완료 기준: 전송 성공 뒤에도 남는 상태 일관성과 장애 복구 문제를 설명한다.

- M21.01 장애 모형·partial failure·시간 초과와 실패 탐지
- M21.02 시계·논리 시계·인과성·순서의 종류
- M21.03 복제·리더·quorum·일관성 모델
- M21.04 원자적 커밋·2PC와 합의의 차이
- M21.05 Raft·ZooKeeper·코디네이션
- M21.06 Kafka·Redis Streams·소비자 그룹·offset·재처리
- M21.07 at-least-once 처리·멱등성·트랜잭션·outbox
- M21.08 이벤트 시간·watermark·stream processing
- M21.09 분산 DB·Spanner의 시간과 트랜잭션
- M21.10 서비스 발견·API gateway·마이크로서비스·장애 전파

Kafka·Redis·stream processing은 자료 목록에 이름이 나오는 수준을 넘도록 공식 문서·논문을 따로 확보한다.

### M22. 실시간성·시각 동기·정보 신선도

선행: M02·M12·M21 시계 개념. 주자료: ROS-RT, GStreamer clocks, TSN 개요.\
완료 기준: 생성 시각부터 소비 완료까지 측정한 지연·신선도 계약을 쓴다.

- M22.01 soft·firm·hard real-time과 낮은 평균 지연의 구분
- M22.02 주기·deadline·release·응답시간·WCET
- M22.03 OS 스케줄링·우선순위 역전·메모리와 실행 지연
- M22.04 clock offset·drift·monotonic clock·timestamp 위치
- M22.05 NTP·PTP·gPTP·하드웨어 타임스탬프
- M22.06 오디오·영상 동기와 다중 센서 동기의 구분
- M22.07 Age of Information·late/stale data·생성 시각
- M22.08 최신값 우선·drop-old·queue depth·deadline-aware 처리
- M22.09 네트워크·middleware·executor·제어 루프의 지연 예산
- M22.10 평균·꼬리 지연·관측 최대와 보장 범위의 보고

시각 동기와 AoI의 수학은 전용 일차자료를 추가한다. ROS QoS deadline을 이 단원의 종단 간 완료 기한과 동일시하지 않는다.

### M23. ROS 2·DDS·Zenoh

선행: M20·M22 및 M23.07 전 M25.01·.05. 주자료: ROS-Q, ROS25·ROS26, ROS-RT.\
완료 기준: 단일 프로세스·다중 프로세스·다중 호스트의 통신 경로를 비교한다.

- M23.01 ROS graph·topic·service·action·RMW 경계
- M23.02 DDS data-centric pub/sub·RTPS·discovery
- M23.03 QoS history·depth·reliability·durability
- M23.04 deadline·lifespan·liveliness·lease와 이상 이벤트
- M23.05 requested/offered 호환성·센서 프로파일
- M23.06 Fast DDS·Cyclone DDS의 설정과 측정 조건
- M23.07 intra-process·loaned message·shared memory·zero-copy
- M23.08 executor·callback group·실시간 스케줄링·tracing
- M23.09 Zenoh key expression·peer/router·RMW와 브리지
- M23.10 DDS/Zenoh 다중 호스트 실험과 2025–2026 발표 대조

2026 REP-0157 관련 발표·논의는 초안/구현/배포판별 지원을 따로 기록한다.

### M24. 산업용 통신과 TSN

선행: M10·M22. 주자료: TSN·60802; CAN/EtherCAT/OPC UA 원본 추가.\
완료 기준: 제어·관제·영상 트래픽의 요구와 실제 제공 기능을 분리한다.

- M24.01 현장버스·산업 Ethernet·IT/OT 트래픽
- M24.02 UART·RS-485·Modbus의 전기적 계층과 프로토콜
- M24.03 CAN·CAN FD의 arbitration·프레임·버스 부하
- M24.04 EtherCAT의 데이터 경로와 Distributed Clocks
- M24.05 PROFINET·EtherNet/IP의 구조와 시간 요구
- M24.06 OPC UA client/server·pub/sub·정보 모델
- M24.07 TSN 시간 동기와 802.1AS
- M24.08 shaping·gate scheduling·preemption·큐 경쟁
- M24.09 중복 전송/제거·stream policing·자원 예약
- M24.10 IEC/IEEE 60802 프로파일과 혼합 트래픽 설계

일반 통신 기능과 기능안전 프로토콜·인증 조건은 별도 문제로 취급한다.

### M25. 호스트 I/O와 저지연 처리

선행: M12, 실행·지연 분석은 M22.01–.04. M25.01·.05의 경로·버퍼 개념은 M12 뒤에 먼저 읽을 수 있다. 주자료: U561 end-host stack 읽기자료, C244 eRPC 노트. PUR kernel bypass는 계획표의 주제만 확인.\
완료 기준: 복사·시스템콜·인터럽트·스케줄링의 비용을 단계별로 측정한다.

- M25.01 NIC→DMA→메모리→커널→사용자 공간 경로
- M25.02 interrupt·polling·batching·cache locality·NUMA
- M25.03 blocking·nonblocking·epoll·비동기 I/O
- M25.04 sendfile·splice·io_uring과 복사/완료 의미
- M25.05 shared memory·ring buffer·buffer ownership
- M25.06 DPDK·AF_XDP·kernel bypass·eBPF 관찰
- M25.07 GPU buffer·pinned memory·DMA 경계와 미디어 pipeline
- M25.08 측정에 따른 최적화와 비용이 다른 구간으로 이동하는 사례

세부 API 지원은 집필 시 OS·라이브러리 버전별 공식 문서로 고정한다.

### M26. 데이터센터 구조·SDN·운영

선행: M11·M13. 주자료: U561·C244 VL2 및 PUR의 실제 공개 파일. PUR 6–14와 DUKE 8–18은 원본 확보 상태를 구분한 계획표 보충.\
완료 기준: 토폴로지와 트래픽 행렬에 따른 처리량·꼬리 지연을 평가한다.

- M26.01 leaf–spine·Clos·fat-tree·bisection bandwidth
- M26.02 ECMP·부하분산·flowlet·hotspot
- M26.03 multicommodity flow·max flow·concurrent flow
- M26.04 스위치 버퍼 공유·incast·microburst·FCT
- M26.05 DCTCP 계열·ECN·DC 혼잡 제어
- M26.06 SDN·OpenFlow·VXLAN·네트워크 가상화
- M26.07 WAN traffic engineering·라우팅 정책
- M26.08 광 회선 교환·재구성 가능한 topology
- M26.09 telemetry·Pingmesh·가용성·장애 격리
- M26.10 네트워크 설정 검증·Batfish·운영 자동화

### M27. RDMA와 고성능 인터커넥트

선행: M25–M26. 주자료: U561 ML networks, C244 FaRM/eRPC, NCCL 공식 문서.\
완료 기준: API·메모리·전송망·GPU 경로를 나눈 성능 비교표를 만든다.

- M27.01 remote memory와 message passing의 계약
- M27.02 등록 메모리·protection domain·queue pair·completion
- M27.03 SEND/RECV·READ/WRITE·atomic과 동기화
- M27.04 InfiniBand·RoCEv2·iWARP와 전송 경로
- M27.05 PFC·ECN·congestion notification·deadlock 쟁점
- M27.06 GPUDirect RDMA·PCIe·NVLink·host staging
- M27.07 eRPC·FaRM·RDMA에서 일관성과 동시성
- M27.08 토폴로지·메시지 크기·memory registration 비용
- M27.09 TCP/Ethernet 기반 분산 처리와 RDMA의 실험 조건 비교

### M28. 집단 통신과 분산 학습

선행: M26–M27. 주자료: PUR collective 2·3, U561 NCCL/TACCL, SYSU 3강, NCCL.\
완료 기준: 수학 모델과 실제 토폴로지에서 집단 통신 비용을 설명한다.

- M28.01 Broadcast·Reduce·Gather·Scatter·AllGather·AllReduce
- M28.02 ReduceScatter·All-to-All과 데이터 배치
- M28.03 alpha–beta 모델·메시지 크기·연산 중첩
- M28.04 ring·tree·recursive doubling·비거듭제곱 노드 수
- M28.05 NCCL·Gloo·MPI의 책임과 지원 경로
- M28.06 data/tensor/pipeline/expert parallelism의 통신 요구
- M28.07 DDP·sharding·gradient synchronization
- M28.08 MoE dispatch/combine·all-to-all·load imbalance
- M28.09 TACCL·SwitchML·통신 합성·in-network aggregation
- M28.10 작은 클러스터 실측과 대규모 결과의 일반화 한계

### M29. LLM 서빙과 에이전트 통신

선행: M14·M21·M26–M28의 필요한 부분. 주자료: SYSU 1–2, 해당 원논문·발표.\
완료 기준: 계산·캐시·네트워크·도구 호출 중 병목을 구간별로 식별한다.

- M29.01 prefill·decode·TTFT·TPOT·throughput·goodput
- M29.02 KV cache·PagedAttention·메모리와 전송량
- M29.03 batching·chunked prefill·Sarathi-Serve
- M29.04 prefill/decode 분리·DistServe
- M29.05 Mooncake·KV cache 재사용·원격 캐시 전송
- M29.06 요청 분포·SLO·JITServe·ServeGen
- M29.07 에이전트의 반복 모델 호출·tool call·TraceLab·Agentix
- M29.08 SSE/WebSocket 기반 모델 응답과 세션 재연결
- M29.09 MCP host/client/server·전송·권한·결과 상관관계
- M29.10 로컬·원격 AI 라우터의 요청 한 건을 계산·캐시·전송·도구 호출 비용으로 분해

MCP를 WebSocket의 다른 이름으로 설명하지 않는다. 강의 사례의 전송과 현재 공식 규격을 별도로 확인한다.

### M30. 정보이론의 컴퓨터과학 확장

선행: M03–M04. 주자료: NYU 6–14, 실제 공개 노트와 예정 범위 구분.\
완료 기준: 실제 프로토콜 비용과 수학적 하한의 가정을 구별한다.

- M30.01 코드의 rate–distance bound와 부호 구성
- M30.02 Hadamard·list decoding·local correction
- M30.03 communication complexity·protocol tree·rectangle
- M30.04 equality fingerprint·정보 비용·streaming 하한
- M30.05 direct sum·amortized communication·protocol compression
- M30.06 min-entropy·randomness extractor·privacy amplification
- M30.07 hardness·pseudorandomness·computational entropy
- M30.08 multiplicative weights·uniform min–max와 암호학 연결

### M31. 최신 연구: AI로 통신을 바꾸기

선행: 관심 분야의 기본 단원. 주자료: SYSU 4–5, U561 최신 연구·초청 강연.\
완료 기준: 논문의 개선량을 원래 문제·가정·비교군과 함께 읽는다.

- M31.01 네트워크용 AI와 AI용 네트워크의 구분
- M31.02 NetLLM과 네트워크 의사결정 표현
- M31.03 EdgeRIC·RANPilot·O-RAN 재구성과 제어
- M31.04 semantic/generative communication의 목적과 검증
- M31.05 멀티에이전트 네트워크 관리·장애 원인 분석
- M31.06 프로그래머블 데이터 평면·P4·SmartNIC·DPU
- M31.07 edge offloading·협동 추론·연합학습의 통신
- M31.08 위성·단말 직통·광망·6G 연구의 조건별 비교

프로젝트 일정에만 있는 발표나 아직 공개되지 않은 노트는 해당 날짜·상태를 유지한다.

### M32. 통합 설계와 분야별 비교 프로젝트

선행: 프로젝트에 필요한 단원. 자료: 이전 단원의 원본과 직접 설계한 실험.\
완료 기준: 같은 요구·데이터·측정 정의에서 두 설계를 비교하고 선택 근거를 남긴다.

- M32.01 RGB/Depth 카메라 4대의 raw·압축·링크 예산
- M32.02 H.264/H.265/AV1·RTSP/WebRTC/SRT의 지연–화질 실험
- M32.03 ROS 2/DDS/Zenoh·MQTT로 상태·이벤트·명령 경로 나누기
- M32.04 센서 시각 정렬·stale data·제어 완료 기한 실험
- M32.05 일반 Ethernet·TSN 구성의 혼합 트래픽 비교
- M32.06 CPU/GPU 다중 호스트 집단 통신과 토폴로지 비교
- M32.07 로컬·원격 LLM 라우팅의 통신·캐시·요청 비용 비교
- M32.08 장애·재연결·손실·중복·순서·과부하를 포함한 설계 보고서

## 4. 중복을 줄이는 개념 담당표

| 개념의 최초 설명 | 담당 | 이후에는 무엇을 더하는가 |
|---|---|---|
| 지연·처리율·분위수 | M02 | M18–19는 프레임 경로, M22는 기한, M28–29는 집단 통신/요청 지표 |
| 확률·엔트로피·정보량 | M02–03 | M16은 영상 잔차 분포, M30은 계산 하한 |
| 오류 정정의 수학 | M04 | M10은 CRC 사용 위치, M18은 손실 복구의 기한 |
| 샘플링·주파수·필터 | M05 | 영상·오디오·RF는 대상 신호와 적용 조건만 추가 |
| 무선 채널·변조 | M06–07 | M08은 MAC·망 구조·이동성 |
| 프레임·패킷·메시지 | M01·M10 | M18의 비디오 프레임과 RTP 패킷은 단위가 어떻게 연결되는지 설명 |
| ACK·재전송·순서 | M12 | MQTT의 구간별 전달, WebRTC의 시간 제약, RDMA의 완료 의미 |
| 혼잡·공정성 | M13 | 미디어의 품질 조절, 데이터센터의 incast, 학습 통신의 collective |
| pub/sub·queue·log | M20 | DDS data-centric 기능, Kafka 보존/재처리, 로봇 응용 |
| 멱등성·일관성 | M14·M21 | 명령 중복·재연결·외부 부작용의 실제 설계 |
| 시간의 종류 | M21·M22 | RF 반송파 동기, 미디어 clock, 분산 clock을 같은 동기로 취급하지 않음 |
| zero-copy와 버퍼 소유권 | M25 | ROS loaned message, 미디어 GPU buffer, RDMA 등록 메모리 |
| 링크와 collective topology | M26·M28 | NVLink/PCIe와 ring/tree가 서로 다른 계층임을 확인 |

ARQ의 상태기계는 M12, 무선 MAC의 원리는 M10, 시각·동기의 정의는 M22가 담당한다. M04는 부호와 재전송의 절충, M08은 무선 시스템의 실제 절차, M18은 미디어 재생 타임라인만 추가한다. M29.10은 단일 요청의 비용 분해, M32.07은 같은 요청 집합에서 두 라우팅 정책을 비교하는 종합 실험이다.

같은 개념이 다른 자료에 나오면 기본 설명을 복제하지 않는다. 원본 그림에 새 정보가 있으면 차이를 설명하고 담당 단원으로 연결한다. 실험 결과가 다르면 버전·장비·부하·측정점을 먼저 비교한다.

## 5. 원본 이미지 다음에 해설을 쓰는 규칙

### 한 논리 단위의 기본 형식

1. 이번 그림이 답하는 질문 하나.
2. 원본 그림 또는 슬라이드. 강의명·저자·학기·판본·파일·PDF 쪽·인쇄 번호·영상 시각을 표시.
3. 그림 읽기. 화살표·축·색·상태·단위가 무엇을 뜻하는지 설명.
4. 한국어 개념 설명. 앞 단원과의 연결을 명시.
5. 수식 풀이. 기호·차원·가정 → 중간 단계 → 숫자 대입.
6. 코드 또는 작은 실험. 실제 실행한 결과와 설명용 가정을 구분.
7. 적용 조건·반례·고장 사례.
8. 이전·다음 개념 링크.

한 회차의 슬라이드 수를 고정하지 않는다. 도입 표지·목차·전환 페이지도 원본 검토에는 포함하고, 공개 본문에서의 위치 또는 생략 이유를 기록한다. 원문을 그대로 번역한 설명, 작성자의 보충, 직접 측정 결과를 분리한다.

### 원본 읽기 순서와 개념 읽기 순서를 함께 보존

- 개념 목차는 위 M01–M32 순서다.
- 원본별 인덱스는 강의·책 순서와 페이지 번호를 보존한다.
- 중복 페이지에는 기존 해설 위치로 연결한다.
- 각 원본 페이지는 해설·중복 연결·전환·확장 읽기·권리상 원본 링크·미확인 중 하나의 상태를 갖는다.
- 페이지 배치가 끝났다는 사실과 실제 내용을 검수했다는 사실은 따로 기록한다.

### 원본과 회차를 잇는 기록 항목

| 항목 | 기록 내용 |
|---|---|
| 원본 | source_id, 저자, 강의명, 강의 학기, 파일판본, URL, 조회일 |
| 좌표 | PDF 뷰어 쪽, 인쇄 슬라이드 번호, 장·절, 영상 시작–끝 |
| 내용 | 핵심 개념 ID, 그림·표·수식 번호, 선행 단원 |
| 상태 | 목록만 확인 / 파일 확인 / 내용 검토 / 이미지 검토 / 본문 반영 |
| 중복 | 최초 설명 단원, 이번 원본이 추가하는 차이 |
| 공개 | 원본/크롭/번역편집/새 도표, 이용 조건과 크레딧 |
| 검증 | 수식·단위·숫자 예제·이미지·링크·영문 대응 검토 |

현재는 목록·목차와 대표 파일을 검증한 설계 단계다. 전체 PPT·PDF를 한 페이지씩 정독·캡처·매핑했다고 표시하지 않는다.

### 그림 이용 조건

Kurose는 저자 페이지의 출처·동일/각색·저작권 표기 조건을 적용한다. PySDR는 CC BY-NC-SA 4.0, WebRTC for the Curious는 CC0, UniMoRe 원고는 CC BY 4.0을 확인했다. 저작권 표시가 별도로 있는 그림은 해당 표시를 따른다. 다른 대학·학회 자료는 개별 배포 조건을 기록한 뒤 원본 링크·허용된 그림·직접 만든 도표 중 적절한 형식을 선택한다. 공개된 수업자료라는 이유만으로 책 전체 스캔의 재게시 허락으로 취급하지 않는다.

## 6. 수식과 실험의 깊이

각 분야에서 식을 적는 데 그치지 않고 다음 최소 예제를 포함한다. 아래는 집필 제안이며 이번 조사에서 실행한 실험 결과가 아니다.

| 단원 | 수식/모형 | 독자가 직접 확인할 예제 |
|---|---|---|
| M02 | L/R, d/v, BDP, Little의 법칙 | 패킷 크기와 RTT가 바뀔 때 in-flight 양 |
| M03 | H(X), I(X;Y), D(P‖Q) | 네 기호의 부호 길이와 평균 정보량 |
| M04 | C=B log₂(1+SNR), 부호율 | 전력·대역폭 증가의 효과와 가정 |
| M05–07 | FFT, convolution, y=Hx+n | aliasing·필터·MIMO 신호 모형 |
| M16–17 | J=D+λR | 블록 모드 선택과 낮은 지연 제약 |
| M18–19 | capture→encode→network→buffer→decode→display | 지연을 줄인 위치와 화질 비용 |
| M20–21 | 전달 상태 기계·중복 키 | ACK 직전 장애로 생기는 재시도 |
| M22–24 | AoI, end-to-end response time | 최신 데이터와 먼저 도착한 데이터의 차이 |
| M26–28 | α–β, 흐름 용량·collective 비용 | 작은 메시지/큰 메시지의 알고리즘 선택 |
| M29 | TTFT·TPOT·goodput와 SLO | batch 크기와 KV 전송의 병목 |

## 7. 첫 12편의 구체적인 출발안

이 표의 원본 범위는 확인한 장·절 또는 실제 PDF 좌표다. 정확한 Kurose 슬라이드 번호는 PPTX를 고정해 렌더링한 뒤 부여한다.

| 편 | 질문 | 원본 시작점 | 계산·그림·실험 |
|---|---|---|---|
| 01 | 통신 기술은 왜 서로 다른 역할로 나뉘는가? | K9 1.1·1.5, CAM 2 | 카메라→브라우저·로봇·GPU의 지도 |
| 02 | 비트·샘플·프레임·메시지는 무엇이 다른가? | K9 1.5, U461 구성요소 | 원본 영상과 네트워크 패킷을 분리 |
| 03 | 영상 네 개는 어떤 조건에서 1 Gbps를 넘는가? | K9 1.4, CAM 1 | raw 비트율·오버헤드·goodput |
| 04 | RTT와 실제 영상 지연은 왜 다른가? | K9 1.4, CAM 1 | 전송/전파/큐/처리 분해 |
| 05 | 회선 교환과 패킷 교환은 무엇을 공유하는가? | K9 1.3, C144 Packet Switching | 버스트 트래픽 모형 |
| 06 | 인터넷은 왜 여러 계층으로 나뉘었는가? | CAM 2, K9 1.5 | 캡슐화와 IP의 경계 |
| 07 | 평균이 빠른 통신은 항상 쓸 만한가? | PUR 실측 과제, M02 보충 | p99·손실·기한 초과 비교 |
| 08 | 큐는 언제 지연을 폭발시키는가? | K9 1.4, CAM 1 | 부하 변화와 Little의 법칙 |
| 09 | Wireshark로 실제 무엇을 볼 수 있는가? | K9 공식 Wireshark 자료 | DNS→연결→요청의 패킷 추적 |
| 10 | 잡음이 있는 신호로 어떻게 정보를 보낼까? | CAM PHY p.4, UF-C 1–4 | Hz·bps·SNR의 다른 단위 |
| 11 | 정보량을 왜 로그로 측정할까? | NYU Lecture 1 pp.1–3 | 간단한 확률표의 entropy |
| 12 | 같은 데이터를 더 짧게 표현할 수 있는가? | UF-I 17–23, NYU Lecture 2 | prefix/Huffman의 작은 예 |

이후에는 공통 네트워크 흐름을 이어가면서, 신호·정보이론은 별도의 심화 읽기 경로로 병행할 수 있다.

## 8. 현재 블로그와 연결하는 방식

확인한 기본 브랜치의 AI Benchmark 연재는 docs/ai-benchmark/README.md로 예정·공개 상태를 관리하고, 글은 spaceship-ui/site/content/posts, 영어는 content/english에 있다. 기존 글은 원본 슬라이드 컴포넌트 뒤에 한국어 설명을 두고 있다. 이 연재도 같은 사용자 경험을 따르되 다른 강의를 특정 대학 전용 컴포넌트로 표기하지 않는다.

집필 단계의 제안 위치는 docs/communication, 글 slug는 communication-001-... 형태다. 실제 구현 때 기존 시리즈 등록과 이미지 컴포넌트를 확인한다. 이번 결과는 설계 문서이며 이 경로에 파일이 이미 추가됐다는 뜻은 아니다.

운영 기록은 원본 목록, 개념 담당표, 페이지별 매핑, 회차 목차, 검산 결과, 공개 상태로 나눈다. 아직 공개하지 않은 회차에는 존재하지 않는 글 URL을 만들지 않는다. 한·영 글은 같은 원본 좌표와 그림을 사용하고 설명의 의미를 대조한다.

## 9. 집필 단계의 완료 기준

1. 해당 회차의 원본 파일·판본과 모든 대상 페이지를 고정한다.
2. 표지·전환·중복을 포함한 페이지별 배치를 끝낸다.
3. 원본 이미지와 그 아래 한국어 설명이 맞는지 확인한다.
4. 수식의 가정·단위·숫자 예제와 관측 결과를 검산한다.
5. 앞 단원과 겹치는 정의는 연결하고 이번 편의 새 내용만 풀어 쓴다.
6. 코덱·브라우저·OS·ROS 배포판·프로토콜 버전과 실험 장비를 기록한다.
7. 그림·수식·링크를 모바일과 데스크톱에서 확인한다.
8. 작성·검토·PR·병합·배포·실제 공개 확인을 각각 기록한다.

## 10. 조사 범위와 남은 확보 항목

대학 강의 인덱스·장/절 목차·표준의 개요와 대표 PDF를 확인했다. 각 유료 교재의 공개 목차·서지를 확인했고, 일부 책은 앞부분 PDF도 대조했다. 전체 유료 본문을 읽었다고 표시하지 않는다. UF의 Dropbox 일부는 파일 링크는 확인했으나 본문 추출이 되지 않았다. Duke 2026은 공식 페이지 검색 색인으로 계획표를 확인했고 개별 슬라이드 본문은 미확인이다. ROS 2 Jazzy는 공식 문서의 소스 저장소로 대조했다.

새로 넓힌 범위 중 CAN/EtherCAT/PROFINET/EtherNet-IP/OPC UA, AV1·음성 코덱, WebTransport·gRPC·NATS/AMQP/Kafka/Redis, PTP/AoI, 호스트 I/O API는 집필 전 각각 공식 원본을 확보한다. 이는 이미 조사한 강의가 이 모든 내용을 자세히 제공한다는 주장이 아니다.

집필 준비 상태는 세 단계로 나눈다. K9·WRTC·PSDR·IOT는 원본 목록과 이용 조건을 확인했으므로 페이지·그림 매핑부터 시작한다. C144·CAM·U461·IVC·U561·SYSU·ROSCon은 선택한 파일의 내용·그림·이용 범위를 회차별로 확인한다. UF Dropbox·DUKE 개별 파일 및 §10의 신규 확장 주제는 원본 확보 후 집필한다. 이 구분은 내용 검토 완료나 공개 승인 완료를 뜻하지 않는다.

다음 부록은 자료별로 어떤 원본 범위를 어느 단원에 배정했는지 보여 준다.

## 부록 A. 주자료 등록표와 원본 범위

### A1. 네트워크 공통 기반

| ID·원본 | 확인한 판본·형식 | 전체 목차의 재분류 | 담당 |
|---|---|---|---|
| [K9 — Kurose·Ross](https://gaia.cs.umass.edu/kurose_ross/ppt.php) | 9판 PPT V9.0, 2025.06. 8개 PPTX. 공식 [장·절 목차](https://www.informit.com/store/computer-networking-a-top-down-approach-book-9780135429334) 대조 | 1 입문 / 2 응용 / 3 전송 / 4 네트워크 데이터 평면 / 5 제어 평면 / 6 링크·LAN / 7 무선·이동 / 8 보안 | M01–02·08·10–15·18 |
| [C144 — Stanford CS144](https://cs144.github.io/) | Fall 2026. 7개 공개 주차, 제목 13개, CP0–7 | 입문→캡슐화→신뢰성→TCP→패킷 교환→혼잡의 이유·대상·방법→라우팅→가정망→탄력적 버퍼. 실습: 준비·재조립·수신·송신·실측·인터페이스·라우터·인터넷 구성 | M11–13, 구현 담당 |
| [CAM — Cambridge](https://www.cl.cam.ac.uk/teaching/2526/CompNet/materials.html) | 2025–26 Lent, PDF 7개. 2026–27 페이지는 전년 자료 연결 | T1 기초 / T2 구조 / T3a 물리 / T3b 링크·MAC / T4 IP·라우팅 / T5 전송 / T6 응용. 실제 강의 제외 항목은 [세부 요강](https://www.cl.cam.ac.uk/teaching/2526/CompNet/detailed-syllabus.html)에 표시 | M01–02·05·10–14 |
| [U461 — Washington CSE461](https://courses.cs.washington.edu/courses/cse461/26au/) | Autumn 2026, 확인 당시 PDF 7개 | 소개→구성요소→물리→링크→네트워크→라우팅→전송. PDF 페이지는 각각 39·46·66·206·104·69·154. 응용 덱은 가을 목록 미게재 | M01·05·10–13, 보충 그림 |

K9의 절 범위 연결: 1.1–1.3·1.5→M01, 1.4→M02, 1.6·8.1–8.9→M15, 1.7→역사 보충. 2.1–2.4·2.6→M14, 2.5→M18. 3.1–3.5→M12, 3.6–3.8→M13. 4.1–4.3·5.1–5.4·5.6–5.7→M11, 4.4·5.5→M26, 4.5→M01. 6.1–6.4→M10, 6.5–6.6→M26, 6.7→M32. 7.1·7.3–7.6→M08, 7.2→M06–M07. 각 장 정리·연습문제는 해당 단원의 복습이다.

원본 PPT가 모든 내용을 하나의 이미지로 고정해 주는 것은 아니다. 애니메이션 단계는 렌더링 시 구분하고 정확한 페이지 범위는 집필 직전 확인한다.

### A2. 신호·통신이론·정보이론

| ID·원본 | 원본의 전체 범위 | 연재 배치·검토 상태 |
|---|---|---|
| [UF-C — Florida ECE4514C](https://faculty.eng.ufl.edu/mingyueji/teaching/ece4514c-communication-systems-and-components-fall-2025/) | Fall 2025, L1–39. 1–4 개요·전파·dB·복소수; 5–12 신호·푸리에·에너지/전력 스펙트럼; 13–18 AM 계열; 19–24 FM·PLL·수신기; 25–30 샘플링·PCM; 31–32 line coding·잡음; 33–39 검출·MAP/ML·기저·효율·오류 | M05–M07. 강의별 노트·슬라이드·영상 링크 확인. 일부 Dropbox PDF 본문 추출 미확인 |
| [UF-I — Florida EEL6532](https://faculty.eng.ufl.edu/mingyueji/teaching/eel6532-information-theory-spring-2026/) | Spring 2026, L1–40. 1 소개; 2–7 정보량·엔트로피·MI·KL; 8–11 부등식; 12–17 AEP·기억 정보원; 17–23 무손실 압축; 24–31 용량·분리; 32–35 연속량·AWGN; 36–39 양자화·율–왜곡; 40 분산 정보원 보너스 | M03–M04, M16의 이론 연결. 목차·노트/슬라이드 링크 확인 |
| [NYU — Information Theory and Applications in CS](https://cs.nyu.edu/~mmb586/courses/Fall26-IT/index.html) | Fall 2026, L1–14 계획. 1–4 정보·압축·추론; 5 채널; 6–7 부호·목록복호; 8–10 통신복잡도; 11 추출기; 12 의사난수; 13 계산적 엔트로피; 14 min–max | M03–M04·M30. 1–9 노트 공개, 10–14는 같은 수준의 노트 미게재. 11/30 이후 일정은 기준일에 예정으로 취급 |
| [PSDR — PySDR](https://pysdr.org/) | 2026.08 GNU Radio 예제 추가 공지. 28개 최상위 항목: 1 소개; 2 주파수; 3 IQ; 4 변조; 5–9 SDR 장비; 10 잡음; 11 필터; 12 버짓; 13 부호; 14 IQ 파일; 15 페이딩; 16 펄스; 17 동기; 18 RDS; 19–21 빔/배열/Phaser; 22 주기정상성; 23 GUI; 24 검출; 25 FPV; 26 TDOA; 27 프레임워크; 28 저자 | M04–M09. 온라인 책·도판·코드이며 PPT 교재가 아님. CC BY-NC-SA 4.0 |

NYU [Lecture 1](https://cs.nyu.edu/~mmb586/courses/Fall26-IT/lecture-1-entropy-and-information.pdf)는 6쪽, [Lecture 8](https://cs.nyu.edu/~mmb586/courses/Fall26-IT/lecture-8-communication-complexity.pdf)는 13쪽 PDF를 확인했다. 학생 노트·초안 표시를 원본 성격으로 보존한다.

### A3. 대학원 네트워크·데이터센터·AI

| ID·원본 | 원본 목차 범위 | 담당과 확인 범위 |
|---|---|---|
| [PUR — Purdue CS422](https://stygianet.cs.purdue.edu/courses/2026fallcs422.html) | Fall 2026, 16주제: 계층·교환/지연·응용·전송·IP·다중흐름·분류·DC개관·토폴로지·DNN/collective·RDMA·버퍼·DC혼잡·광·무선·위성 | M02·13·25–28. 공개 주제 목록에서 6개 자료 직접 연결. RDMA는 목록에 있으나 별도 공개 슬라이드 미확인 |
| [U561 — Washington CSE561](https://courses.cs.washington.edu/courses/cse561/26au/) | Autumn 2026. 설계철학→DC구조/가상화→flat/광→collective/ML망→호스트→멀티패스→BGP→TE→관리→AWS운영→AI망관리→인터넷운영→스위치/검증→연구발표 | M26–29·31. 일부 논문 토론 PPT와 초청 강연 읽기자료. 11/30 및 12월 수업은 기준일에 예정; 일정만으로 자료 확보 완료 처리하지 않음 |
| [SYSU — Advanced Computer Networks](https://huangqy89.github.io/acn-2026/lectures/) | Fall 2026. 소개 / 1 에이전트 / 2 서빙 / 3 AI용 통신 / 4 통신용 AI / 5 위성. 읽을거리는 각각 3·7·3·4·3항목, 3강 collective 입문 별도 | M28–29·31. 2–5강은 논문별 슬라이드 링크를 제공한다. 제작자는 파일별로 확인하며 강의·논문·슬라이드 연도를 구분 |
| [C244 — Stanford CS244c](https://www.scs.stanford.edu/26wi-cs244c/) | 2026.01–03. 종단설계·Tussle·검열측정·2PC·ZooKeeper·Raft·Simplex·혼잡수학/기아·Bolt·Remy·VL2·FaRM·eRPC·Spanner·Puffer·Coral·CausalSim | M13·21·25–27·31. 홈은 Winter, [일정 머리말](https://www.scs.stanford.edu/26wi-cs244c/sched/)은 Spring으로 불일치. 실제 날짜와 함께 표기 |
| [DUKE — COMPSCI514/ECE558](https://courses.cs.duke.edu/fall26/compsci514/syllabus.html) | Fall 2026 L01–22. 1–3 설계; 4–7 혼잡/공정성/AQM; 8–12 라우팅/BGP/anycast/WAN/SDN; 13–17 DC/RDMA/광/AI; 18–22 프로그래머블망/CDN/P2P/무선/위성 | M13·18·26–28·31. 공식 페이지 검색 색인의 22강 계획·PDF 연결 표시 확인. 직접 페이지와 개별 2026 파일 본문 미확인 |

대표 파일 직접 확인:

- PUR [Collective Communication Part 2](https://stygianet.cs.purdue.edu/courses/slides/collective-communication-part-2.pdf): 54쪽. pp.4–12 ring AllGather, p.13 이후 recursive doubling.
- U561 [Demystifying NCCL](https://courses.cs.washington.edu/courses/cse561/26au/slides/6-demystifying_nccl.pdf): 15쪽. pp.8–10 GPU 전송 경로, pp.12–13 ring/tree.
- U561 [ML Networks](https://courses.cs.washington.edu/courses/cse561/26au/slides/7-ml-networks.pdf): 38쪽. p.28 PFC·ECN과 Meta 사례.
- SYSU [Internet with Agents](https://huangqy89.github.io/acn-2026/static_files/lectures/Lecture%201%20Internet%20with%20Agents.pdf): 76쪽. p.38 모델 WebSocket 호출, pp.51·58 MCP 역할/전송.
- SYSU [Sarathi-Serve 발표](https://huangqy89.github.io/acn-2026/static_files/papers/%5BLecture2%5D%20OSDI2024_Sarathi-Serve.pdf): 22쪽. pp.7·10–11 prefill/decode와 batching.
- C244 [FaRM 노트](https://www.scs.stanford.edu/26wi-cs244c/notes/farm.txt), [eRPC 노트](https://www.scs.stanford.edu/26wi-cs244c/notes/erpc.txt): 텍스트형 강의노트.

### A4. 영상·WebRTC·메시징

| ID·원본 | 확인한 전체 범위 | 담당 |
|---|---|---|
| [IVC — FU Berlin / Fraunhofer HHI](https://www.inf.fu-berlin.de/lehre/SS26/ImageVideoCoding/ivc.htm) | SS2026 이론 11강과 시험 대비 자료:  입문·JPEG/변환·계수부호·CABAC·인코더제어·intra/분할·고급변환·hybrid·움직임추정·inter/필터·표준. 실습 E1–11: JPEG→코덱골격→양자화/부호→정지영상→산술/DC→intra준비→RDO→가변블록→프레임차분→보상/벡터→분수화소 | M16–M17. 이론 PDF와 실습목록 공개. 프로젝트 코드 접근은 별도 |
| [WRTC — WebRTC for the Curious](https://webrtcforthecurious.com/) | 핵심 10장: 개요·signaling·연결·보안·실시간망·미디어·데이터·활용·디버깅·역사. 11–13은 FAQ·용어·참고. HTML/PDF/ePub, 한국어판, CC0 | M18–M19. 책과 도판, PPT는 아님 |
| [IOT — UniMoRe](https://github.com/Distributed-IoT-Software-Arch-Course/distributed-iot-software-arch-lectures) | 9강: CPS/IoT·Python·프로토콜·HTTP/REST·pubsub/MQTT·모놀리식·분산·마이크로서비스·통합설계. 5강은 topic·QoS·세션·retained·Will·bridge | M14·20–21. Markdown·도판. 5강 그림 14개·Mermaid 2개; 해당 폴더 개별 PDF/PPT 미확인. CC BY 4.0 |
| [GST — GStreamer](https://gstreamer.freedesktop.org/documentation/tutorials/) | 기본·재생·Android·iOS·개념색인. [지연](https://gstreamer.freedesktop.org/documentation/additional/design/latency.html)·[clock](https://gstreamer.freedesktop.org/documentation/application-development/advanced/clocks.html) 설계 문서를 보충 | M18·22·25, 공식 튜토리얼 |
| [MQTT5 — OASIS](https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html) | 2019-03-07 MQTT 5.0 표준. 제어패킷·동작·보안·WebSocket 운반의 규범적 정의 | M20, 최신 강의와 표준 버전 분리 |

IVC [11강](https://www.inf.fu-berlin.de/lehre/SS26/ImageVideoCoding/slides/11-Standards.pdf)은 36쪽으로 p.6 참조구조, p.10 HEVC 분할, p.20 필터, pp.27–35 응용 조건별 비교를 확인했다. 8강은 41쪽이다.

### A5. 로봇·실시간·산업

| ID·원본 | 목차/주제의 성격 | 담당 |
|---|---|---|
| [ROS-Q — Jazzy QoS](https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html) | 개요·정책·프로파일·requested/offered 호환성·QoS 이벤트. [동일 배포판 RST](https://raw.githubusercontent.com/ros2/ros2_documentation/jazzy/source/Concepts/Intermediate/About-Quality-of-Service-Settings.rst)로 본문 대조 | M23 |
| [ROS-RT — Real-Time WG](https://ros-realtime.github.io/Resources/resources.html) | 설계문서·튜토리얼·REP·2015–2024 행사자료·논문. 한 학기 교재가 아니라 색인 | M22–23·25 |
| [ROS25 — ROSCon 2025](https://discourse.openrobotics.org/t/roscon-2025-recordings-now-available/51241) | DDS→Zenoh·Fast DDS v3·협동로봇. 발표자 원본인 [ZettaScale 워크숍](https://raw.githubusercontent.com/ZettaScaleLabs/roscon2025_workshop/main/Introduction_slides.pdf)·[두산 발표](https://raw.githubusercontent.com/DoosanRobotics/doosan_robotics_ros2_zenoh/main/presentation/External_ROSCON2025_talk_session_dosoan_robotics_official.pdf) 각 16쪽 확인 | M23·32 |
| [ROS26 — ROSCon Global 2026](https://discourse.openrobotics.org/t/recordings-now-available-for-roscon-global-2026-in-toronto/59071) | 토론토, 2026-10-22 녹화 공개 공지. REP-0157·Hiroz/Zenoh·실시간 executor·멀티호스트 측정. 선정 3개 발표 영상 연결은 확인, 동일 PDF 미확인 | M23·25·32 |
| [TSN — IEEE TSN summary](https://www.ieee802.org/1/files/public/docs2026/admin-tsn-summary-0326-v01.pdf) | 2026-03-09 한 쪽 도판. 시간동기·제한지연·신뢰성·자원관리·도메인 프로파일 | M24. 교재 전체로 소개하지 않음 |
| [60802 — 산업 TSN 프로파일](https://1.ieee802.org/tsn/iec-ieee-60802/) | 2026-06-29 발행 상태·범위·이력 확인. 표준 전문 전체 열람 아님 | M24, 개별 TSN 기능의 산업용 조합 |

### A6. 규격과 구현 문서의 역할

| 원본 | 연재에서 검증할 경계 |
|---|---|
| [RFC9000](https://www.rfc-editor.org/rfc/rfc9000) | QUIC의 전송 추상화·연결·스트림 |
| [RFC8835](https://www.rfc-editor.org/rfc/rfc8835) | WebRTC 전송과 보안 프로토콜 조합 |
| [RFC7742](https://www.rfc-editor.org/rfc/rfc7742.html#section-5) | WebRTC 비디오의 필수 코덱 조건 |
| [RFC7798](https://www.rfc-editor.org/rfc/rfc7798.html#section-4) | HEVC를 RTP로 운반하는 문법 |
| [ITU-T H.265](https://www.itu.int/rec/T-REC-H.265) | 비디오 비트스트림·디코딩 규격 |
| [NCCL 사용자 문서](https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/overview.html) | 집단 통신 라이브러리의 기능·버전별 동작 |

이 규격들은 강의 슬라이드를 대신하는 설명 자료로 일괄 취급하지 않는다. 강의의 쉬운 그림과 공식 정의가 일치하는지 대조하는 근거다.

## 부록 B. 추가 교재의 ID

| ID | 교재 | 주요 연결 단원 |
|---|---|---|
| B01 | Fundamentals of Communication Theory | M05–M06 |
| B02 | Introductory Digital Wireless Communications | M02–M08 |
| B03 | Digital Communications, Alencar·Rocha | M03–M06·M11 |
| B04 | Introduction to Digital Communications, Grami 2판 | M03–M08·M15 |
| B05 | Fundamentals of Digital Communication Systems, Duman | M03–M06·M32 |
| B06 | Digital Communications, Sklar·harris 3판 | M03–M08 |
| B07 | Wireless Communication Systems, Du·Swamy 2판 | M03–M09 |
| B08 | Understanding 5G New Radio | M08 |
| B09 | 5G/5G-Advanced, Wi-Fi 6/7, and Bluetooth 5/6 | M07–M08 |
| B10 | An Introduction to 5G, Cox 2판 | M08·M15 |
| B11 | Computer Networks: A Systems Approach, 7판 작업초안 | M10–M15·M18·M21·M26 |

유료 교재는 보충 설명과 개념 대조를 맡기고, 원본 그림 중심의 본문은 공개 배포본과 이용 조건이 확인된 자료를 우선한다. 다음 교재별 목차는 출판사 공개 목차의 간결한 한국어 재표현이다.

## 교재 11종의 실제 장 구성과 이용 형태

확인일은 2026-11-30이다. 아래 번호는 책의 장 순서를 뜻한다. 장 제목은 학습 내용을 알아보기 쉽게 한국어로 줄였다. 유료 책은 출판사가 공개한 목차·서지 또는 앞부분을 확인했다. 무료 미리보기와 전권 공개를 구분했다.

### 물리계층과 디지털 통신

**Pillai·Patel, Fundamentals of Communication Theory: Analog to Digital** · Springer 정식 1판. 전자책 2026-06-26, 하드커버 06-27. 유료. 다섯 장을 따라 신호의 주파수 표현에서 반송파 변조까지 설명한다. ① 푸리에 급수 ② 푸리에 변환 ③ 진폭변조 ④ 각변조 ⑤ 디지털 변조. [출판사 목차](https://link.springer.com/book/10.1007/978-3-032-20615-2)

**Stuber, Introductory Digital Wireless Communications** · Springer 정식 1판. 전자책 2026-01-01, 하드커버 01-03. 유료. ① 개요 ② 확률 ③ 확률과정 ④ 신호·시스템·잡음 ⑤ 통신 파형 ⑥ 신호 검출 ⑦ 정보이론 ⑧ 오류 제어 ⑨ 심볼 간 간섭·등화·부분응답 ⑩ OFDM ⑪ 육상이동 무선 채널 ⑫ 다중 안테나 ⑬ 셀룰러 시스템. 목차에서 집계된 14번째 항목은 정오표다. [출판사 목차](https://link.springer.com/book/10.1007/978-3-032-01559-4)

**Alencar·Rocha, Digital Communications** · Springer 정식 1판. 전자책 2025-08-08, 하드커버 08-10. 유료. ① 통신의 역사 ② 신호와 선형 시스템 ③ 시스템 응답·합성곱 ④ 푸리에·힐베르트 변환 ⑤ 확률 신호·잡음 ⑥ 아날로그-디지털 변환 ⑦ 변조 원리 ⑧ 디지털 변조 ⑨ 정보이론 ⑩ 오류정정 부호 ⑪ 컴퓨터 네트워크. [출판사 목차](https://link.springer.com/book/10.1007/978-3-031-92397-5)

**Grami, Introduction to Digital Communications** · Elsevier 정식 2판, ISBN 9780443237959. 2025년 8월 출간. 상품 페이지 상단은 08-07, 제품 상세에는 08-11, 교육용 검토본 안내에는 08-14로 표기한다. 유료. ① 개요 ② 디지털 통신의 핵심 개념 ③ 신호·시스템·스펙트럼 ④ 확률·확률변수·확률과정 ⑤ 아날로그-디지털 변환 ⑥ 기저대역 전송 ⑦ 통과대역 전송 ⑧ 동기화 ⑨ 정보이론 ⑩ 오류 제어 부호 ⑪ 통신망 ⑫ 네트워크 보안·암호 ⑬ 이동통신 ⑭ 무선 핵심기술과 이동통신 시스템의 발전. 연재 초반의 신호와 중반의 네트워크를 연결한다. 부교재 웹사이트의 강의 슬라이드 언급만으로 일반 공개를 확정할 수 없다. [출판사 목차·제품 정보](https://shop.elsevier.com/books/introduction-to-digital-communications/grami/978-0-443-23795-9) · [교육용 검토본](https://www.inspectioncopy.elsevier.com/book/details/9780443237959)

**Duman, Fundamentals of Digital Communication Systems** · Cambridge University Press 정식판. 종이책 2025-01-23, 전자책 2025-03-10. 본문 유료. 목차·앞부분과 일부 학습자료를 공개한다. ① 개요 ② 기초 수학 ③ 디지털·아날로그 전송 비교 ④ 디지털 정보원 ⑤ 디지털 변조의 기초 ⑥ 단일 반송파 대역통과 전송 ⑦ 디지털 변조 신호의 스펙트럼 ⑧ 다중 반송파 변조 ⑨ 채널 부호화 ⑩ 통신 시스템 설계. [출판사 서지](https://doi.org/10.1017/9781009318129) · [앞부분 PDF의 전체 목차](https://assets.cambridge.org/97810093/18099/frontmatter/9781009318099_frontmatter.pdf)

**Sklar·harris, Digital Communications: Fundamentals and Applications** · Pearson 정식 3판. 하드커버 ISBN 9780134588568은 Pearson의 InformIT에 **2020-12-24 출간**으로 명시된다. Pearson 미국 상품 페이지에도 2025-12-31과 ©2026이라는 표기가 있지만, 제3판이 2025년에 처음 출간됐다는 근거로 쓸 수 없다. 유료. ① 신호·스펙트럼 ② 데이터 표현·기저대역 변조 ③ 기저대역 복조·검출 ④ 통과대역 변조·복조·검출 ⑤ 링크 분석 ⑥ 파형·블록 부호 ⑦ 길쌈·리드솔로몬 부호 ⑧ 터보·LDPC 부호 ⑨ 변조와 부호화의 절충 ⑩ 동기화 ⑪ 다중화·다원접속 ⑫ 대역확산 ⑬ 정보원 부호화 ⑭ 페이딩 ⑮ OFDM ⑯ MIMO ⑰ 암복호화(온라인 전용). [3판 발행일과 목차](https://www.informit.com/store/digital-communications-fundamentals-and-applications-9780134588568) · [미국 상품 기록](https://www.pearson.com/en-us/subject-catalog/p/Sklar-Digital-Communications-Fundamentals-and-Applications-3rd-Edition/P200000000614?view=educator)

### 무선망과 이동통신

**Du·Swamy, Wireless Communication Systems: From Fundamentals to 6G** · Springer 정식 2판. 전자책 2026-06-22, 하드커버 06-23. 유료. ① 개요 ② 무선 시스템 구성 ③ 채널·전파 ④ 셀룰러·다중 사용자 ⑤ 무선망 구성·지능형 연결 ⑥ 안테나·RF ⑦ 신호·DSP ⑧ 정보이론 ⑨ 채널 추정·등화 ⑩ 변조·검출 ⑪ 다이버시티 ⑫ 정보원 부호화 ⑬ 채널 부호화 ⑭ 대역확산·CDMA·UWB ⑮ OFDM·다중 반송파 ⑯ 빔포밍·MIMO ⑰ 인지무선·스펙트럼 감지·AI ⑱ 중계·망 부호화·광/공중 전송 ⑲ 무선 위치 추정 ⑳ 무선 센서망·IoT·에너지 하베스팅. 마지막 장은 앞부분 PDF의 전체 목차에서 확인했다. [책 정보](https://link.springer.com/book/10.1007/978-3-032-13094-5) · [전체 목차 PDF](https://link.springer.com/content/pdf/bfm:978-3-032-13094-5/1)

**Yashvanth·Viswanathan·Murthy, Understanding 5G New Radio: An Experimental Approach** · Springer 정식 1판. 전자책 2026-06-13, 하드커버 06-14. **전자책 전권 무료**. ① 5G 기초 ② NetSim으로 학습하기 ③ 책의 구성 ④ MIMO 빔포밍 ⑤ NR 경로손실 모델 ⑥ PHY 전송 블록 처리 ⑦ 단일 사용자 MIMO-OFDMA 성능 ⑧ 뉴머롤로지에 따른 지연·처리율 ⑨ 핸드오버 간섭 모델 ⑩ NR 핸드오버 ⑪ MAC 스케줄러 성능 ⑫ 대규모 MIMO 성능 이론. 책의 공개는 NetSim의 사용권과 별개다. 확인한 1장에는 CC BY 4.0과 개별 표시가 있는 제3자 자료 예외가 적혀 있다. [출판사 공개 책과 장별 라이선스](https://link.springer.com/book/10.1007/978-981-92-0112-9)

**Morais, 5G/5G-Advanced, Wi-Fi 6/7, and Bluetooth 5/6** · Springer 정식 2판. 전자책 2025-03-21. 유료. ① 세 무선 기술 개관 ② 통신 프로토콜 스택 ③ 무선 전파 경로 ④ 디지털 변조 ⑤ 채널 부호화·링크 적응 ⑥ 채널 이용 기법 ⑦ 다중 안테나 ⑧ 5G·5G-Advanced ⑨ Wi-Fi 6/6E·7 ⑩ Bluetooth 5·6. 같은 스마트폰이 쓰는 서로 다른 무선 링크를 비교할 때 유용하다. [출판사 목차](https://link.springer.com/book/10.1007/978-3-031-82830-0)

**Cox, An Introduction to 5G** · Wiley 정식 2판. 퍼블리셔 온라인 초출일 2025-05-03. 본문 유료, 홈페이지에서 목차·요약 제공. ① 개요 ② 코어망 ③ 무선 접속망 ④ 주파수·안테나·전파 ⑤ DSP ⑥ 다중 안테나 ⑦ 5G NR 구조 ⑧ 셀 획득 ⑨ 임의접속 ⑩ 링크 적응 ⑪ 데이터 송수신 ⑫ 무선 인터페이스 2계층 ⑬ 등록 절차 ⑭ 보안 ⑮ 세션·정책·과금 ⑯ 연결 상태 이동성 ⑰ 유휴 상태 이동성 ⑱ 비활성 상태 이동성 ⑲ EPC 연동 ⑳ 5G-Advanced 기초 ㉑ IoT ㉒ 차량 통신·사이드링크 ㉓ 5G-Advanced 이후의 6G. 초판 동향과 구분해 Release 18 기반 2판의 시스템 절차를 읽는다. [출판사 목차 1쪽](https://onlinelibrary.wiley.com/doi/book/10.1002/9781394284757) · [목차 2쪽](https://onlinelibrary.wiley.com/doi/book/10.1002/9781394284757?page=2)

### 인터넷과 분산 응용

**Peterson·Davie, Computer Networks: A Systems Approach, 7판 작업 초안** · 2026-11-30 확인 시 저자 저장소의 설명은 Working draft이고 웹판은 소스 수정을 반영한다. **전문 무료·CC BY 4.0**. 출판용 판본과 계속 수정되는 웹판의 상태를 구분한다. 웹 호스트의 직접 열람이 이 환경에서 실패하여, 저자가 관리하는 저장소의 색인·번호표와 17개 장 파일의 제목으로 확인했다. 1부 기초는 ① 개요 ② 네트워크 응용 ③ 네트워크 기술. 2부 네트워크 내부는 ④ 라우팅 ⑤ 공유 매체 접근 조정 ⑥ 네트워크 간 연동 ⑦ 도메인 간 라우팅 ⑧ 용량 할당 ⑨ 네트워크 가상화 ⑩ 운영. 3부 네트워크 말단은 ⑪ 이름 해석 ⑫ 신뢰성 있는 바이트 스트림 ⑬ 혼잡 제어 ⑭ 보안 채널 ⑮ 메시지 트랜잭션 ⑯ 오버레이 네트워크 ⑰ 실시간 스트리밍이다. [저자 웹판](https://7e.systemsapproach.org/) · [저자 저장소 및 이용조건](https://github.com/SystemsApproach/7E) · [목차 원본](https://github.com/SystemsApproach/7E/blob/main/index.rst)

## 부록 C. 원본 순서에서 통합 목차로 찾기

왼쪽에서 원본의 장·강의·발표 날짜를 찾고, 오른쪽에서 먼저 읽을 연재 단원을 고른다. 2026년 11월 30일 기준이다. 단원 연결은 편집상의 제안이며, 아래의 책 절 번호는 슬라이드 번호와 별개다.

### C1. Kurose·Ross 9판의 8개 장

각 행 안에서 왼쪽 소주제와 오른쪽 단원은 같은 순서로 대응한다. 본문 끝의 정리 절도 원래 번호로 남겼다. [출판사 상세 목차](https://www.informit.com/store/computer-networking-a-top-down-approach-book-9780135429334) · [저자 제공 9판 장별 PPTX](https://gaia.cs.umass.edu/kurose_ross/ppt.php)

| 원래 장·절 | 원본 순서의 소주제 | 연재에서 찾을 곳 |
|---|---|---|
| 1.1–1.4 인터넷 | 1.1 구성·서비스·규약 / 1.2 단말·접속 매체 / 1.3 교환·망 연결 / 1.4 지연·손실·처리율 | M01 / M01·M07 / M01 / M02 |
| 1.5–1.8 | 1.5 계층·캡슐화 / 1.6 위협 / 1.7 발전사 / 1.8 정리 | M01 / M15 / M01 도입 읽기 / M01–M02 복습 |
| 2.1–2.4 응용 | 2.1 응용·프로세스 / 2.2 HTTP·캐시·HTTP/2·3 / 2.3 이메일 / 2.4 DNS | M01·M14 / M14·M13 / M14.04 / M14.01 |
| 2.5–2.7 | 2.5 스트리밍·DASH·CDN / 2.6 UDP·TCP·QUIC 소켓 / 2.7 정리 | M18 / M12·M13 / M14·M18 복습 |
| 3.1–3.5 전송 | 3.1 서비스 / 3.2 다중화 / 3.3 UDP / 3.4 신뢰 전송·GBN·SR / 3.5 TCP·RTT·수신창·연결 | M12.01 / M12.01 / M12.01 / M12.02–.03 / M12.04–.07 |
| 3.6–3.9 | 3.6 혼잡 원리 / 3.7 제어·ECN·공정성 / 3.8 전송 기능의 발전 / 3.9 정리 | M13.01 / M13.02–.05 / M13.06–.08 / M12–M13 복습 |
| 4.1–4.6 데이터 평면 | 4.1 포워딩·라우팅 / 4.2 라우터·큐 / 4.3 IPv4·NAT·IPv6 / 4.4 SDN·미들박스 / 4.5 설계 원리 / 4.6 정리 | M11 / M11.04·M13.04 / M11 / M26.06·M11.08 / M01.06 / M11 복습 |
| 5.1–5.4 제어 평면 | 5.1 개요 / 5.2 링크 상태·거리 벡터 / 5.3 OSPF / 5.4 BGP·정책·애니캐스트 | M11 / M11.05 / M11.06 / M11.07 |
| 5.5–5.8 | 5.5 SDN 제어 / 5.6 ICMP / 5.7 SNMP·NETCONF/YANG / 5.8 정리 | M26.06 / M11.09 / M11.10 / M11·M26 복습 |
| 6.1–6.4 링크·LAN | 6.1 링크 서비스 / 6.2 오류 검출·정정 / 6.3 다중 접근·DOCSIS / 6.4 Ethernet·ARP·VLAN | M10 / M10.02·M04 / M10.03 / M10.04–.07 |
| 6.5–6.8 | 6.5 MPLS·VXLAN / 6.6 데이터센터 / 6.7 웹 요청의 전 경로 / 6.8 정리 | M10.07·M26.06 / M26 / M10→M11→M12→M14 / M10 복습 |
| 7.1–7.4 무선 | 7.1 개요 / 7.2 채널·부호화·변조 / 7.3 Wi-Fi·5G RAN·스케줄링 / 7.4 5G 코어 | M08.01 / M04·M06–M07 / M08.02–.07 / M08.06 |
| 7.5–7.7 | 7.5 이동성 / 7.6 Bluetooth·위성·IoT / 7.7 정리 | M08.07 / M08.04·.09 / M08 복습 |
| 8.1–8.5 보안 | 8.1 목표 / 8.2 대칭키·공개키 / 8.3 해시·MAC·서명 / 8.4 종단 인증 / 8.5 이메일·PGP | M15.01 / M15.02 / M15.03 / M15.03–.04 / M15.08 |
| 8.6–8.10 | 8.6 TLS 1.3 / 8.7 IPsec·AH/ESP·SA·IKE / 8.8 WLAN·셀룰러 인증 / 8.9 방화벽·IDS / 8.10 정리 | M15.04 / M15.06 / M15.07 / M15.08 / M15 복습 |

### C2. Stanford CS144의 강의자료와 실습

아래 01–13은 공개된 13개 자료 제목을 찾기 위한 번호다. 한 수업일에 여러 자료가 올라올 수 있다. 실습은 강좌 자체 번호 CP0–CP7을 사용한다. [Fall 2026 강의·실습 원본](https://cs144.github.io/)

| 공개 주차 | 자료 제목과 연재 위치 |
|---|---|
| 1 | 01 수업 안내 → M01 입문 |
| 2 | 02 데이터그램·캡슐화·다중화 → M01.06·M12.01 / 03 불안정한 전달에서 얻는 신뢰성 → M12.02–.03 |
| 3 | 04 TCP I → M12.04–.05 |
| 4 | 05 TCP 세부 동작 → M12.04–.07 / 06 패킷 교환 I → M01.05·M11.04 |
| 5 | 07 혼잡 제어의 필요 → M13.01 / 08 제어 대상 → M13.01·.05 / 09 제어 방법 → M13.02–.04 |
| 7 | 10 라우팅 → M11.05–.07 / 11 가정용 네트워크 변천 I, 12 가정용 네트워크 변천 II → M10–M11 사례 |
| 9 | 13 탄력적 버퍼(Elastic Buffers) → M02.06–.07 보충 읽기 |

| 원래 실습 순서 | 실습에서 수행하는 일 → 연재 위치 |
|---|---|
| CP0–CP1 | CP0 네트워크 준비 → M01·M12 / CP1 조각 재조립 → M12.05 |
| CP2–CP3 | CP2 TCP 수신기 → M12.05·.07 / CP3 TCP 송신기 → M12.06–.07 |
| CP4–CP5 | CP4 실제 네트워크 측정 → M02.08 / CP5 네트워크 인터페이스 → M10.04–.05·M11 |
| CP6–CP7 | CP6 IP 라우터 → M11.04·.10 / CP7 여러 장치를 연결한 인터넷과 자유 과제 → M11.10·M32 |

### C3. University of Washington CSE 561의 날짜별 진도

아래 날짜는 2026년 가을 공식 일정이다. 일정표는 필독·선택 논문과 토론 슬라이드를 구별한다. 한국 시각의 확인일을 기준으로 미국 현지 11/30 수업 및 12월 항목은 예정으로 처리한다. [강의 일정·읽을거리·공개 슬라이드](https://courses.cs.washington.edu/courses/cse561/26au/)

| 날짜 | 원본 주제 | 연재 위치 |
|---|---|---|
| 9/30 | 수업 개요 | M01 |
| 10/5 | 인터넷 설계 철학·종단 간 논거 | M01.06 |
| 10/7 | 데이터센터 토폴로지·가상화 | M26.01·.06 |
| 10/12 | 평탄형 데이터센터 토폴로지 | M26.01–.03 |
| 10/14 | 광 스위칭 | M26.08 |
| 10/19 | 집단 통신·TACCL·NCCL | M28.04–.05·.09 |
| 10/21 | 기계학습 클러스터 망·RoCE·InfiniBand | M27.04–.05·M28 |
| 10/26 | 호스트 네트워크 스택 | M25 |
| 10/28 | 다중 경로 신뢰 연결 | M26.02·M27 |
| 11/2 | 글로벌 라우팅·BGP | M11.07·M26.07 |
| 11/4 | 광역망 트래픽 엔지니어링 | M26.07 |
| 11/9 | 망 관리·가용성 측정 | M26.09 |
| 11/11 | 휴강 | — |
| 11/16 | AWS 네트워크 구조의 변화 | M26 |
| 11/18 | AWS의 소프트웨어 기반 망 운영 | M26.09–.10 |
| 11/23 | AI를 활용한 물리망 운영 | M31.05 |
| 11/25 | 휴강 | — |
| 11/30 | 대규모 인터넷 운영 경험·악용 측정 | M15.08·M26.09 |
| 12/2 | 스위치 설계·인터커넥트 | M26.01·M27.08 |
| 12/7 | 실제 네트워크 설정 검증 | M26.10 |
| 12/9·12/17 | 프로젝트 발표 1·2, 12/17 최종 보고서 | M32 |

### C4. SYSU 학생 논문 발표의 주제군

강의자료 탭에는 소개와 강의 1–5가 있다. 아래는 별도 학생 발표표에 실린 **15개 주차의 논문 29편**이다. 날짜·발표자·논문 링크를 확인했다. 발표 일정만으로 발표자의 슬라이드 확보나 발표 완료 여부를 판단할 수 없으며, 12월 일정은 예정으로 읽는다. 같은 날 두 주제의 연결 단원이 다르면 각각 화살표로 표시했다. [학생 발표 일정과 원논문 링크](https://huangqy89.github.io/acn-2026/presentation-schedule/) · [강의 1–5 자료](https://huangqy89.github.io/acn-2026/lectures/)

| 주차·날짜 | 원본 순서의 학생 발표 주제 → 연재 위치 |
|---|---|
| 2 · 9/16 | CacheBlend의 검색 문맥 캐시 → M29.05 |
| 3 · 9/23 | CacheGen 캐시 압축·전송 → M29.02·.05 / MegaScale-Infer의 전문가 분리 추론 → M28.08·M29 |
| 4 · 9/30 | TimelyLLM의 물리 입출력 지연 → M22·M29.07 / Alibaba HPN 학습망 → M26–M28 |
| 5 · 10/10 | SAIL의 서버–모바일 추론 인계 → M31.07 / ResCCL 집단 통신 스케줄링 → M28 |
| 6 · 10/14 | UCCL-Tran GPU 전송 → M27 / MixNet의 광·전기 MoE 패브릭 → M26.08·M28.08 |
| 7 · 10/21 | ByteScale 장문맥 학습 통신 → M28.06 / TCCL의 PCIe 경로 → M27.06·.08 |
| 8 · 10/28 | m3 흐름 성능 추정 → M26.09·M31.02 / LLM 장애 위치 추정 → M31.05 |
| 9 · 11/4 | 토폴로지 변화와 신경망 기반 WAN 경로 최적화 → M26.07·M31.02 / AIDA 장애 원인 분석 → M31.05 |
| 10 · 11/11 | Hattrick의 트래픽 유형별 경로 제어 → M26.07·M31.02 / StarCDN → M08.09·M18.06 |
| 11 · 11/18 | 위성 항법 없는 단말 직통 → M08.09 / Earth+ 위성 영상 압축 → M16·M31.08 |
| 12 · 11/25 | DeepSpace 위성 영상 초해상도 → M16.08·M31.08 / 5G 반송파 집성 실측 → M08 |
| 13 · 12/2 | 5G vRAN 갱신 → M08.08·M31.03 / 5G 중대역 구축과 QoE → M08 |
| 14 · 12/9 | ARISE의 AR 추론 오프로딩, CoActo 협동 추론 → M31.07 |
| 15 · 12/16 | EdgeLoRA 다중 사용자 엣지 서빙 → M29·M31.07 / Totoro 엣지 연합학습 → M31.07 |
| 16 · 12/23 | NeRFHub 모바일 몰입형 서빙, 탄소를 고려한 엣지 ML → M31.07 확장 읽기 |

## 부록 D. 분야를 비교할 때 사용할 공통 표

다음 표는 서로 다른 기술을 같은 역할의 대체재로 혼동하지 않도록 만든 편집 기준이다. 실제 조합은 구현·버전·장비·요구 조건을 고정한 뒤 검증한다. 규격과 강의의 연결은 부록 A의 WRTC·MQTT5·ROS-Q·TSN·60802·NCCL·SYSU 자료를 따른다.

| 기술 | 담당하는 문제 | 비교에서 측정할 것 | 담당 단원 |
|---|---|---|---|
| H.265/HEVC | 영상의 압축 표현과 디코딩 | 비트레이트·왜곡·인코딩/디코딩 비용·재정렬 지연 | M16–17 |
| RTP/RTCP | 미디어 패킷의 순서·시각·전송 피드백 | 손실·도착 변동·시계 대응·복구 비용 | M18 |
| WebRTC | 연결 협상·경로 탐색·보안·실시간 미디어/데이터 전송의 조합 | 연결 성공률·종단 지연·손실 대응·동시 참여자 | M19 |
| TCP/QUIC | 종단 전송·흐름과 혼잡 관리 | goodput·RTT·손실 복구·스트림 간 영향 | M12–13 |
| WebSocket | 지속 연결 위 양방향 메시지 교환 | 메시지 지연·버퍼 증가·재연결·응용 프레이밍 | M14 |
| MQTT | 브로커를 경유한 토픽 기반 메시지 전달 | 구간별 전달 보장·세션 복구·중복·메시지 수명 | M20 |
| DDS/ROS 2 | 분산 데이터 교환과 QoS·로봇 실행 구조의 연결 | 데이터 도착·호환성·발견·callback 실행·신선도 | M22–23 |
| Zenoh | 키 표현식 기반 데이터 교환·조회·라우팅 | 망 배치·전달 경로·브리지·다중 호스트 성능 | M23 |
| TSN | Ethernet에서 시각 동기·큐 제어·자원 관리 등의 조합 | 설정·트래픽 가정 아래 지연 경계·손실·동기 오차 | M24 |
| RDMA | 원격 메모리 및 고성능 메시지 동작 | 등록 비용·완료 의미·CPU 사용·메시지 크기별 비용 | M27 |
| NCCL | GPU 집단 통신과 점대점 통신 연산 | collective 시간·알고리즘·토폴로지·학습 통신 비중 | M28 |
| MCP | 모델 응용과 도구/자원 제공자 사이의 상호작용 규약 | 호출·상태·권한·전송별 동작·실패 전파 | M29 |

[WebRTC 전송 규격](https://www.rfc-editor.org/rfc/rfc8835), [HEVC의 RTP 운반](https://www.rfc-editor.org/rfc/rfc7798.html), [MQTT 5.0](https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html), [ROS QoS 공식 원문](https://raw.githubusercontent.com/ros2/ros2_documentation/jazzy/source/Concepts/Intermediate/About-Quality-of-Service-Settings.rst), [TSN 구성도](https://www.ieee802.org/1/files/public/docs2026/admin-tsn-summary-0326-v01.pdf), [NCCL 공식 개요](https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/overview.html)를 정의 대조에 사용한다.

### 같은 단어가 다른 보장을 뜻하는 경우

- 신뢰성: TCP 바이트 전달, MQTT의 송수신 구간 QoS, 응용의 부작용 처리, 제어 기한 준수를 구분한다.
- 실시간: 낮은 평균 지연, 낮은 꼬리 지연, 정해진 기한 내 완료를 구분한다.
- 동기화: RF 반송파·심볼, 미디어 재생 시각, 다중 호스트 벽시계, GPU 집단 통신의 참여 조건을 구분한다.
- zero-copy: 어떤 두 버퍼 사이의 복사를 없앴는지와 버퍼 수명·소유권을 함께 적는다.
- 지원: 규격의 존재, 라이브러리 기능, 브라우저 협상, 하드웨어 가속, 현재 배포판의 기본 활성화를 구분한다.

예를 들어 로봇 관제 프로젝트는 영상 경로·센서 상태 경로·제어 실행 경로를 각각 설계하고, 각 경로의 종단 지연을 측정한다. H.265/WebRTC·MQTT·ROS 2·TSN을 후보로 놓고 각 경로의 요구에 맞게 채택 여부를 결정한다. AI 학습 프로젝트는 GPU 연결과 RDMA 전송망 위에서 NCCL 연산의 비용을 측정한다. 이 예시는 M32의 실험 설계이며 검증을 마친 구현 결과를 뜻하지 않는다.
