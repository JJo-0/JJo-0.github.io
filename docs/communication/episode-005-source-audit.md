# 통신 005 — 원본·계산·한영 검증 기록

2026-12-08. 원고 원본 커밋: `d003bbf8f563e57f2a38d7ef088298d4b6aca1d3`.

## 1. 원본 대조

- Jim Kurose, Keith Ross, Computer Networking: A Top-Down Approach, 9e, Ch. 1 V9.0 (2025-06), 슬라이드 1-21.
- 공식 PPTX: https://gaia.cs.umass.edu/kurose_ross/ppt-9e/Chapter_1_v9.0.pptx
- PPTX SHA-256: `82b5c78c1845c85f714ca8f7973f7252edae00265f75af5a12075d1b87591419`
- SFU 공개 PDF(저자 공식 PDF가 아닌 대학 호스팅 정적 export): https://www.sfu.ca/~ljilja/ENSC427/News/Kurose_Ross/Chapter_1_v9.0.pdf#page=21
- PDF SHA-256: `aa4b0197dc0e7987812413e4e698fe922c0130b6c06d5fb279798e54dd67cd68` (89 pages; page 21 960×540 pt).
- PPTX XML과 PDF 21페이지의 제목, 응용 메시지 분할, L bits, R bits/sec, L/R 식, 바닥글 일치 확인. 다음 22~24페이지 physical media, 25페이지 network core roadmap도 텍스트 대조.
- PyMuPDF 2배 전체 페이지 rasterization, Pillow WebP quality 94 / method 6, 1920×1080, 136,830 bytes, SHA-256 `0eee446073ec1fa42098acd8389f36096c9bd64540906a3a0fc217ae48d34ba4`. 960×540 미리보기 육안 확인. 크롭·내용 편집 없음.
- Git blob: `dc7b47c4249db1b15304eef3bd32ecbee6eebda5`.
- 사용 안내 https://gaia.cs.umass.edu/kurose_ross/ppt.php — 원저자와 저작권 고지 보존. 원본 그림은 repo 라이선스로 재라이선스하지 않음.
- 8판 영상/영상 노트는 별도 보충 링크이며 9판 그림 번호의 근거가 아님.

## 2. 수치 검산 (교육용 모델, 실측 아님)

| 항목 | 값 |
|---|---:|
| 1500 B / 100 Mbit/s | 120 μs |
| 100 km / 2e8 m/s | 0.5 ms |
| 동일 패킷 1개/2개/3개 마지막 도착 | 0.62 / 0.74 / 0.86 ms |
| UDP payload ceiling, IPv4 options 없음 | 1500−20−8 = 1472 B |
| 100000 B / 1472 B, ceil | 68 datagrams; 67 full, last 1376 B |
| IPv4/UDP header sum | 68×28 = 1904 B |
| IP packet sum | 101904 B |
| MAC frame sum, 18 B/frame | 103128 B |
| Preamble/SFD 8 + IFG 12 byte-times per frame | 104488 byte-times total |
| Repeated batch slot at 100 Mbit/s | 8.35904 ms |
| Ideal repeated application rate | 95.7047699257 Mbit/s |
| 4 cameras × 30 fps × 104488 B-times × 8 | 100.30848 Mbit/s |
| 5 ms slot minimum rate | 167.1808 Mbit/s |

Ethernet 모델은 untagged full-duplex, 모든 패킷이 준비된 고정 크기 영상, 손실/경쟁/기타 캡슐화 없음, 마지막 IFG 포함 반복 슬롯 기준. 마지막 프레임 직렬화 완료와 슬롯 완료는 96/R 차이. RFC 894 정오표(1500 B 최대값), RFC 791/768/8200/8085/8899, RFC 9293, RFC 5136, IEEE 802.3 위원회와 개념 문서 링크 제공. UDP 앱의 명시적 chunking과 IP 단편화 구별. 이후 M11, M12, M22에서 심화.

## 3. 한영 구조

- 한국어 SHA-256 `0c780ea2971de5d49e1e537d9e89087e68f3c44a7287585abce3b2b6450fffd2`
- 영어 SHA-256 `792d5a05e305a9bb79c59c49e4418ea37cbc103448f61aa5270b17bf2bc12771`
- 표시 수식 12개가 순서·TeX 문자열까지 일치함을 원격 저장소 원고로 확인. 원본 1장, 계층 비교표/전송률 비교표/지연 비교표, 5개 확인 문제와 답, 실습 절 포함.
- 이전 004의 manifest sourceSha256을 같은 함수로 재계산해 일치 확인. 새 sourceCommit은 실제 원고 커밋.
- 브라우저 검증은 390px와 1440px, 한영 페이지, 슬라이드 치수/출처/수식/오버플로우/시리즈 링크를 기존 검사에 추가. 실제 성공 여부는 CI 로그와 공개 주소 검증에서 판정한다.
