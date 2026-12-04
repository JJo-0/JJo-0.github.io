# Communication 003 원본과 해설 대조

## 판본과 원본 범위

2026-12-04에 Jim Kurose와 Keith Ross의 *Computer Networking: A Top-Down Approach*, 9판, Chapter 1 “Introduction” V9.0을 확인했다. 저자 배포 목록의 판본 표기는 2025년 6월이다. 내려받은 89장 원본 PPTX의 SHA-256은 `82b5c78c1845c85f714ca8f7973f7252edae00265f75af5a12075d1b87591419`로 002에서 확인한 파일과 일치한다. 각 언어의 그림 캡션에 PPTX에서 정적으로 렌더링한 이미지라는 설명과 슬라이드 번호, 원본 PPTX와 전체 해상도 이미지 링크, © 1996–2025 J.F. Kurose and K.W. Ross. All Rights Reserved를 표기한다. [저자 공식 배포 및 사용 안내](https://gaia.cs.umass.edu/kurose_ross/ppt.php) · [Chapter 1 원본 PPTX](https://gaia.cs.umass.edu/kurose_ross/ppt-9e/Chapter_1_v9.0.pptx)

| 원본 | 프레임과 본문 대조 |
|---|---|
| 1-14 | 가정의 TV, 케이블 모뎀, 분배기와 공유 케이블, 헤드엔드. 1–6 VIDEO, 7–8 DATA, 9 CONTROL이며 파형 화살표는 VIDEO 1과 6을 가리킨다. 숫자는 예시 채널이고 DATA 두 열에 상·하향 구분이 없으므로 계산 1의 주파수 배치와 연결하지 않았다. |
| 1-15 | HFC와 헤드엔드의 CMTS, 그 뒤의 ISP. 원본에 제시된 하향 40 Mbps–1.2 Gbps, 상향 30–100 Mbps를 두 언어에 동일하게 소개했다. 광 노드, 개별 인입선과 서비스 그룹, 상향 할당은 보충 자료에서 확인했다. |
| 1-16 | 전화기, DSL 모뎀과 분리기, 전화국, DSLAM, 전화망과 ISP. 원본에 제시된 하향 24–52 Mbps, 상향 3.5–16 Mbps의 전용 범위를 집에서 접속 장비까지의 구리쌍으로 설명했다. POTS 공존 조건과 이후의 집선망을 구분했다. |

1-14에는 케이블 확대, 채널표, 두 파형·화살표와 FDM 정의의 진입 효과가 있다. 1-15는 타이밍 트리가 없는 정적 원본이다. 1-16의 두 방향 속도 행에는 진입 효과가 있다. 두 정적 렌더에서 해당 항목들은 모두 나타난다. 프레임 바닥글의 `Introduction: 1-14`, `Introduction: 1-15`, `Introduction: 1-16`을 확인했다. **다음 미해설 위치는 1-17, 가정 네트워크다.** 이어지는 대상임을 확인하고 이미지와 본문 해설은 다음 회차로 남겼다.

## 렌더와 이미지 체크섬

원본 위치를 보존한 범위 렌더 입력에서 목표 슬라이드의 XML, 관계, 사용한 마스터·레이아웃·테마·이미지·노트의 원본 바이트를 유지했다. 앞의 12개 위치는 빈 페이지로 유지해 LibreOffice의 번호 필드 재계산 이후에도 원본 순번을 맞췄다. LibreOffice Impress 26.8.0.0.alpha0로 정적 중간 PDF를 만든 뒤 Poppler 26.05.0으로 1920×1080으로 래스터화하고 Pillow 13.0.0/libwebp 1.6.0에서 품질 96, 방식 6으로 WebP를 인코딩했다. Calibri Light, Calibri, Gill Sans MT에는 Carlito를 사용했고, 도식에는 Liberation Sans·Serif, 목록 기호에는 OpenSymbol도 쓰였다. PowerPoint와 정적 렌더는 글자 모양, 줄바꿈, 진입 효과 표시에서 차이가 생길 수 있다.

경로는 `spaceship-ui/site/assets/assets/posts/communication-003-cable-fdm-and-dsl/`이다.

| 파일 | 크기 | 해상도 | SHA-256 |
|---|---:|---:|---|
| `slide-14.webp` | 109,114 bytes | 1920×1080 | `072794ab7cb472b3d242dbba7eccba97d7f51dd5cb42a296fb88553c2784b104` |
| `slide-15.webp` | 165,228 bytes | 1920×1080 | `a328fe0bfd7952ee9b6017e059b12ced89973fc31e17dfad95761cc2dbd3959a` |
| `slide-16.webp` | 156,372 bytes | 1920×1080 | `81ff59037ea2424d3eb28ad119f63a9e1d3d9cfd58da6b7ed41b079c07b26670` |

## 보강 설명의 근거

| 해설 | 확인한 1차 자료와 범위 |
|---|---|
| HFC의 광섬유와 동축 구간, 서비스 그룹 | CableLabs의 HFC 그림 2와 용어집에 헤드엔드 또는 허브에서 광 노드까지의 광 구간, 노드 이후의 동축 구간과 그룹의 공유 용량이 나온다. Cisco의 광 노드 구성 설명은 상·하향 서비스 그룹과 같은 동축 구간의 채널 집합을 구체화한다. [CableLabs 백서](https://www.cablelabs.com/tech-vision/tech-policy/informed-insights-whitepapers/driving-gigabit-speeds-from-lab-to-consumer) · [Cisco · Fiber Node Configuration for Upstream Channel Bonding](https://www.cisco.com/c/en/us/td/docs/cable/cbr/configuration/guide/b_cbr_docsis_full_book_xe17_18/m_us_channel_bonding.html) |
| CMTS 및 원격 PHY | CMTS의 사업자 측 기능과 기존 헤드엔드·허브 배치는 CableLabs 백서 용어집에 있다. 2026-02-24 기술 설명에서 분산 접속 구조와 원격 PHY 장비를 확인했다. [CableLabs 백서](https://www.cablelabs.com/tech-vision/tech-policy/informed-insights-whitepapers/driving-gigabit-speeds-from-lab-to-consumer) · [CableLabs 기술 설명](https://www.cablelabs.com/blog/docsis-technology-past-year-update) |
| FDM과 상향 할당 | DOCSIS 3.1 PHY I18(2021-01-25) §5.1, §5.2.1.1, §7.2.5, §7.4.1에서 주파수 계획, 대역 경계, 하향 OFDM·상향 OFDMA와 상향 부반송파 배정을 확인했다. DOCSIS MAC I11(2026-02-19) §6.4.4는 3.1 및 4.0의 상향 OFDMA 자원 할당을 다룬다. 배정 요청과 허가의 세부 절차는 이후 학습 범위다. [CableLabs PHY I18](https://account.cablelabs.com/server/alfresco/f00df402-7367-4f86-a35c-5c22a2bfbaed) · [CableLabs MAC I11 §6.4.4](https://account.cablelabs.com/server/alfresco/9aa1be09-9e6a-47be-b985-de7ef311bf4f#page=134) |
| DOCSIS 4.0의 설계 범위 | PHY I08(2026-09-28) §5.1에는 일부 스펙트럼에서 동시 양방향 전송을 지원하는 FDX와, 주파수 사용 범위를 넓힌 확장 FDD가 명시돼 있다. 이 규격으로 개별 망의 보급 상태나 상품 속도를 판정하지 않았다. [CableLabs PHY I08 §5.1](https://account.cablelabs.com/server/alfresco/fe65f5be-47ba-475b-8652-3dc0bf17aeea#page=35) |
| DSL의 구리쌍, POTS 분리, 집선 | TR-001(1996-05) §2에 구리쌍과 분리기, 전화망, 중앙국 또는 원격 접속 노드가 나온다. TR-127 Issue 2(2011-05) §6.1은 POTS 저역 필터와 별도 또는 통합된 DSL 측 필터 구성을 보여 준다. TR-101 Issue 2(2011-07) 그림 3은 DSLAM 뒤의 이더넷 집선 구조를 보여 준다. [TR-001 §2](https://www.broadband-forum.org/pdfs/tr-001-1-0-0.pdf#page=4) · [TR-127 §6.1](https://www.broadband-forum.org/pdfs/tr-127-2-0-0.pdf#page=33) · [TR-101 그림 3](https://www.broadband-forum.org/pdfs/tr-101-2-0-0.pdf#page=22) |
| DSL의 구현과 회선 조건 변이 | G.992.1(1999-07) §10.1.2의 주파수 분할·에코 제거 선택지 및 §6의 조건별 전송률, G.992.3(2009-04) 요약의 POTS가 없는 모드, TR-114 Issue 2(2012-11) §8.2의 여러 회선·잡음 조건을 확인했다. [G.992.1 §10.1.2](https://www.itu.int/rec/dologin_pub.asp?id=T-REC-G.992.1-199907-I%21%21PDF-E&lang=e&type=items#page=101) · [G.992.3 요약](https://www.itu.int/dms_pubrec/itu-t/rec/g/T-REC-G.992.3-200904-I%21%21SUM-HTM-E.htm) · [TR-114 §8.2](https://www.broadband-forum.org/pdfs/tr-114-2-0-0.pdf#page=52) |

## 계산과 번역 검산

| 예제 | 산술 및 기준 계층 |
|---|---|
| 1 · 보호 대역과 유효율 | 전체 83 − 20 = 63 MHz에서 보호 대역 35 − 32 = 3 MHz를 빼면 60 MHz다. 사용 폭 32 − 20 = 12 MHz와 83 − 35 = 48 MHz가 이를 채운다. PHY가 전달하는 비트 기준 효율과 그중 MAC 페이로드 비율을 한 번씩 곱하면 12 × 3.5 × 0.75 = 31.5 Mbit/s와 48 × 5 × 0.80 = 192 Mbit/s다. 폭의 비는 4이고, 페이로드 전송률 비는 192 ÷ 31.5 ≈ 6.10이다. 확인 문제의 0.60은 144 Mbit/s를 준다. |
| 2 · 파일 전송 시간 | 480 MB × 8 = 3,840 Mbit. 상향 12 Mbit/s에서 320초(5분 20초), 하향 96 Mbit/s에서 40초로, 8배 차이다. 가정한 속도는 파일 비트만 센 응용 유효율이다. 연결 설정과 서버 후처리는 시간 범위 밖이다. 파일 전체를 180초에 보내려면 3,840 ÷ 180 = 64/3 Mbit/s, 약 21.33 Mbit/s가 필요하다. |
| 3 · DSL 가입자선과 집선 | 120 Mbit/s를 활성 업로더에게 균등하게 배정하고 관측 구간 중 잔여 몫의 재배정은 없다. 네 집이면 한 집의 몫은 30 Mbit/s로, 개별 회선 18 Mbit/s가 제한한다. 열두 집이면 몫은 10 Mbit/s로, 집선 링크가 제한한다. 두 한도를 모두 같은 파일 비트 계층에서 비교했다. |

한·영 원고에서 절 아홉 개, 원본 프레임 세 개와 출처 순서, 표시 수식 여섯 개와 인라인 수식 21개, 표의 비교 항목 여섯 개, 관찰 절차 세 단계, 응답이 있는 확인 문제 네 개를 대조했다. 외부 링크는 중복을 포함해 각 21개로 URL과 순서가 같다. 두 글은 동일한 가정과 수치, 한계를 제시하고 각각 같은 언어의 002로 연결한다.

- 한국어 원고 SHA-256 `237468d73358d568aa3b28c2f28f562f1ebee6fb649ce43f907dc76cbca8d174`. [GitHub 고정 원본](https://github.com/JJo-0/JJo-0.github.io/blob/ed1247435e8da2bae96d0593f9a89519f88a15d4/spaceship-ui/site/content/posts/communication-003-cable-fdm-and-dsl.mdx)
- 영어 원고 SHA-256 `1df1a6a94a8e5556955e4d6e92b580dbd7dfe5100ab0c25024a60d9d9c1081dc`.
