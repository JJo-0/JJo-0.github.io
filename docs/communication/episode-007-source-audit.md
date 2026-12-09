# 통신 007 원본·계산·번역 검증

## 원본과 이미지

Kurose & Ross, Computer Networking: A Top-Down Approach, 9e, Chapter 1 V9.0 (June 2025), 1-33–1-45. © 1996–2025 J.F. Kurose and K.W. Ross.

- [공식 배포 및 사용 안내](https://gaia.cs.umass.edu/kurose_ross/ppt.php)
- [공식 PPTX](https://gaia.cs.umass.edu/kurose_ross/ppt-9e/Chapter_1_v9.0.pptx)
- [SFU 강의 PDF export](https://www.sfu.ca/~ljilja/ENSC427/News/Kurose_Ross/Chapter_1_v9.0.pdf)
- [격리 렌더 workflow](https://github.com/JJo-0/JJo-0.github.io/actions/runs/48218451558)
- [렌더 영수증](./episode-007-render-receipt.json)

PDF/PPTX는 실제 내려받아 SHA-256이 005/006 기록과 일치함을 확인했다. PPTX XML과 PDF의 주제 키워드, 960×540pt 페이지 크기, 1920×1080 WebP 디코드 및 각 이미지의 해시를 렌더 단계에서 확인했다. 33~45의 13개 원본 Git 이미지를 실제로 열어 그림과 바닥글 순서를 확인했다. 1-46은 성능 로드맵이다. 정적 export이며 강의 영상 발화 또는 애니메이션의 검증은 아니다. 렌더 전용 workflow는 scratch 브랜치에 남기며 게시글 PR에 포함하지 않는다.

## 검산

독립 수치 대입 26개. 모두 명시한 이상 모형에서 계산한 값이다.

| 항목 | 결과 |
|---|---:|
| reserved circuits | 10 |
| path capacity | 1 |
| transfer s | 0.845 |
| usable MHz | 37 |
| per FDM Mbps | 18.5 |
| TDM average Mbps | 100 |
| TDM slot bytes | 12500 |
| binomial tail | 0.000424297595451 |
| binomial mean | 3.5 |
| binomial variance | 3.15 |
| mean Mbps | 350 |
| instant excess Mbps | 0.0536847603822 |
| common trigger ratio | 235.683635901 |
| burst bits | 4000000 |
| queue wait ms | 4 |
| full mesh 1000 | 499500 |
| full mesh 10000 | 49995000 |
| two-upstream topology | 2010 |
| independent failures | 0.0001 |
| IXP pairwise 100 | 4950 |
| regional utilization | 0.4 |
| peak excess Gbps | 15 |
| CDN origin Gbps | 4 |
| propagation difference ms | 39 |
| average cache delay ms | 20.3 |
| path rate | 500 |

슬라이드 1-35의 35명, 독립 Bernoulli(0.1), 1 Gbit/s와 100 Mbit/s 기준에서 X>10의 이항 꼬리 확률은 0.00042429759545로 엄격히 0.0004보다 크다. 원본의 그림을 수정하지 않고 해설에서 반올림과 엄격 상한을 구별한다. 공통 트리거의 예는 같은 주변분포/평균으로도 상관성에 따라 과부하 확률이 달라짐을 보인다. 초과 부하 확률과 실제 패킷 손실률은 다른 값이다.

ISP 관계 및 CDN 수치는 교육용 모형이며 실제 계약·토폴로지·트래픽·현장 지연의 측정값이 아니다. RFC 7947(IXP route server), RFC 9234(BGP 관계와 route leak), PeeringDB 공식 설명을 확인했고 표준·공개 도구 링크를 양언어에 제공한다. 원본 기업명은 역사적/교육적 예시이며 최신 Tier-1 사업자 순위로 해석하지 않는다.

## 번역 및 출판 검증

- 원고 고정 commit: `3164d76ae4cab303b265c959f38a591270f69dd1`
- 한국어 SHA-256: `d32bdb4712ce6894802ffb82b345f387a04e91a8e1cc20feaf7551214baed3e9`
- 영어 SHA-256: `ab96887d479455a7c848bf71a7d13c74ca9a3570e9b26ed28c90c871e4656237`
- 13개 원본 번호, 28개 표시 수식, 41개 외부 링크/PDF 속성의 순서 및 내용 일치. 계산 예제 15개, 확인 문제 12개, 재현 가능한 Python 이항분포 계산과 읽기 중심 공개 자료 실습.
- 기존 001–006 회귀검사 유지, 007의 양언어 390/1440px, 전체 이미지 디코드, 정확한 PDF 쪽, 수식·연재 지도·Writing 링크 검사 추가. CI/병합/배포 완료는 실제 결과로만 표시한다.
