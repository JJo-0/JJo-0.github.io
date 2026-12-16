---
id: blog.system.alphago-2016-paper
type: System
label_ko: AlphaGo — 2016년 논문 버전
label_en: AlphaGo — The 2016 Paper Version
year: 2015
curation_status: candidate
publication_status: draft
verification_status: source_checked
source_checked_at: 2026-12-04
year_note_ko: 이 항목의 평가 사건은 2015년 10월 5–9일 Fan Hui와의 대국이다. 2016년 1월 Nature 논문, 이후 이세돌 대국, AlphaGo Zero는 서로 구분한다.
year_note_en: The evaluated event is the match against Fan Hui on 5–9 October 2015. The January 2016 Nature paper, the later Lee Sedol match, and AlphaGo Zero are distinguished.
summary_ko: 정책망·가치망, 전문가 기보를 이용한 지도학습, 자기대국 강화학습, 몬테카를로 트리 탐색을 결합한 바둑 시스템이다. 신경망과 탐색이 함께 작동하는 예다.
summary_en: A Go system combining policy and value networks, supervised learning from expert games, reinforcement learning through self-play, and Monte Carlo tree search. It illustrates neural networks working together with search.
limitations_ko: 2016년 논문 버전의 학습 데이터와 평가를 이후 AlphaGo Zero의 설정과 혼합하지 않는다. 바둑 성능만으로 현실 환경의 계획·상식 능력을 판정하지 않는다.
limitations_en: The training data and evaluation of the 2016 paper version must not be mixed with those of the later AlphaGo Zero. Go performance alone does not establish planning or commonsense ability in real-world environments.
verification_question_ko: 기보 학습·자기대국·정책망·가치망·탐색의 역할을 분리하고 정확히 어느 버전과 대국을 평가하는지 명시할 수 있는가?
verification_question_en: Can the roles of expert-game learning, self-play, policy and value networks, and search be separated, with the exact version and match identified?
relations:
  described_by: [blog.source.alphago-nature-2016, blog.source.alphago-official-history]
  applied_in: [blog.domain.games]
  performs: [blog.task.game-playing, blog.task.move-selection]
  uses_method: [blog.method.deep-learning, blog.method.reinforcement-learning, blog.method.search, blog.method.supervised-learning]
  has_architecture: [blog.architecture.hybrid-system, blog.architecture.neural-search-system]
---
# AlphaGo — 2016년 논문 버전

정책망·가치망, 전문가 기보를 이용한 지도학습, 자기대국 강화학습, 몬테카를로 트리 탐색을 결합한 바둑 시스템이다. 신경망과 탐색이 함께 작동하는 예다.
