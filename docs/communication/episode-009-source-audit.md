# 통신 009 원본·계산·번역 검증

## 원본 및 그림

Kurose & Ross, Computer Networking: A Top-Down Approach, 9e, Chapter 1 V9.0 (June 2025), 1-59–1-65. © 1996–2025 J.F. Kurose and K.W. Ross.

- [저자 배포·사용 안내](https://gaia.cs.umass.edu/kurose_ross/ppt.php)
- [공식 PPTX](https://gaia.cs.umass.edu/kurose_ross/ppt-9e/Chapter_1_v9.0.pptx)
- [SFU 강의 PDF export](https://www.sfu.ca/~ljilja/ENSC427/News/Kurose_Ross/Chapter_1_v9.0.pdf)
- [최종 격리 렌더 workflow](https://github.com/JJo-0/JJo-0.github.io/actions/runs/48240192421)
- [렌더 영수증](./episode-009-render-receipt.json)

원본 PDF와 PPTX를 실제 다운로드하여 이전 회차와 SHA-256을 대조했다. 초기 렌더 [48239421135](https://github.com/JJo-0/JJo-0.github.io/actions/runs/48239421135)는 PPTX 62번 제목 내부의 분할된 XML 텍스트 런에 공백이 삽입되어 키워드 검증에서 실패했다. PDF 키워드 확인·원본 해시·페이지/크기 검사를 그대로 두고 PPTX의 분할 텍스트 공백을 정규화하여 다시 실행했다. 최종 7장 모두 1920×1080 WebP 디코드·해시 기록 완료. 실제 저장된 이미지 59–65를 열어 원본 바닥글과 주제를 확인했다. 60/61의 내용은 동일하게 보이는 반복 슬라이드이며 모두 남겼다. 정적 export이고 음성 강의 전사 또는 애니메이션 전체 검증이 아니다. 임시 렌더 workflow는 배포 PR에 포함하지 않는다.

## 최신 표준 확인 (2026-12-09)

- [RFC 9846](https://www.rfc-editor.org/info/rfc9846/) (2026-07): TLS 1.3의 새 명세가 RFC 8446을 대체. 버전 번호는 TLS 1.3으로 유지된다.
- [RFC 5280](https://www.rfc-editor.org/info/rfc5280), [RFC 9525](https://www.rfc-editor.org/rfc/rfc9525.html): 인증 경로와 서비스 신원 검증.
- [NIST SP 800-207](https://csrc.nist.gov/pubs/sp/800/207/final): 네트워크 위치만으로 암묵적 신뢰 부여 금지.
- [NIST SP 800-38D](https://csrc.nist.gov/pubs/sp/800/38/d/final): GCM/GMAC.
- [NIST SP 800-82 Rev. 3](https://csrc.nist.gov/pubs/sp/800/82/r3/final) (2023-09): OT 최종 가이드. [Rev. 4 초안 안내](https://csrc.nist.gov/projects/operational-technology-security) (2026-09-21)는 초안으로 구분했다.
- 본문에는 RFC 5116, 9001, 2104, 2827, 4301 등 관련 규격도 연결한다.

## 수치 검산과 코드

15개 수치 대입을 독립 실행했다.

| 항목 | 결과 |
|---|---:|
| expected cost | 3000 |
| monthly downtime minutes | 4.32 |
| record bytes | 1222 |
| record overhead bytes | 22 |
| record payload fraction percent | 98.1996726678 |
| record rate bit/s | 293280 |
| ideal setup ms | 40 |
| upper age ms | 19 |
| freshness remaining margin ms | 1 |
| legitimate service utilization | 0.72 |
| remaining link budget Mbps | 25 |
| series availability | 0.998001 |
| parallel availability | 0.999999 |
| sequential processing ms | 21.5 |
| remaining deadline budget ms | 8.5 |

Python 표준 라이브러리 HMAC 고정 문자열 테스트를 실행해 동일 메시지의 태그 검증 성공 및 다른 시험 문자열의 기존 태그 검증 실패를 확인했다. 운영 데이터나 네트워크는 사용하지 않았다. 계산의 기대 비용·중단 시간·레코드 비용·RTT·시계 오차·독립 가용성은 명시한 가정의 교육용 예제다. 실제 OT 장비의 지연·안전·인증을 보장하지 않는다.

## 번역 및 출판

- 원고 고정 commit: `1d26cbb4f2bb7b04e0a35bde1343f9388361b36d`.
- 한국어 SHA-256: `1623f922148aa346d547cd50f0369ac48f1da8406f5a974da9397295c8d4753c`.
- 영어 SHA-256: `ca53e424e86e0886b53423da03ddff5176894965206b89ad475a750fe7824856`.
- 양언어 원본 번호 7개·표시 수식 20개·외부 링크/PDF 속성 24개가 동일 순서로 일치한다. 계산 예제 8개, 확인 문제 13개와 답, 로컬 코드 포함.
- 기존 001–008 검사 유지, 009의 390/1440px 양언어 원본 디코드·정확한 PDF 쪽·수식·연재 지도·언어 및 Writing 링크 검사 추가.
- 다른 정보이론 연재와 리더 업데이트를 보존한 main 위에 원고와 자산을 통합했다. PR CI, 병합, Pages는 실제 실행 결과를 별도로 기록한다.
