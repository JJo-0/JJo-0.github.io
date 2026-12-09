# 통신 008 원본·계산·번역 검증

## 원본과 이미지

Kurose & Ross, Computer Networking: A Top-Down Approach, 9e, Chapter 1 V9.0 (June 2025), 1-46–1-58. © 1996–2025 J.F. Kurose and K.W. Ross.

- [공식 배포 및 사용 안내](https://gaia.cs.umass.edu/kurose_ross/ppt.php)
- [공식 PPTX](https://gaia.cs.umass.edu/kurose_ross/ppt-9e/Chapter_1_v9.0.pptx)
- [SFU 강의 PDF export](https://www.sfu.ca/~ljilja/ENSC427/News/Kurose_Ross/Chapter_1_v9.0.pdf)
- [격리 렌더 workflow](https://github.com/JJo-0/JJo-0.github.io/actions/runs/48224512134)
- [렌더 영수증](./episode-008-render-receipt.json)

두 원본은 실제로 내려받아 이전 연재의 SHA-256과 일치함을 확인했다. PDF 실제 페이지 번호와 PPTX XML 제목/주제 키워드를 대조하고 원본 전체 프레임을 1920×1080 WebP로 렌더한 뒤 디코드를 검증했다. 13개의 Git 이미지 원본을 실제로 열어 순서, 주제, 바닥글과 내용이 보이는지 확인했다. 1-59부터 보안 로드맵. 정적 PDF export이므로 강의 음성 전사나 PPT 애니메이션 전체를 검증했다는 뜻은 아니다. 1-54의 traceroute 수치는 원본의 과거 예시이며 현재 경로를 실측한 결과가 아니다. 렌더 전용 workflow는 scratch 브랜치에만 있으며 발행 PR에 포함하지 않는다.

## 수치 검산

42개 수치 대입을 독립 수행했다. 단위·가정은 원고에 설명한다.

| 항목 | 계산값 |
|---|---:|
| burst bits | 600000 |
| burst kB | 75 |
| peak FIFO wait ms | 6 |
| drain at continuing 80 Mbps ms | 30 |
| fluid overflow kB | 25 |
| serialization ms | 0.12 |
| propagation ms | 0.2 |
| nodal delay ms | 0.94 |
| three-hop delay ms | 0.844 |
| equal-delay distance m | 2400 |
| caravan first model min | 62 |
| caravan fast first min | 7 |
| caravan fast last min | 16 |
| one-way bits in flight | 5000000 |
| M/M/1 Wq at rho 0.5 ms | 0.1 |
| M/M/1 W at rho 0.5 ms | 0.2 |
| M/M/1 Wq at rho 0.9 ms | 0.9 |
| M/M/1 W at rho 0.9 ms | 1 |
| M/M/1 Wq at rho 0.95 ms | 1.9 |
| M/M/1 W at rho 0.95 ms | 2 |
| M/M/1 Wq at rho 0.99 ms | 9.9 |
| M/M/1 W at rho 0.99 ms | 10 |
| M/D/1 queue ms at rho .95 | 0.95 |
| M/M/1 p99 ms | 9.21034037198 |
| example mean delay ms | 2.44 |
| example p95 | 10 |
| example p99 | 10 |
| deadline miss rate | 0.06 |
| observed loss | 0.004 |
| three-hop loss | 0.029701 |
| expected attempts | 1.02040816327 |
| zero-event upper confidence limit | 0.000299528359777 |
| link throughput Mbps | 100 |
| goodput Mbps | 88 |
| file time seconds | 200 |
| BDP bytes | 5000000 |
| window limited Mbps | 200 |
| equal share Mbps | 80 |
| max-min allocation total | 200 |
| Jain fairness | 0.847457627119 |
| cycle budget ms | 39 |
| remaining budget ms | 11 |

M/M/1과 M/D/1은 포아송 도착에서 서비스 시간 분포가 다르다. 수식은 정상상태·무한 큐 등 명시된 이상 모형이며 실제 산업망의 지연 상한이 아니다. 유한 버퍼의 손실 및 기한 위반과 성공 지연의 표본 집합을 구별한다. 무손실 표본의 단측 신뢰 상한은 독립 동일분포 Bernoulli 가정에 의존한다. 1-58의 공정성 예는 이상적인 배분으로 TCP가 항상 균등 배분한다는 주장이 아니다. 본문에 RFC 5136, 7679, 7680, 5481, 1812, 6349 등의 참조 링크를 제공한다. 현장 네트워크 실험은 실행하지 않았다.

## 번역 및 출판

- 원고 고정 commit: `dd99709b8f5e3b6063eb8bdd0562278dda78f340`
- 한국어 SHA-256: `4930add7880ab4cd09f726a27faadc2efe879ae760f3a191f78f03c76b5c56fa`
- 영어 SHA-256: `c3876d786b816de5036e29c046b19d057ade78bf995fac3f7ce7a55af231246e`
- 양언어의 13개 원본 번호, 36개 표시 수식, 35개 외부 링크/PDF 속성의 순서 및 내용 일치. 18개 계산 예제, 13개 확인 문제와 답, Python 이론식 검산 및 격리망 실습.
- 이전 001–007 검사를 유지하고 008의 390/1440px 양언어 원본 디코드, PDF 해당 쪽, 수식, 연재 지도·언어·Writing 링크 검사를 추가했다. CI·main·Pages 확인은 PR의 실제 결과로 기록한다.
