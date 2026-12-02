# 원문·접근 요청 목록

2026-12-02 기준. **첫 단원에 필요한 원본·자막 확보를 완료했으며, 지금 반드시 구매하거나 업로드해야 하는 PDF는 없다.** 요청이 필요할 때는 아래의 정확한 자료와 읽을 범위를 제시한다. 계정 비밀번호나 세션 쿠키를 요청하지 않는다.

## 우선순위별 확보 목록

| 우선순위 | 필요한 자료 | 사용할 위치·이유 | 현재 상태와 대체 자료 |
|---|---|---|---|
| 01편 확보 완료 | CS224W 2021 Lecture1.1의 manual en-US 자막 | 실제 강사 설명을 원본 슬라이드와 연결 | 212개 segment 읽음·네 구간의 개념 대응 확인. [확인 기록](./episodes/01-transcript-verification.md). 독립 음성/프레임 검수는 별도이며 사용자 업로드 요청 불필요 |
| 선택 | Stanford CS224W Fall2026의 공유 가능한 transcript/lecture notes | 최신 슬라이드의 실제2026 발화가 필요할 때 | 영상은 Canvas 수강생용. 공개2021 영상을 연도 표시해서 보완 가능 |
| PartV 전 선택 | *Graph Neural Networks: Foundations, Frontiers, and Applications* (2022), 표현력 pp63–98, scalability pp99–119, robustness pp149–176의 필요한 장 | 유료 참고서의 정리·그림과 공개 원논문의 비교 | 출판사 목차 확인. 정확한 챕터 PDF 요청 시 DOI·장 제목 재확인. 공개 R04/R05/R08·원논문 우선 |
| PartIII/IV 전 선택 | *Unfolding graph convolutional networks: Architectures, use cases, and trends*, DOI [10.1016/j.asoc.2026.115122](https://doi.org/10.1016/j.asoc.2026.115122) | 최신 GCN 리뷰의 taxonomy·그림·근거 비교 | 서지만 확인, 출판사 직접 접근403. 기존 R02/R03과 GCN 원논문으로 진행 가능 |
| PartIV/VII 전 선택 | *How attention is applied to graph neural networks: A comprehensive survey*, DOI [10.1016/j.cosrev.2026.100966](https://doi.org/10.1016/j.cosrev.2026.100966) | Attention 분류와 본문 그림을 비교 | 기관접근/구매 안내. R10 공개 preprint와 GAT·GraphGPS로 진행 가능 |
| PartIX 전 선택 | *Large language models meet graph neural networks: A survey*, DOI [10.1016/j.neucom.2026.135372](https://doi.org/10.1016/j.neucom.2026.135372) | LLM/GNN 결합 분류와 GraphRAG 보충 | 온라인2026-10-10/배정호2027-01 구분. 본문 미확보, R12와 공식 강의 우선 |
| PartIX 전 선택 | KDD2025 *Graph Foundation Models: Challenges, Methods, and Open Questions*, DOI [10.1145/3711896.3736568](https://doi.org/10.1145/3711896.3736568), pp6184–6194 | 출판판의 고유 문장·그림·페이지를 정확히 비교할 때 | Undermind에 PDF없음. 공개 확장판 R12와 별도 자료로 취급 |
| 필요할 때만 | Springer2025·Wiley2026 신간의 해당 장 | 해당 장에 기존 공개자료에 없는 설명/사례가 있는지 검토 | 서지·목차만 확인. 아직 구매·필독 우선순위로 선정하지 않음 |

업로드를 받으면 `source_id`, 실제 표지·판본, 전체 PDF 쪽수, SHA256, 읽은 절·그림·식, 사용한 회차를 등록한다. 대화에 파일이 있었다는 기억만 남기지 않는다. 접근 가능한 비공개 파일의 식별자는 해당 비공개 작업 기록에 두고, 공개 저장소에는 영구 DOI/저자 URL와 사용 범위를 남긴다.

## 접근 문제의 성격

- Stanford18/19 슬라이드는 공식 링크가 있지만 현재404이다. 유료 권한의 문제가 아니며 다음 집필 시 공식 서버를 재확인한다. 45편은 확인된 Télécom L6로 진행한다.
- Oxford 내부 자료는 학교 로그인, Cambridge2025–26는 새 공개 자료/녹화 없음으로 관찰했다. GDL 교재 사이트의 별도 공개 PDF를 사용하면 되지만 같은 최신 학기 판본이라고 쓰지 않는다.
- PDF fetch timeout은 유료벽을 의미하지 않는다. PMLR 공개 PDF는 공식 링크·기관/저자 공개본에서 다시 확보한다.
- **Undermind**는 조사 중 무료 사용 한도에 도달했다. 새 검색·`read_pdfs` 재개 안내 시각은 **2026-12-02 16:00 KST (07:00 UTC)**였다. 현재 보고서는 이미 성공한 metadata/semantic search와 별도 공식 웹 읽기를 구분한다. 새 세션에서는 시각 경과만 믿지 말고 기존 검색 상태와 도구 응답을 확인한다.

## 원문을 받았을 때 요청 문장 양식

“`<정확한 제목/DOI/판본>`의 `<절·그림·페이지>`를 `<NN편의 구체적 설명>`에 사용하려고 합니다. 현재 `<실제 실패 경로>`에서 본문을 확보하지 못했고, 공개 `<대체자료>`로 기본 설명은 진행 중입니다. 공유 가능한 PDF 또는 해당 페이지를 주시면 원문과 대조해 보충하겠습니다.”
