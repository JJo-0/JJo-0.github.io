# GNN 연재에 적용할 예시 글 분석과 인수인계 제안

검토일: 2026-12-02 (Asia/Seoul)  
검토 대상: https://jjo-0.github.io/posts/self-improving-ai-02-learning-targets/  
범위: GitHub 기본 브랜치의 MDX, 원본/보충 manifest, 연재 README, 공용 이미지·수식 컴포넌트 및 기존 브라우저 검증 스크립트를 읽었다. 공개 페이지의 웹 fetch는 DisabledError였으므로 이번 조사에서 실제 공개 렌더링을 새로 검증한 것으로 기록하지 않는다.

## 1. 실제 확인한 소스

| 파일 | 확인한 blob SHA | 역할 |
|---|---|---|
| spaceship-ui/site/content/posts/self-improving-ai-02-learning-targets.mdx | 4c52fe6b9f1dac461403683c4721ae2c9915dca7 | 02편 한국어 본문, 19,466자 |
| docs/self-improving-ai/source-assets/02/manifest.json | 955b8674bdcca16108447bb939852bd1060899a3 | NTU 본강의 6–10쪽 이미지·원전 provenance |
| docs/self-improving-ai/source-assets/02/supplementary-manifest.json | 2d79a37cfa73892a9ad975d221c57a3fcc5ef20a | CS229·Lambert·Noisy Student 보충 자료 |
| docs/self-improving-ai/README.md | 84d6ab090501fd894189491fc95ba7f3d312c266 | 연재 범위, 외부 강의 보강, 본문 편집, 발행 이력 |
| spaceship-ui/src/components/post/LearningFigure.astro | e9519ce6be91d2d3ad0239cb27253c378cd43113 | 공통 이미지·캡션·원본 링크 |
| spaceship-ui/src/components/post/Math.astro | a8ffdbd872fee1fa374add56a30381658fff69f7 | KaTeX 수식 컴포넌트 |
| spaceship-ui/scripts/browser-self-improving-audit.mjs | 7887000613c321a9625b045d25c8d500b3895ec6 | 기존 연재 이미지·수식·탐색·모바일 검사 방식 |

각 파일은 https://github.com/JJo-0/JJo-0.github.io/blob/main/ 뒤에 위 경로를 붙이면 열 수 있다. 현재 검색 결과에 표시된 코드 스냅샷 커밋은 cd6daf90afdb3c98f33ca58eb787b053194cdf7e였다. 각 기본 브랜치 파일 읽기는 개별 도구 응답의 blob SHA로 식별했으므로 모든 파일이 동일 커밋에서 원자적으로 읽혔다고 주장하지 않는다.

## 2. 예시 글에서 실제 관찰한 구성

### 본문 구조

- 서론은 직전 01편의 결과를 한 문단으로 복원하고 이번 질문으로 이어진다.
- 본강의 PDF 6, 7, 8, 9, 10쪽을 순서대로 각각 하나의 H2 절로 만든다.
- 각 절의 맨 앞에 LearningFigure로 슬라이드를 배치한다. 그 바로 아래 원본 PDF의 #page= 위치와 영상 시작 시각 링크를 연결한다.
- 그림 자체를 읽어 준다. 예: 빨간 테두리가 강조하는 상자, 좌→우 손실 합산, 교사·학생의 화살표, 이전 장과 달라진 로봇 모습 등.
- 한국어 해설은 원본의 짧은 개념을 선형대수·확률·최적화의 구체적 의미로 확장한다. 첫 등장 용어는 영어 원어를 함께 쓴다.
- 기존 원본 표기와 외부 강의 표기의 차이를 명시한다. 예: 원본의 y/hat y 역할, CS229의 J/alpha를 본문의 L/eta에 대응.
- 수식은 가정→기호→전개→작은 숫자 예제→한계 순서로 설명한다.
- 외부 강의와 논문 그림은 연결되는 개념 직후에 배치한다. 글 끝 링크 나열만으로 보충 자료를 구성하지 않는다.
- 독립적인 필자 예제는 가상 예시로 표시하며 실제 논문 성능과 구분한다.
- 끝에서는 이번 편에서 얻은 질문을 다음 03편 11쪽 자기수정으로 연결한다.
- 함께 읽을 자료는 제목·발행 정보·실제 활용 페이지나 절의 역할까지 적는다.

### 실제 이미지 및 수식 구성

LearningFigure는 9개, Math 컴포넌트는 72개다. 이는 이 글의 실제 크기를 기록한 것이며 GNN 글의 최소 이미지/수식 수를 정하는 규칙은 아니다.

| 종류 | 원전 | 본문 연결 |
|---|---|---|
| 본강의 5장 | NTU Self-Improving PDF 6–10쪽 | 각 원본 페이지별 H2 |
| 보충 강의 1장 | CS229 Midterm Review PDF 9쪽 | 최적화 갱신과 학습 목표의 차이 |
| 보충 강의 2장 | Lambert Lecture 7 PDF 14·21쪽 | 고정 교사·학생, 교차엔트로피와 KL |
| 보충 논문 1장 | Noisy Student arXiv v4 PDF 2쪽 Figure 1 | 입력·노이즈·학생 조건의 변화 |

### 원본 이미지라는 표현의 정확한 범위

예시 글의 NTU 6–10쪽은 모두 공식 PDF 화면을 그대로 복사한 것이 아니다. manifest에는 중국어를 영어로 바꾼 비공식 편집본으로 기록되어 있다. 6쪽은 이미지 생성 기반 현지화 후 대조, 7–10쪽은 PPTX 텍스트 수정과 PNG 렌더다. 8쪽은 강의 영상 및 다음 슬라이드에 근거한 합산 수식 복원 이력도 있다.

따라서 GNN 연재에서는 이미지 종류를 아래처럼 기록해야 한다.

- original_render: 공식 PDF/PPTX의 의미 수정 없는 렌더
- original_figure_crop: 논문 Figure/Table의 범위를 명시한 발췌
- translated_adaptation: 번역·편집한 비공식 파생본
- author_reproduction: 원전 수식/데이터로 직접 재현한 그림
- author_illustration: 필자의 설명용 새 그림

번역·편집본이나 직접 만든 그림을 원본이라고 기록하지 않는다. 사용자 요구의 중심은 실제 강의와 논문의 시각 자료를 따라 읽는 것이므로 장식용 생성 그림으로 원본을 대체하지 않는다.

### 실제 영상·스크립트 상태

본문은 NTU 영상 s06mSAGN4gM의 약 03:37–08:31 구간을 5개 페이지에 연결한다. source manifest에는 zh-TW manual captions를 사용했다고 기록하며, 시간은 제공 자막의 주제 경계이고 정확한 화면 전환 프레임을 측정한 것은 아니라고 구분한다.

이번 조사에서는 해당 자막 원문 파일이나 영상 화면을 새로 읽지 않았다. 본문에서 확인한 사실은 영상 구간 링크와 한국어 설명이 있다는 것이며, 원문 전체 스크립트가 본문에 실려 있다는 것은 아니다. 새 GNN 연재는 사용자의 현재 요구에 맞춰 실제 자막·발화 내용의 대응을 더 명확하게 남겨야 한다.

## 3. GNN 본문에 적용할 페이지 단위 양식

각 회차는 하나의 학습 질문으로 시작하고, 다음 묶음을 본강의의 실제 페이지 순서대로 반복한다.

1. 원본 슬라이드 이미지와 짧은 내용 캡션
2. PDF 페이지 링크, 동일 강의/동일 판본 여부가 확인된 영상 시각 링크
3. 해당 구간에서 강사가 설명한 요지를 한국어로 정리
4. 그림의 노드·엣지·화살표·축·행렬을 실제로 읽는 설명
5. 누락된 기초와 수식 유도, 차원, 적용 가정
6. 최소 수치 예제 또는 반례·경계 사례
7. 바로 필요한 보충 강의/논문 원본 그림과 추가 설명
8. 다음 슬라이드 또는 다음 회차의 질문으로 연결

공개 본문에는 필요한 짧은 발화 인용과 한국어 요약을 넣고 긴 원문 전사 전체를 복제하는 방식은 기본값으로 삼지 않는다. 원본 스크립트의 내용이 실질적으로 반영되었다는 근거는 관리 문서의 시간·출처 대응표로 남긴다. 강사가 말하지 않은 내용을 필자의 수식 유도/추론으로 표시한다.

본문에서 제작 도구, 수집 날짜, 검사 로그를 매 절 반복하지 않는다. 이런 이력은 docs에 둔다. 독자가 해석에 필요한 판본 차이·가정·실제 오류 수정은 해당 문단에서 설명한다.

## 4. 인수인계용 문서 구조 제안

아래는 초기 검토 단계의 경로 제안이다. 실제 확정된 입구와 경로는 상위 README, CURRICULUM.md, ACCESS.md를 따른다. source-assets와 reviews는 집필 시작 후 생성할 경로다.

- docs/graph-neural-networks/README.md: 모든 AI가 처음 읽을 입구, 목표, 9개 Part, 현재 완료 상태, 다음 동작
- docs/graph-neural-networks/CURRICULUM.md: 회차별 질문·원본 강의·보충 출처·선행 회차·수식/실습·다음 질문
- docs/graph-neural-networks/sources.json: 서지·판본·URL·접근 상태·실제 열람 범위·선정 이유·적용 Part
- docs/graph-neural-networks/progress.json: 현재 회차, 다음 원본 위치, 작성/검수/병합/배포 상태를 개별 필드로 기록
- docs/graph-neural-networks/coverage/01.json: 한 회차의 원본 페이지·영상 구간·본문 절·이미지·미완료 이유
- docs/graph-neural-networks/source-assets/01/manifest.json: 원본 및 파생 이미지의 provenance·해시·권리 상태
- docs/graph-neural-networks/source-assets/01/transcript-provenance.json: 실제 자막의 언어·종류·시간 구간·판본 대응
- docs/graph-neural-networks/reviews/: 숫자 검산, 내용 독립 검토, 이미지 검수, 빌드·실제 공개 확인
- docs/graph-neural-networks/ACCESS.md: 정확한 제목/DOI/판본·필요 범위·현재 대안·필요 이유
- docs/graph-neural-networks/templates/: 새 AI가 복사해서 채울 회차·검수 템플릿

임시 전체 자막·원본 다운로드·수정 가능한 원본 책 파일은 공개 Git 커밋 대상에서 분리한다. 공식 원전 URL, 해시, 실제 사용 위치, 근거가 되는 짧은 발췌 및 자체 설명은 재개 가능하도록 기록한다.

## 5. 최소 데이터 계약

### Source registry

source_id, title, authors, official_url, kind, edition_or_version, published_at, retrieved_at, pdf_url, pptx_url, video_url, chapter_or_lecture, access_status, inspection_status, inspected_scope, rights_status, rights_evidence_url, intended_episode_ids, purpose, supersedes, next_action

- published_at과 retrieved_at은 다르다.
- PDF만 확인했으면 pptx_url은 null이다.
- 사이트 목록만 확인했으면 inspection_status는 catalog_only다.
- 실제 원문 일부만 읽었으면 inspected_scope에 해당 페이지/절을 적는다.
- 최신 URL이 같은 이름으로 덮어써질 수 있으므로 파일 확보 시 SHA-256과 문서 내부 판본을 함께 기록한다.
- 아직 검증하지 않은 자료는 추천 확정 대신 candidate_unverified로 분리한다.

### Coverage unit

unit_id, source_id, pdf_page, printed_slide, slide_title, video_id, time_start_seconds, time_end_seconds, time_basis, visual_transition_checked, transcript_status, article_anchor, primary_asset_id, supplementary_source_ids, math_ids, state, unresolved_reason

- 본강의 표지/전환/참고문헌 페이지도 지정한 범위의 coverage ledger에 포함한다.
- 임의의 5장 단위나 50편 목표에 맞추려고 강의 논리를 끊지 않는다.
- 제외하는 페이지는 이유를 기록한다. 제외한 상태로 전 범위 완료라고 표시하지 않는다.
- 서로 다른 연도 영상과 PDF는 동일 강의의 시간 대응이라고 가정하지 않는다.
- 시간 미확보이면 null로 두고 강사의 발화로 귀속하지 않는다.

### Transcript provenance

video_id, video_title, lecturer, lecture_edition, canonical_url, transcript_kind, language, obtained_from, source_hash, coverage_start, coverage_end, inspected_segments, exact_quote_word_count, summary_only, slide_alignment_method, timing_uncertainty, next_missing_segment

transcript_kind는 manual_captions / auto_captions / user_supplied / own_transcription / unavailable 중 실제 상태를 사용한다. 자동 자막의 고유명사·수식은 음성·원본 자료와 대조해야 하며 대조하지 못했으면 미확인 표시한다.

### Progress

series_id, revision, last_updated_at, current_episode_id, episode_state, verified_source_units, next_source_unit, local_checks, pr_url, commit_sha, merged_sha, deployment_run_url, public_verification, blockers, next_action

episode_state만으로 전체 진행을 대체하지 말고 원문 확보/원고/이미지/수식/코드/검수/배포가 각각 어느 상태인지 둔다. previous verification은 과거 증거로 보존하고 새 리비전에 자동 승계하지 않는다.

## 6. 다음 AI의 재개 순서

1. repo의 최신 기본 브랜치·현재 PR·AGENTS.md를 읽는다.
2. GNN README와 progress를 읽고 공개 글/병합 상태와 대조한다.
3. 이번 회차의 질문·선행 개념·정확한 source version과 페이지 범위를 확정한다.
4. 이미 완료한 coverage와 실제 파일·해시를 대조하고 중복 작업을 피한다.
5. next_source_unit부터 원문을 확인한다. 누락 원본/PDF/자막은 ACCESS-REQUESTS에 구체적으로 기록한다.
6. 본강의 이미지→스크립트 요지→한국어 풀이→수식→보충 원전 순서로 작성한다.
7. 원본 주장, 강사 발화, 필자 유도, 독립 실험을 구분해 검토한다.
8. 수치 검산과 필요한 구현 검증, 이미지 가독성·수식 렌더·탐색을 확인한다.
9. 요청받은 단계까지 저장/PR/병합/배포를 진행하고 실제 관측 결과만 기록한다.
10. 다음 AI가 바로 실행할 단일 next_action과 다음 원본 위치를 기록한다.

## 7. 현재 컴포넌트 재사용 시 구현 주의

LearningFigure.astro의 필수 props는 src/alt/caption/source/credit/width/height다. label/maxWidth는 선택이다. label을 주면 보충 자료 스타일을 적용하며 너비를 최대 560px로 제한한다.

중요: 현재 원본 이미지 크게 보기 링크는 src가 /assets/posts/self-improving-ai- 로 시작할 때만 생성한다. 새 graph-neural-networks 자산 경로에서는 이 기능이 자동으로 나오지 않는다. 첫 GNN 원고 구현 때 explicit originalSrc 또는 공용 로컬 강의 이미지 정책으로 일반화할 필요가 있다. 설계 단계에서 실제 공용 컴포넌트를 바꿀 필요는 없다.

현재 Math.astro와 String.raw 형태를 유지하면 기존 KaTeX 렌더·가로 스크롤 규칙을 재사용할 수 있다. 모델별 수식을 일반 Markdown 텍스트로 임의 치환하지 않는다.

기존 브라우저 검사 코드는 390px/1440px 뷰포트, 이미지 decode/비율/원본 해시, 수식 오류, horizontal overflow, 이전·다음 링크, 출처 #page= 링크, 시리즈 순서 등을 확인한다. GNN에는 원본·자막·수식의 실제 내용 검증까지 별도 기록해야 한다. 이미지 개수만 맞추는 것은 충분한 검수가 아니다.

## 8. 권리 및 접근 기록

예시 연재에는 source_reuse_terms_status=unverified와 별도 소유자 승인 기록이 함께 존재한다. 이를 새 GNN 자료의 이용 허락으로 이전하면 안 된다. 공개 접근, 학교 계정으로 읽기 가능, PDF를 사용자로부터 받음, 블로그 전체 재배포 가능은 서로 다른 사실이다.

설계 문서 작성과 출처 보강은 지금 계속 진행할 수 있다. 자료별 실제 재사용 조건을 기록하고, 원문 미확보일 때 제목만 보고 내용이나 페이지를 만들어 넣지 않는다. 사용자가 제공할 수 있다고 한 PDF는 정확한 판본·필요한 절·대안·현재 막힌 작업을 정리해 요청하면 된다.

