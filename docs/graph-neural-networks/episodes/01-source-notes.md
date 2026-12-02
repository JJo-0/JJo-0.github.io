# GNN 01 원본 시각 자료 및 해설 메모

확인일: 2026-12-02 (Asia/Seoul). Stanford PDF21–32의 12쪽을 각각 1920×1440 전체 페이지로 렌더하고 한 장씩 시각 검토했다. WebP는 PNG 렌더와 픽셀이 같은 무손실 인코딩이다. 표지/사용 안내 1쪽도 별도로 검토했다.

## 페이지별 관찰과 집필 포인트

### PDF 21 · 인쇄 번호 없음 · Stanford CS224W: Machine Learning with Graphs

검정 배경의 본강의 구간 표지. Jure Leskovec와 강의 URL을 표시한다.

표지 자체도 원본 범위에 포함한다. 1쪽의 학기·사용 안내와 구별한다.

- 이미지: `/assets/posts/graph-neural-networks-01-why-graphs/cs224w-2026-l1-21.webp` (1920×1440)
- 원본: https://web.stanford.edu/class/cs224w/slides/01-intro.pdf#page=21
- 대체 텍스트: Stanford CS224W 그래프 머신러닝 강의의 본론 시작 표지
- 원본 내 제3자 credit: 별도 표기 없음

### PDF 22 · 인쇄 21 · Why Graphs?

관계와 상호작용을 갖는 대상을 설명·분석하기 위한 일반 언어로 그래프를 소개한다.

대상의 특징과 대상 사이의 관계라는 두 종류의 정보를 분리해 설명한다. 노드·엣지 집합 정의는 Hamilton §1.1로 보충한다.

- 이미지: `/assets/posts/graph-neural-networks-01-why-graphs/cs224w-2026-l1-22.webp` (1920×1440)
- 원본: https://web.stanford.edu/class/cs224w/slides/01-intro.pdf#page=22
- 대체 텍스트: 관계와 상호작용을 표현하는 언어로 그래프를 소개하는 Why Graphs 슬라이드
- 원본 내 제3자 credit: 별도 표기 없음

### PDF 23 · 인쇄 22 · Many Types of Data are Graphs (1)

위: 비행편·공항·원인 노드의 사건 그래프, 컴퓨터 네트워크, 질병 경로. 아래: 먹이망, 입자 네트워크, 런던 지하철망.

같은 점·선 표기라도 연결의 의미가 다르다. 사건 그래프의 화살표는 ORIGIN/DESTINATION/CANCELLED BY 등의 관계 라벨을 갖는다. 모든 엣지를 인과관계라고 부르지 않는다.

- 이미지: `/assets/posts/graph-neural-networks-01-why-graphs/cs224w-2026-l1-23.webp` (1920×1440)
- 원본: https://web.stanford.edu/class/cs224w/slides/01-intro.pdf#page=23
- 대체 텍스트: 사건·컴퓨터·질병 경로·먹이망·입자·지하철 네트워크의 여섯 예시
- 원본 내 제3자 credit: SalientNetworks, Wikipedia, Pinterest, visitlondon.com

### PDF 24 · 인쇄 23 · Many Types of Data are Graphs (2)

위: 사회망, 경제망, 통신망. 아래: 인용망, 인터넷, 뉴런 연결망.

인용에서는 화살표 방향을 확인한다. 노드가 사람인지 논문인지 기관인지에 따라 특징과 예측 질문이 달라진다. 그림 속 노드 크기·색의 수치 의미는 정의돼 있지 않으므로 추측하지 않는다.

- 이미지: `/assets/posts/graph-neural-networks-01-why-graphs/cs224w-2026-l1-24.webp` (1920×1440)
- 원본: https://web.stanford.edu/class/cs224w/slides/01-intro.pdf#page=24
- 대체 텍스트: 사회·경제·통신·인용·인터넷·뉴런 네트워크를 비교한 여섯 그림
- 원본 내 제3자 credit: Medium, Science, Lumen Learning, Missoula Current News, The Conversation

### PDF 25 · 인쇄 24 · Many Types of Data are Graphs (3)

위: 영화·배우·배역·장르의 지식 그래프, 조절 네트워크, 그림 요소의 장면 계층. 아래: 메서드 호출 코드 그래프, 분자 구조와 추상 그래프, 돌고래 삼각형 메쉬.

이 장의 Scene Graphs 그림은 객체 관계 검출 예제라기보다 Sun/Wheel/Cart 등 그림 요소의 계층과 공유 부품을 보여 준다. 분자는 원자·결합, 메쉬는 정점·이웃 연결로 읽는다. 좌표와 연결은 서로 다른 데이터다.

- 이미지: `/assets/posts/graph-neural-networks-01-why-graphs/cs224w-2026-l1-25.webp` (1920×1440)
- 원본: https://web.stanford.edu/class/cs224w/slides/01-intro.pdf#page=25
- 대체 텍스트: 지식·조절·장면 계층·코드·분자·삼차원 메쉬를 그래프로 표현한 예시
- 원본 내 제3자 credit: Maximilian Nickel et al., ese.wustl.edu, math.hws.edu, ResearchGate, MDPI, Wikipedia

### PDF 26 · 인쇄 25 · Databases are Graphs!

Commerce/Finance/Clinical Trial로 라벨된 테이블 스키마와 테이블 사이 참조 관계를 나란히 보여 준다.

사각형은 테이블 스키마이며 선은 테이블 간 참조를 나타낸다. 다음 장에서 개별 행을 노드로 바꾸는 표현과 구별한다. Clinical Trial 그림은 patients/admissions 등 의료 기록 스키마를 포함하므로 임상시험 성과를 제시하는 그림으로 해석하지 않는다.

- 이미지: `/assets/posts/graph-neural-networks-01-why-graphs/cs224w-2026-l1-26.webp` (1920×1440)
- 원본: https://web.stanford.edu/class/cs224w/slides/01-intro.pdf#page=26
- 대체 텍스트: 상거래·금융·의료 데이터베이스의 테이블과 참조 관계
- 원본 내 제3자 credit: 별도 표기 없음

### PDF 27 · 인쇄 26 · Relational Deep Learning

Users, Sales, Products 테이블을 아래의 사용자–판매기록–상품 그래프로 연결한다. Sales는 Product_ID, User_ID, Session_ID, Price 등의 필드를 가진다.

개별 판매기록도 노드로 표시된다. Users–Products만의 단순 이분 그래프로 축약하면 원본이 보여 준 행 단위 표현이 사라진다. 예측 시점 이후 판매기록을 입력에 넣는 문제는 필자의 평가 주의점으로 표시한다.

- 이미지: `/assets/posts/graph-neural-networks-01-why-graphs/cs224w-2026-l1-27.webp` (1920×1440)
- 원본: https://web.stanford.edu/class/cs224w/slides/01-intro.pdf#page=27
- 대체 텍스트: 사용자·판매기록·상품 테이블을 행 단위 노드와 참조 엣지로 나타낸 Relational Deep Learning 그림
- 원본 내 제3자 credit: relbench.stanford.edu

### PDF 28 · 인쇄 27 · Graphs: Machine Learning

복잡한 영역의 관계 구조와 이를 예측에 활용하는 질문을 강조한다.

슬라이드의 성능 개선 문장은 강의의 동기다. 적절한 관계, 특징, 평가 조건에 따라 유용성이 달라진다고 풀어야 하며 GNN의 보편적 우월성이나 안전성 보장으로 쓰지 않는다.

- 이미지: `/assets/posts/graph-neural-networks-01-why-graphs/cs224w-2026-l1-28.webp` (1920×1440)
- 원본: https://web.stanford.edu/class/cs224w/slides/01-intro.pdf#page=28
- 대체 텍스트: 관계 구조를 더 나은 예측에 활용하는 질문을 강조한 슬라이드
- 원본 내 제3자 credit: 별도 표기 없음

### PDF 29 · 인쇄 28 · Today: Modern ML Toolbox

격자 이미지와 계층적 특징 추출 그림, 텍스트·음성 시퀀스와 순환 신경망 그림을 함께 보여 준다.

이미지는 규칙적인 공간 인덱스, 시퀀스는 순서를 갖는다는 비교를 읽는다. 현재 모든 딥러닝이 이 두 형식만 처리한다고 일반화하지 않는다.

- 이미지: `/assets/posts/graph-neural-networks-01-why-graphs/cs224w-2026-l1-29.webp` (1920×1440)
- 원본: https://web.stanford.edu/class/cs224w/slides/01-intro.pdf#page=29
- 대체 텍스트: 이미지 격자와 텍스트·음성 시퀀스를 기존 신경망과 연결한 비교 그림
- 원본 내 제3자 credit: 별도 표기 없음

### PDF 30 · 인쇄 29 · Modern deep learning toolbox is designed for sequences & grids

텍스트, 오디오 파형, 모나리자 이미지와 큰 빨간 설명 상자가 반복 메시지를 강조한다.

29쪽과 동일 주제를 반복하지만 원본의 전개 순서에 포함한다. 값의 배열 순서와 이웃 규칙이 데이터 의미에 포함된다는 점을 짧게 복원한다.

- 이미지: `/assets/posts/graph-neural-networks-01-why-graphs/cs224w-2026-l1-30.webp` (1920×1440)
- 원본: https://web.stanford.edu/class/cs224w/slides/01-intro.pdf#page=30
- 대체 텍스트: 텍스트·오디오 신호·이미지를 시퀀스와 격자의 예로 나란히 둔 슬라이드
- 원본 내 제3자 credit: 별도 표기 없음

### PDF 31 · 인쇄 30 · Why is Graph Deep Learning Hard?

불규칙 네트워크와 이미지 격자·텍스트 체인을 대비하고 임의 크기, 복잡한 위상, 고정 노드 순서 부재, 동적·다중모달 특징을 열거한다.

그래프에 국소 이웃이 없다는 뜻이 아니라 격자와 같은 공통 좌표·방향·고정 크기 이웃 틀이 보장되지 않는다는 뜻이다. 노드 번호를 바꾸어도 같은 대상의 예측이 바뀌지 않아야 한다는 직관을 작은 예제로 보충한다.

- 이미지: `/assets/posts/graph-neural-networks-01-why-graphs/cs224w-2026-l1-31.webp` (1920×1440)
- 원본: https://web.stanford.edu/class/cs224w/slides/01-intro.pdf#page=31
- 대체 텍스트: 불규칙 그래프와 격자·시퀀스를 비교하고 그래프 학습의 세 가지 난점을 적은 그림
- 원본 내 제3자 credit: 별도 표기 없음

### PDF 32 · 인쇄 31 · This Course: CS224W

더 넓은 종류의 자료에 적용되는 신경망을 어떻게 만들 것인지 묻는다.

01편의 관계 정보 필요성에서 02편의 구체적인 노드·엣지·특징 표현 선택으로 연결한다. 최종 GCN 식은 후속 회차로 남겨 둔다.

- 이미지: `/assets/posts/graph-neural-networks-01-why-graphs/cs224w-2026-l1-32.webp` (1920×1440)
- 원본: https://web.stanford.edu/class/cs224w/slides/01-intro.pdf#page=32
- 대체 텍스트: 그래프를 통해 더 넓은 자료에 적용되는 신경망을 묻는 강의 전환 슬라이드
- 원본 내 제3자 credit: 별도 표기 없음

## Hamilton 보충에 사용할 정확한 위치

- 2020 pre-publication draft, 141 PDF쪽. PDF9=인쇄1: 대상과 쌍 사이 상호작용을 노드·엣지로 표현하는 관점. PDF10=인쇄2 §1.1: G=(V,E), 인접행렬 A의 정의. PDF11=인쇄3 §1.1.2: 노드 특징 X의 행 순서를 A와 일치시킨다는 조건. PDF12=인쇄4의 Graph or network? 상자: 추상 자료구조와 실제 네트워크라는 용어 관습. PDF19=인쇄11 §2.1.1 식(2.1): d_u=Σ_v A[u,v].
- 첫 글은 노드 특징과 관계의 차이, 단순한 이웃 합과 차수의 연결까지만 사용하면 충분하다. 경로/삼각형에서 모든 특징이 1인 예제의 이웃 합이 차수와 같다는 계산은 이 정의와 연결할 수 있다. 실제 모델 성능이나 그래프 구별력 일반 정리로 확대하지 않는다.
- 사용 권고: 정의를 한국어로 짧게 풀고 해당 #page 링크를 붙인다. 책 전체나 그림을 공개 저장소에 복제하지 않는다. 작업용 본문/QC 이미지는 커밋 대상이 아니다.

## Annual Reviews Figure 1

- 출처: Johnson, Li, Noori, Queen, Zitnik (2024), Annual Review of Biomedical Data Science 7:345–368. DOI: https://doi.org/10.1146/annurev-biodatasci-110723-024625
- 공식 저자 PDF: https://zitniklab.hms.harvard.edu/publications/papers/graphAIMedicine24.pdf#page=5
- 파일: `/assets/posts/graph-neural-networks-01-why-graphs/annual-review-2024-figure1.webp` (1921×1218). 원 논문 PDF5/인쇄349의 Figure1 전체와 원래 캡션 영역을 직접 렌더했다. 본문과 옆의 다운로드 워터마크는 그림 영역 밖이어서 포함되지 않는다. 그림 내용을 바꾸거나 번역한 이미지가 아니다.
- 라이선스: CC BY4.0. 공식 출판 페이지와 PDF1에서 확인했다. Figure1 캡션에는 별도 제3자 credit/재사용 제한이 없다. 캡션에 저자·논문·그림번호·인쇄쪽·DOI·CC BY4.0·PDF영역 추출임을 적는다.
- (a) 이웃 노드의 메시지가 중심 u로 모인다. (b) 노드 표현과 위치 인코딩을 트랜스포머에 전달하는 개념도다. (c) 그래프가 시점에 따라 달라질 수 있다. (d) 하이퍼엣지는 두 개보다 많은 노드를 함께 묶는다. (e) 부분그래프 단위 표현을 학습하며, 선택된 부분그래프 자체가 분리된 구성요소를 포함할 수 있다.
- 01편에서는 (a)를 자세히 읽고 (b)–(e)를 후속 확장으로 짧게 소개하는 배치가 좋다. 의학 응용 리뷰의 개념도를 비전/로봇 성능 검증으로 해석하지 않는다.
- 원문 PDF5의 MPNN 설명에는 중심 노드 u와 이웃 v 표기가 섞인 부분이 있다. 식을 재사용할 때 한 표기로 정리하고 원문 그대로의 식이라고 잘못 표시하지 않는다. 01편은 직접 만든 이웃 합 예제로 충분하다.

## 실제 완료 범위와 다음 검증

- 원본 12장 및 사용 안내 표지의 개별 시각 검토: 완료.
- Stanford 원본 파일 hash와 판본 대조: 완료.
- 원본 12장 무손실 WebP와 Figure1 영역 이미지: 준비 완료.
- Hamilton 정의/특징/차수 절과 Annual Reviews GNN 절: 위에 적은 범위만 읽음.
- 2021 영상의 manual en-US 자막 212개 segment를 별도 담당자가 읽었고 네 구간의 개념적 대응을 확인했다. 음성·프레임 독립 검수는 미실시이며 [자막 확인 기록](./01-transcript-verification.md)과 [구간 지도](./01-transcript-map.json)에 구분해 남겼다.
- 원본 이미지 13개 WebP가 저장소에 복사되었고 한국어 원고에 대응한다. 한국어 원고의 원본 충실도와 계산은 독립 검토했다. 한영 최종 검사·빌드·브라우저·PR·병합·live 확인은 후속 단계다. 현재 상태는 `reviewed_publish_pending`이며 공개 URL은 미확정이다.


## 재개할 때 읽을 기록

1. [01편 명세](./01-brief.md)와 [인수인계](../HANDOFF.md): 실제 상태와 다음 작업.
2. [자산 manifest](./01-source-assets.json): 원본 URL·판본·SHA256·읽은 쪽·공개 이미지 경로·크기·credit.
3. [68쪽 coverage](../coverage/cs224w-2026-01.json): 개별 시각 검수는 1, 21–32쪽만 완료.
4. [자막 확인](./01-transcript-verification.md)과 [JSON 지도](./01-transcript-map.json): 2021 발화와 2026 PDF의 개념 대응.
5. [검산 코드](./verify-01-examples.py)와 [01편 검증 기록](./01-validation.md): 계산과 출판 전 확인을 분리.
