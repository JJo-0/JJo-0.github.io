# 그래프 신경망 02 원본 대조와 계산

기준일 2026-12-12 KST. 2026년 9월 22일 CS224W 첫 강의 PDF 33–39쪽을 일곱 본문 절에 순서대로 배정했다. PDF 1쪽의 사용 문구와 공식 강의 URL을 확인했다. 33쪽은 인쇄 번호가 없는 구간 표지이고, 34–39쪽의 인쇄 번호는 33–38번이다. 아래 배정은 한영 원고와 같으며, 원해상도 WebP 7개의 경로·크기·해시는 [자산 기록](02-source-assets.json)에 있다. [공식 강의](https://web.stanford.edu/class/cs224w/) · [원본 PDF](https://web.stanford.edu/class/cs224w/slides/01-intro.pdf#page=33)

| PDF / 인쇄 | 눈으로 확인한 것 | 본문 설명 |
| --- | --- | --- |
| 33 / 없음 | Choice of Graph Representation 절 표지 | 01편의 계산에서 노드와 엣지의 선택으로 넘어간다. |
| 34 / 33 | 배우·사람·단백질의 세 그림과 공통 4노드·4엣지 구조 | 세 개 삼각형의 대응과 엣지 라벨이 답을 바꾸는 이유를 읽는다. |
| 35 / 34 | G=(V,E,R,T), 엣지의 출발·관계·도착 | 노드 식별자·유형·특징, 엣지 유형·특징을 구분한다. |
| 36 / 35 | 생의학·학술 그래프와 관계 라벨 | TREATS·CAUSES, pubWhere·hasAuthor·pubYear의 경로를 각각 읽는다. |
| 37 / 36 | 노드와 엣지를 질문에 맞춰 고른다는 설명 | 관절·사람과 상자·로봇과 작업대로 다른 질문을 모델링한다. |
| 38 / 37 | 무향 예의 루프·평행 엣지와 유향 예의 양방향·단방향 | 세 논문의 인용 그래프에서 행·열 방향, 이웃 합과 행 재배열을 계산한다. |
| 39 / 38 | 이분 그래프와 접은 그래프 | 배우–영화 출연표 두 개가 같은 배우 투영으로 접히는 반례를 계산한다. |

## 보충 자료

- Hamilton의 2020년 공개 초안에서 PDF 10–11쪽, §1.1.1–1.1.2의 인접 행렬, 유형별 연결과 특징 행의 순서를 확인했다. [공개 원문 PDF](https://www.cs.mcgill.ca/~wlh/grl_book/files/GRL_Book.pdf#page=10)
- Télécom Paris의 2025년 10월 3일 1강 PDF 23–25쪽, 인쇄 15–17번의 유향, 가중, 이분 그래프 정의를 확인했다. [강의 PDF](https://jhonygiraldo.github.io/assets/pdf/Lecture-01-Introduction-to-Machine-Learning-on-Graphs.pdf#page=23)
- Battaglia 외의 공개 원문 PDF 14쪽, §4.1.2는 입력에 명시된 연결과 관측에서 추론하거나 가정하는 연결을 구분한다. [원문 PDF](https://arxiv.org/pdf/1806.01261#page=14)
- 2026년 수업의 녹화는 공식 일정에서 Canvas용으로 안내한다. 공개된 2021년의 Lecture 1.3은 보충 시청으로 연결했다. 현재 Cloud에서 YouTube 자동 다운로드 요청은 HTTP 403으로 차단되어 이번 편에서는 개별 발화나 시각을 인용하지 않았다. [2021년 Lecture 1.3](https://www.youtube.com/watch?v=P-m1Qv6-8cI)

한영 원고의 Python 예제는 같은 입력과 코드로 실행된다. 인용 행렬의 출발 방향과 도착 방향의 합, 순서 변경, 출연표 투영의 비유일성을 독립된 단언문으로 확인한다. 원고와 자료를 준비했으며 배포 상태는 별도 공개 기록에서 갱신한다. 다음 원본 범위는 PDF 40–68쪽의 예측 단위와 사례다. [다음 원본 PDF](https://web.stanford.edu/class/cs224w/slides/01-intro.pdf#page=40)
