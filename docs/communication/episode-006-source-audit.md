# 통신 006 원본·계산·번역 검증

## 원본과 이미지

Kurose & Ross, Computer Networking: A Top-Down Approach, 9e, Chapter 1 V9.0 (June 2025), 1-22–1-32. © 1996–2025 J.F. Kurose and K.W. Ross.

- [저자 배포 및 사용 안내](https://gaia.cs.umass.edu/kurose_ross/ppt.php)
- [공식 PPTX](https://gaia.cs.umass.edu/kurose_ross/ppt-9e/Chapter_1_v9.0.pptx)
- [SFU 강의 PDF 내보내기](https://www.sfu.ca/~ljilja/ENSC427/News/Kurose_Ross/Chapter_1_v9.0.pdf)
- [원본 렌더 workflow](https://github.com/JJo-0/JJo-0.github.io/actions/runs/47977051859)
- [렌더 영수증](./episode-006-render-receipt.json): PDF/PPTX SHA-256, 슬라이드별 WebP SHA-256 및 바이트 수.

PDF SHA-256: `aa4b0197dc0e7987812413e4e698fe922c0130b6c06d5fb279798e54dd67cd68`. PPTX SHA-256: `82b5c78c1845c85f714ca8f7973f7252edae00265f75af5a12075d1b87591419`. 두 파일을 렌더 실행 환경에서 실제 다운로드하여 기존 005와 동일한 판본임을 확인했다. PPTX XML 제목/주제와 PDF 페이지를 대조하고 22–32페이지 전체를 1920×1080 WebP로 렌더했다. 11개 Git 이미지 blob을 시각적으로 확인하였다. 별도 제작 그림으로 대체하거나 원본의 일부를 자르지 않았다. 지도 등 제3자 자료는 원본 전체 프레임 내에서 유지하며 독립 라이선스를 주장하지 않는다.

렌더용 임시 workflow는 격리 브랜치에만 존재하며 게시글 PR에는 포함하지 않는다. PDF는 PPTX의 정적 export이므로 슬라이드 애니메이션/강의자 발화 전체를 검증했다는 의미가 아니다.

## 계산 검산

독립 수치 대입 19개를 실행했다. 거리·속도·단위 및 유체 모델의 가정은 본문과 함께 읽어야 한다.

| 항목 | 계산값 |
|---|---:|
| copper us | 0.4975124378 |
| 1500 B 1G us | 12 |
| fiber m/s | 204081632.7 |
| fiber loss dB | 6.4 |
| fiber margin dB | 4.6 |
| 5 vs 2.4 GHz dB | 6.375175252 |
| GEO one-way ms | 238.5733333 |
| first packet ms | 0.96 |
| fifth packet ms | 3.36 |
| peak bits | 400000 |
| wait ms | 4 |
| drain ms | 10 |
| mean Mbps | 72 |
| fill ms | 12 |
| drop bytes | 20000 |
| 1MB backlog ms | 80 |
| excess MAC bit-times/s | 308480 |
| fill seconds | 2.593360996 |
| two equal links 3 packets ms | 0.48 |

카메라 예제는 005와 같은 Ethernet MAC 타임슬롯 모델을 사용한다. 프리앰블/IFG를 바이트 시간으로 회계 처리하므로 실제 NIC의 메모리 바이트와 직접 동일시하지 않는다. 계산은 모델 검산이며 현장 측정 또는 성능 보장을 주장하지 않는다.

## 번역 및 정합

- 원고 고정 commit: `c75e4f7308235fa03def3c1c7511a15b5b6574ae`.
- 한국어 SHA-256: `8e6041877c86de787b46548fccd15358e2ace792d73ad58b3444dcce1aee5e22`.
- 영어 SHA-256: `89dec8523a5b116ebb34f24ec96d24a876d07630cf1729dc7902814a9155471e`.
- 원본 11장, 표시 수식 21개, 외부 링크/PDF 속성 41개가 양언어 동일 순서로 일치한다. 계산 예제 9개와 확인 문제 9개를 제공한다.
- 영어 등록, 1단계 연재 지도 006, 분류 및 기존 브라우저 감사 등록. 공개 사이트 CI/Pages 성공은 PR 및 workflow 결과를 별도 확인한다.
