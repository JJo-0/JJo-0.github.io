# AI의 혜택·위험·영향받는 사람 — 문헌 검토 지도

기준일: **2026-12-04 KST**. 구현: PR [#264](https://github.com/JJo-0/JJo-0.github.io/pull/264)의 검토 초안. **6개 영향 영역, 26개 세부 주제**다. 프로그램의 개인 선정이나 확률·심각도 평가를 대신하지 않는다.

## 1. 무엇을 함께 기록하는가

한 시스템에 도메인·과업·방법만 붙이면 사용 맥락이 사라진다. 이번 확장은 어느 사람에게 어떤 편익이 가능한지, 다른 사람에게 어떤 위험이 생기는지, 어떤 근거와 사용 조건으로 판단해야 하는지를 별도 관계로 기록한다. 아래 여섯 묶음은 블로그의 탐색을 위한 편집적 분류다. 배타적이거나 완결된 공식 표준으로 주장하지 않는다.

능력 평가, 혜택, 위험, 사람의 판단은 서로 다른 기록이다. 잘하는 시스템이 언제나 안전한 것은 아니며, 잠재적 편익이 권리 침해나 필수 안전 조건을 자동으로 상쇄하지도 않는다. 이 지도는 순편익을 임의의 단일 점수로 계산하지 않는다.

| 축 | 저장되는 내용 | 읽을 때의 질문 |
|---|---|---|
| 영향 영역 | `impact_area` | 어떤 생활·사회 맥락에서 볼 것인가? |
| 혜택 | `has_potential_benefit` | 누구에게 어떤 개선이 가능한가? |
| 위험 유형 | `has_risk` | 어떤 손해·통제·권리 문제를 검토하는가? |
| 영향받는 사람 | `affects` | 혜택을 얻는 사람과 위험을 부담하는 사람이 같은가? |
| 근거 | 혜택·위험 각각의 출처와 읽은 범위 | 실험, 관측, 시나리오, 지침 중 무엇인가? |
| 사용 조건·후속 질문 | 한영 텍스트 | 어느 비교·개입·복구·권리구제 조건을 확인할 것인가? |

`risk`는 피해·사회적 쟁점·원인을 포함한 탐색어다. 모든 태그를 엄밀한 인과 메커니즘이라고 부르지 않으며, 실제 위험이 발생하는 경로는 각 카드의 문장에 따로 쓴다.

분류 설계의 비교 문헌으로 [The AI risk repository, Patterns, 2026-03-30](https://pmc.ncbi.nlm.nih.gov/articles/PMC13161690/)의 초록·도입부를 확인했다. 이 문헌은 인과 축과 위험 영역을 구별한다. 블로그의 6개 묶음과 20개 위험 유형은 그 논문의 공식 분류를 그대로 옮긴 것이 아니다.

## 2. 근거 상태와 범위

혜택과 위험에는 별도 상태를 쓴다. `experimental`은 제한된 실험의 결과이고 `reported`는 보고된 활용, `potential`은 활용 가능성이다. 위험의 `documented`, `modelled`, `prospective`, `policy_concern` 역시 관측, 모형, 전망, 정책 우려를 구별한다. `mixed`의 서로 다른 근거는 범위 설명에서 나누어 읽는다. 상태는 증거를 분류하는 표지이며 심각도 순위가 아니다.

자율 살상·은밀한 조작·미래 통제 상실 자체에는 억지로 대칭적인 혜택을 만들지 않았다. `not_claimed`는 근거 없는 혜택 태그를 금지하며, 방어·교육·각 사용 분야의 자율성 효용은 별도 맥락에서 평가한다.

다음 추론은 자동으로 하지 않는다.

- 과업의 AI 노출 → 실제 해고 또는 실업 확률.
- 생산성 증가 → 임금·노동자 자율성·일의 질 향상.
- 모델 정확도 → 환자 건강 결과의 개선.
- 기록된 사고 건수 → 주행거리·운행 조건을 보정한 안전 순위.
- 사이버 대회 성과 → 실제 모든 시스템에서의 방어 우위.
- 도구 사용 중 수행 → 도구 없이 유지되는 학습.
- 빠른 기상 예보 → 경보 전달·대피·재난 피해 감소.
- 단위 추론 비용 감소 → 전력·물·배출의 총량 감소.
- 가설·구조 예측 → 독립 재현·치료 효과·실제 발견.
- 현재 에이전트의 실행 오류 → 미래의 광범위한 인간 통제 상실.

## 3. 주제별 검토 지도

### 생명·안전 · Life and safety

| 검토 주제 | 혜택의 범위 | 위험·문제 | 근거 상태와 출처 |
|---|---|---|---|
| [자율 무기와 무력 사용](../ontology/impacts/blog.impact.autonomous-weapons.md) | 직접 살상 자동화의 순혜택은 이 항목에서 주장하지 않는다. | 민간인 피해, 예측 불가능한 무력 사용, 긴장 확대와 책임 공백에 대한 우려. | 혜택: 혜택 주장 없음 / 위험: 정책적 우려 · [S14](https://www.icrc.org/en/statement/autonomous-weapons-icrc-warns-states-must-act-now-preserve-meaningful-human-control-over-use-of-force) |
| [식수·하수도와 공중 안전](../ontology/impacts/blog.impact.drinking-water.md) | 수질 관측, 설비 운영, 계획과 비상 대응 지원의 잠재적 활용. | 오작동에 따른 잘못된 판단·서비스 중단 및 운영정보 결합에 따른 보안 노출. | 혜택: 잠재적 활용 / 위험: 잠재적 위험 · [S05](https://www.epa.gov/system/files/documents/2024-08/epa-guidance-on-improving-cybersecurity-at-drinking-water-and-wastewater-systems-1.pdf) · [S06](https://content.govdelivery.com/accounts/USEPAOGWDW/bulletins/41a983a) |
| [자동화 운전과 이동 안전](../ontology/impacts/blog.impact.automated-mobility.md) | 교통 안전과 이동 접근성을 개선할 잠재력. | 충돌 피해, 운행 조건의 한계와 운전자 역할의 오해. | 혜택: 잠재적 활용 / 위험: 보고된 피해·실패 · [S20](https://www.nhtsa.gov/automated-vehicle-safety/resources) · [S21](https://www.nhtsa.gov/laws-regulations/standing-general-order-crash-reporting) |
| [의료·보건과 환자 안전](../ontology/impacts/blog.impact.clinical-health.md) | 진료 지원, 문서 업무, 교육과 의약 연구를 지원할 잠재력. | 부정확하거나 편향된 결과, 자동화 편향, 개인정보 침해와 접근 격차. | 혜택: 잠재적 활용 / 위험: 정책적 우려 · [S31](https://www.who.int/news/item/18-01-2024-who-releases-ai-ethics-and-governance-guidance-for-large-multi-modal-models) |
| [전력·에너지 기반시설](../ontology/impacts/blog.impact.energy-infrastructure.md) | 상태 파악, 예측 정비, 모델링과 운영 의사결정 지원의 잠재력. | 잘못된 제어·외부 조작·과도한 의존과 구성요소 문제에 따른 설비·서비스 장애. | 혜택: 잠재적 활용 / 위험: 잠재적 위험 · [S04](https://www.energy.gov/sites/default/files/2024-04/DOE%20CESER_EO14110-AI%20Report%20Summary_4-26-24.pdf) |
| [산업·협업 로봇과 작업 안전](../ontology/impacts/blog.impact.industrial-robotics.md) | 유연한 작업 수행, 협업 성능과 제조 효율을 개선하려는 연구 목표. | 감지·상태 추정의 불확실성, 역할·시간 조정 실패와 이질적 시스템 통합의 문제. | 혜택: 잠재적 활용 / 위험: 잠재적 위험 · [S23](https://www.nist.gov/programs-projects/performance-collaborative-robot-systems) · [S25](https://www.nist.gov/publications/2026-roadmap-artificial-intelligence-and-machine-learning-smart-manufacturing) |

### 보안·통제 · Security and control

| 검토 주제 | 혜택의 범위 | 위험·문제 | 근거 상태와 출처 |
|---|---|---|---|
| [사이버 방어와 공격 악용](../ontology/impacts/blog.impact.cybersecurity.md) | AIxCC는 취약점 발견과 패치 생성의 대회 성과를 보고했다. | AI를 이용한 침입과 기존 기반시설의 취약성이 확대될 가능성. | 혜택: 실험 근거 / 위험: 잠재적 위험 · [S03](https://www.darpa.mil/news/2025/aixcc-results) · [S19](https://www.ncsc.gov.uk/report/artificial-intelligence-and-cyber-intrusion) |
| [생물·화학 연구의 이중용도](../ontology/impacts/blog.impact.bio-chemical-dual-use.md) | 의약 연구와 과학적 탐구를 지원할 잠재력. | 생물·화학 지식과 설계 지원의 악용 가능성. | 혜택: 잠재적 활용 / 위험: 여러 수준의 근거 · [S31](https://www.who.int/news/item/18-01-2024-who-releases-ai-ethics-and-governance-guidance-for-large-multi-modal-models) · [S18](https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026) |
| [에이전트 실행 신뢰성과 권한](../ontology/impacts/blog.impact.operational-agent-reliability.md) | 위임한 작업의 반복 처리와 도구 기반 업무 지원의 잠재력. | 잘못된 출력이 실행으로 이어지거나 여러 구성요소 사이에서 오류가 퍼질 수 있다. | 혜택: 잠재적 활용 / 위험: 여러 수준의 근거 · [S18](https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026) · [S24](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) |
| [첨단 AI의 미래 통제 상실](../ontology/impacts/blog.impact.frontier-loss-of-control.md) | 통제 상실 자체의 혜택은 설정하지 않는다. 자율성의 효용은 각 사용 분야에서 평가한다. | 미래의 고도화된 시스템을 인간이 통제하지 못할 가능성. | 혜택: 혜택 주장 없음 / 위험: 잠재적 위험 · [S18](https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026) |
| [구성요소·공급망 의존과 복구](../ontology/impacts/blog.impact.supply-chain-dependence.md) | 공유 구성요소와 도구의 재사용으로 개발·운영을 지원할 잠재력. | 상위 구성요소의 오류·변경·중단이 여러 하위 시스템으로 퍼지고 책임 추적이 어려워질 수 있다. | 혜택: 잠재적 활용 / 위험: 정책적 우려 · [S24](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) |

### 권리·정보 · Rights and information

| 검토 주제 | 혜택의 범위 | 위험·문제 | 근거 상태와 출처 |
|---|---|---|---|
| [감시·개인정보](../ontology/impacts/blog.impact.surveillance-privacy.md) | 당사자의 통제와 동의를 전제로, 맞춤형 금융 안내의 접근성을 높일 가능성을 검토할 수 있다. | 민감정보 노출·추론과 목적을 벗어난 재사용이 개인정보 위험을 만든다. | 혜택: 잠재적 활용 / 위험: 정책적 우려 · [S29](https://www.oecd.org/en/publications/artificial-intelligence-and-personal-finance_2858fdf4-en.html) · [S24](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) |
| [설득·자율성·민주적 의사형성](../ontology/impacts/blog.impact.persuasion-autonomy.md) | 은밀한 조작 자체에는 혜택을 주장하지 않는다. 교육적 설명과 정보 접근은 별도 영역에서 평가한다. | 실험에서는 AI 콘텐츠의 설득 효과가 관찰되며, 개인화·사칭은 자율적 선택을 침해할 수 있다. | 혜택: 혜택 주장 없음 / 위험: 여러 수준의 근거 · [S18](https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026) |
| [정보 신뢰·사칭·사기](../ontology/impacts/blog.impact.information-impersonation-fraud.md) | 사람의 지원과 결합한 디지털 역량 학습은 정보 이용 능력을 돕는 활용 가능성이다. | AI는 사칭 사기·협박·비동의 성적 이미지 제작에 실제 악용되고 있다. | 혜택: 잠재적 활용 / 위험: 보고된 피해·실패 · [S28](https://www.oecd.org/en/publications/empowering-older-adults-in-the-digital-age_4a67264f-en.html) · [S18](https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026) |
| [중대한 의사결정·권리구제](../ontology/impacts/blog.impact.high-impact-decisions-redress.md) | 금융 정보·교육·조언에 접근하고 이해하기 쉽게 만드는 활용 가능성이 있다. | 편향된 오류·배제와 불명확한 책임이 불이익을 줄 수 있다. 금융에서는 환각·상업적 영향도 문제다. | 혜택: 잠재적 활용 / 위험: 정책적 우려 · [S29](https://www.oecd.org/en/publications/artificial-intelligence-and-personal-finance_2858fdf4-en.html) · [S24](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) · [S22](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf) |

### 일·기회 · Work and opportunity

| 검토 주제 | 혜택의 범위 | 위험·문제 | 근거 상태와 출처 |
|---|---|---|---|
| [고용·임금·일의 질](../ontology/impacts/blog.impact.employment-job-quality.md) | 특정 고객지원 현장 연구에서 생산성 개선이 보고되었으며 효과는 숙련도에 따라 달랐다. | 직무 전환·채용 축소와 숙련 형성 경로 약화가 검토 대상이다. 최근 조사에서는 초기 경력·저숙련 집단에 부담이 집중될 수 있었다. | 혜택: 보고된 활용 / 위험: 여러 수준의 근거 · [S13](https://doi.org/10.1093/qje/qjae044) · [S17](https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure) · [S27](https://www.oecd.org/en/publications/the-employment-impact-of-ai_2d7de510-en/full-report.html) |
| [접근성·디지털 포용](../ontology/impacts/blog.impact.accessibility-digital-inclusion.md) | 고령자의 디지털 기술 학습과 장애 아동의 접근성 지원에 활용 가능성이 있다. | 사용하기 어려운 서비스, 인간 지원 부재와 사기 위험은 기존의 배제를 키울 수 있다. | 혜택: 잠재적 활용 / 위험: 정책적 우려 · [S28](https://www.oecd.org/en/publications/empowering-older-adults-in-the-digital-age_4a67264f-en.html) · [S30](https://www.unicef.org/innocenti/reports/policy-guidance-ai-children) |

### 지식·관계 · Knowledge and relationships

| 검토 주제 | 혜택의 범위 | 위험·문제 | 근거 상태와 출처 |
|---|---|---|---|
| [교육·학습·비판적 사고](../ontology/impacts/blog.impact.education-independent-learning.md) | 고교 수학 현장 실험에서 AI 지원은 연습 수행을 높였고, 교사 설계 힌트는 학습을 보호하는 데 도움이 되었다. | 답을 쉽게 제공한 설계에서는 도구를 제거한 뒤 수행이 악화될 수 있었다. | 혜택: 실험 근거 / 위험: 실험 근거 · [S12](https://pmc.ncbi.nlm.nih.gov/articles/PMC12232635/) |
| [아동·관계·정서적 의존](../ontology/impacts/blog.impact.children-emotional-dependence.md) | 아동의 학습과 접근성을 지원하는 활용 가능성이 있다. | 부적절한 상호작용·개인정보 침해·과도한 의존을 살펴야 한다. 일부 동반자 이용자의 관계 변화에 관한 초기 근거도 있다. | 혜택: 잠재적 활용 / 위험: 여러 수준의 근거 · [S30](https://www.unicef.org/innocenti/reports/policy-guidance-ai-children) · [S18](https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026) |
| [창작·저작권·문화 다양성](../ontology/impacts/blog.impact.creativity-cultural-rights.md) | 짧은 이야기 쓰기 실험에서 AI 아이디어에 접근한 참가자의 작품은 독립 평가자로부터 창의성·글의 완성도에 더 높은 평가를 받았다. | 같은 실험에서 작품 간 유사성도 높아졌다. 별도로 저작물 이용 권한과 창작자 권리는 위험관리 쟁점이다. | 혜택: 실험 근거 / 위험: 여러 수준의 근거 · [S11](https://www.science.org/doi/10.1126/sciadv.adn5290) · [S24](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) |
| [과학 발견·연구 신뢰성](../ontology/impacts/blog.impact.scientific-discovery-integrity.md) | Co-Scientist 연구는 일부 생의학 과제에서 가설 제안과 선택된 시험관 내 검증을 보고했다. | 도구 의존이 이해의 착각과 연구 관점·방법의 동질화를 강화할 수 있다는 분석이 있다. | 혜택: 실험 근거 / 위험: 잠재적 위험 · [S02](https://arxiv.org/abs/2502.18864v2) · [S01](https://static1.squarespace.com/static/538ca3ade4b090f9ef331978/t/65f071f8fd3e3b478a4f4b86/1710256633821/Messeri%26Crockett_2024_Nature.pdf) |

### 환경·사회 · Environment and society

| 검토 주제 | 혜택의 범위 | 위험·문제 | 근거 상태와 출처 |
|---|---|---|---|
| [환경·에너지·물·자원](../ontology/impacts/blog.impact.environment-energy-resources.md) | 에너지 운영 최적화와 혁신을 지원할 가능성이 있다. | 데이터센터의 전력·물 수요와 지역 전력계통·비용·배출 부담을 평가해야 한다. | 혜택: 잠재적 활용 / 위험: 여러 수준의 근거 · [S15](https://www.iea.org/reports/energy-and-ai) · [S16](https://www.iea.org/reports/powering-artificial-intelligence) |
| [권력 집중·시장 경쟁·분배](../ontology/impacts/blog.impact.concentration-competition-distribution.md) | 생성형 AI에 대한 노출은 일부 소규모 기업에도 새로운 활용 기회를 제시할 수 있다. | 기존 대기업의 우위와 혁신·매출 집중의 연관관계를 살펴야 한다. | 혜택: 잠재적 활용 / 위험: 여러 수준의 근거 · [S26](https://www.oecd.org/en/publications/competition-in-the-age-of-ai_6f88a1ea-en.html) |
| [금융 서비스와 시스템 위험](../ontology/impacts/blog.impact.finance-systemic-risk.md) | 자료 분석과 규제 준수 업무를 지원하고 서비스 처리의 효율을 높일 가능성이 있습니다. | 같은 공급자·모형·데이터에 의존하는 기관들이 비슷하게 반응하면 오류와 서비스 장애가 함께 확산할 수 있습니다. | 혜택: 잠재적 활용 / 위험: 정책적 우려 · [S09](https://www.fsb.org/2025/10/monitoring-adoption-of-artificial-intelligence-and-related-vulnerabilities-in-the-financial-sector/) · [S10](https://www.fsb.org/2026/10/sound-practices-for-responsible-adoption-of-artificial-intelligence-ai-final-report/) |
| [기상·기후 서비스와 재난 대응](../ontology/impacts/blog.impact.weather-disaster-resilience.md) | 빠른 기상 예보와 홍수 예측은 조기 경보·대응 판단을 지원할 수 있습니다. WMO는 운영 사례와 시범 사업을 함께 소개합니다. | 자료가 부족한 지역이나 드문 극한 현상에서의 오류와 물리적으로 일관되지 않은 예측은 경보 판단을 흐릴 수 있습니다. 접근성 격차도 함께 확인해야 합니다. | 혜택: 보고된 활용 / 위험: 정책적 우려 · [S32](https://public.wmo.int/themes/artificial-intelligence) |
| [농업·식량안보·생물다양성](../ontology/impacts/blog.impact.agriculture-food-biodiversity.md) | 농업 자료와 현장 관측을 결합하면 물·비료 사용, 병해충·가뭄 경보와 지역별 영농 판단을 지원할 수 있습니다. | 지역에 맞지 않는 자료와 접근성 격차가 소농을 배제할 수 있습니다. 데이터 소유·통제와 기반시설 집중은 새로운 의존을 만들 수 있습니다. | 혜택: 잠재적 활용 / 위험: 정책적 우려 · [S07](https://www.fao.org/fileadmin/templates/cfs/Docs2025-2026/BAG/8_April/CFS_BurAG_2026_04_08_04_AI_Digitalization_Concept_Note_01.pdf) · [S08](https://www.fao.org/newsroom/detail/fao-places-food-security-and-agrifood-systems-centre-stage-on-the-global-ai-and-digital-agenda/en) |

## 4. 출처의 날짜·열람 범위

아래는 이번 26개 주제에서 사용하는 출처다. 신규 31개와 기존 NIST AI RMF 1.0 한 개를 연결했다. 전체 카탈로그에는 기존 프로그램·연구 질문의 자료까지 **79개 출처**가 있다. 모든 출처의 확인일은 2026-12-04이며, 발행일·개정일·확인일은 구별한다. 전체 PDF를 읽지 않았으면 읽은 절 또는 초록만 적었다.

| 번호 | 출처·표시 연도 | 실제 읽은 범위 |
|---|---|---|
| S01 | [Artificial intelligence and illusions of understanding in scientific research](https://static1.squarespace.com/static/538ca3ade4b090f9ef331978/t/65f071f8fd3e3b478a4f4b86/1710256633821/Messeri%26Crockett_2024_Nature.pdf) · 2024 | 저자 Crockett Lab의 Publications에서 연결한 공개 논문 PDF 확인. 서론, Box 1, Fig. 1, Illusions of understanding in communities of knowledge 및 Epistemic risks of scientific monocultures의 관련 본문을 읽음. 전체 10쪽 정독은 아님.  |
| S02 | [Accelerating scientific discovery with Co-Scientist](https://arxiv.org/abs/2502.18864v2) · 2026 | v2 메타데이터와 초록. 최초 2025-02-26, v2 2026-06-29. 전체 157쪽 미정독.  |
| S03 | [AI Cyber Challenge marks pivotal inflection point for cyber defense](https://www.darpa.mil/news/2025/aixcc-results) · 2025 | 공식 발표의 결선 결과, 후속 공개 및 정정 안내.  |
| S04 | [Potential Benefits and Risks of Artificial Intelligence for Critical Energy Infrastructure](https://www.energy.gov/sites/default/files/2024-04/DOE%20CESER_EO14110-AI%20Report%20Summary_4-26-24.pdf) · 2024 | 요약 보고서의 개요와 잠재 활용·혜택 및 위험 부분.  |
| S05 | [EPA Guidance on Improving Cybersecurity at Drinking Water and Wastewater Systems](https://www.epa.gov/system/files/documents/2024-08/epa-guidance-on-improving-cybersecurity-at-drinking-water-and-wastewater-systems-1.pdf) · 2024 | §5.0 Artificial Intelligence, 인쇄 쪽수 12–13의 관련 부분.  |
| S06 | [EPA Advisory: Protecting Sensitive Operational Information in Water and Wastewater Systems](https://content.govdelivery.com/accounts/USEPAOGWDW/bulletins/41a983a) · 2026 | 2026-06-05 공식 권고의 짧은 본문 전체.  |
| S07 | [CFS High-Level Forum on AI, Digitalization and Data Governance for Food Security and Nutrition: Draft concept note](https://www.fao.org/fileadmin/templates/cfs/Docs2025-2026/BAG/8_April/CFS_BurAG_2026_04_08_04_AI_Digitalization_Concept_Note_01.pdf) · 2026 | 문서 Bur/2026/04/08/04의 1–4쪽 배경·잠재적 활용·위험·거버넌스 논의.  |
| S08 | [FAO places food security and agrifood systems centre-stage on the global AI and digital agenda](https://www.fao.org/newsroom/detail/fao-places-food-security-and-agrifood-systems-centre-stage-on-the-global-ai-and-digital-agenda/en) · 2026 | 2026-07-10 FAO 공식 발표의 농가 포용·데이터 거버넌스·접근과 영향의 구분.  |
| S09 | [Monitoring Adoption of Artificial Intelligence and Related Vulnerabilities in the Financial Sector](https://www.fsb.org/2025/10/monitoring-adoption-of-artificial-intelligence-and-related-vulnerabilities-in-the-financial-sector/) · 2025 | 2025-10-10 공식 보고서 소개의 개요·취약성·감독 범위. PDF 전체 미정독.  |
| S10 | [Sound Practices for Responsible Adoption of Artificial Intelligence (AI): Final report](https://www.fsb.org/2026/10/sound-practices-for-responsible-adoption-of-artificial-intelligence-ai-final-report/) · 2026 | 2026-10-15 최종 보고서의 공식 요약과 12개 관행 목록. PDF 전체 미정독.  |
| S11 | [Generative AI enhances individual creativity but reduces the collective diversity of novel content](https://www.science.org/doi/10.1126/sciadv.adn5290) · 2024 | 발행사 공개 원문의 메타데이터·초록·실험 설계, 작품 간 유사성 결과, Discussion의 한계 부분을 확인. 2024-07-12 발행.  |
| S12 | [Generative AI without guardrails can harm learning: Evidence from high school mathematics](https://pmc.ncbi.nlm.nih.gov/articles/PMC12232635/) · 2025 | PMC 원문 메타데이터·Significance·초록·서론. 2025-06-25 온라인, 7월 1일 호.  |
| S13 | [Generative AI at Work](https://doi.org/10.1093/qje/qjae044) · 2025 | 발행사 본문의 초록과 서론. 2025-02-04 온라인 발행, 2025년 5월호.  |
| S14 | [Autonomous weapons: ICRC warns that States must act now to preserve meaningful human control over the use of force](https://www.icrc.org/en/statement/autonomous-weapons-icrc-warns-states-must-act-now-preserve-meaningful-human-control-over-use-of-force) · 2026 | 2026년 11월 CCW 회의 공식 성명의 자율 무기 관련 본문.  |
| S15 | [Energy and AI](https://www.iea.org/reports/energy-and-ai) · 2025 | 2025-04-10 공식 개요와 목차. AI 에너지 최적화·혁신 장의 존재를 확인했으며 전체 장 미정독.  |
| S16 | [Powering Artificial Intelligence: Strategies for integrating data centres into electricity systems](https://www.iea.org/reports/powering-artificial-intelligence) · 2026 | 2026-10-14 공식 개요 및 Executive summary의 전력계통·가격·배출·물 관련 부분.  |
| S17 | [Generative AI and Jobs: A Refined Global Index of Occupational Exposure](https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure) · 2025 | 2025-05-20 공식 초록 및 방법 요약. 전체 PDF 미정독.  |
| S18 | [International AI Safety Report 2026](https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026) · 2026 | 범위 설명 및 생물·화학 위험, 신뢰성, 통제 상실 절의 관련 부분. 2026-02-03 발행 공식 보고서의 요약 전체와 영향·조작 및 인간 자율성 관련 선택 발췌.  |
| S19 | [Artificial intelligence and cyber intrusion](https://www.ncsc.gov.uk/report/artificial-intelligence-and-cyber-intrusion) · 2026 | 맥락, 핵심 판단, 시나리오 구성 및 2028년 기준·비관·낙관 시나리오.  |
| S20 | [AV Resources](https://www.nhtsa.gov/automated-vehicle-safety/resources) · 연도 미표기 | Automated Vehicle Safety, Automated Driving Systems, VSSA 안내 문단. 발행일 없는 동적 안내 페이지이다. 2026-12-04에 확인했으며, 확인 연도를 출판 연도로 사용하지 않는다. |
| S21 | [Standing General Order on Crash Reporting](https://www.nhtsa.gov/laws-regulations/standing-general-order-crash-reporting) · 연도 미표기 | ADS와 Level 2의 구분 및 Data and Limitations의 노출량·보고 차이 설명. 동적 페이지의 정확한 최초 발행일은 확인하지 못했다. 2026-12-04는 페이지 확인일이며 발행 연도가 아니다. |
| S22 | [Artificial Intelligence Risk Management Framework (AI RMF 1.0)](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf) · 2023 | 서지·개요와 §3.7 유해 편향을 관리한 공정성 본문 17–18쪽 확인. 전체 문서 정독은 아니다.  |
| S23 | [Performance of Collaborative Robot Systems](https://www.nist.gov/programs-projects/performance-collaborative-robot-systems) · 2014 | 프로젝트 요약, 목표와 연구 방법 설명. 페이지에 표시된 생성일은 2014-03-21, 갱신일은 2025-03-26이다. 2025년을 프로젝트의 최초 발행·개발 연도로 사용하지 않는다. |
| S24 | [Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) · 2024 | 서론, §2.12 가치사슬·구성요소 통합, GOVERN 6.2와 MAP 1.1의 관련 부분. 최종본 표지·서론과 §2.4 개인정보, §2.6 유해 편향·동질화, §2.7 인간-AI 구성, §2.8 정보 무결성, §2.10 지식재산의 관련 발췌 및 일부 관리 항목.  |
| S25 | [2026 Roadmap on Artificial Intelligence and Machine Learning for Smart Manufacturing](https://www.nist.gov/publications/2026-roadmap-artificial-intelligence-and-machine-learning-smart-manufacturing) · 2026 | NIST 서지 페이지의 메타데이터와 초록.  |
| S26 | [Competition in the age of AI: Initial evidence from microdata](https://www.oecd.org/en/publications/competition-in-the-age-of-ai_6f88a1ea-en.html) · 2026 | 2026-07-30 공식 메타데이터 및 초록. 75쪽 본문 미정독.  |
| S27 | [The employment impact of AI: Evidence from the 2026 OECD AI Surveys of Employers and Workers](https://www.oecd.org/en/publications/the-employment-impact-of-ai_2d7de510-en/full-report.html) · 2026 | 2026-12-01 전체 보고서의 Key messages, What's the issue 및 인원 변화·초기 경력자 관련 본문.  |
| S28 | [Empowering older adults in the digital age: How artificial intelligence can support digital skills development](https://www.oecd.org/en/publications/empowering-older-adults-in-the-digital-age_4a67264f-en.html) · 2026 | 2026-11-26 공식 메타데이터와 초록 전체. 31쪽 PDF 미정독.  |
| S29 | [Artificial intelligence and personal finance](https://www.oecd.org/en/publications/artificial-intelligence-and-personal-finance_2858fdf4-en.html) · 2026 | 2026-07-21 공식 메타데이터와 초록 전체. 42쪽 PDF 미정독.  |
| S30 | [Guidance on AI and children, version 3.0](https://www.unicef.org/innocenti/reports/policy-guidance-ai-children) · 2025 | 2025년 12월 공식 개요·요구사항·방법 요약과 체크리스트 발췌. 전체 보고서 미정독.  |
| S31 | [WHO releases AI ethics and governance guidance for large multi-modal models](https://www.who.int/news/item/18-01-2024-who-releases-ai-ethics-and-governance-guidance-for-large-multi-modal-models) · 2024 | 공식 발표의 잠재 혜택·위험과 주요 권고 부분.  |
| S32 | [Artificial intelligence for weather, climate and water services](https://public.wmo.int/themes/artificial-intelligence) · 2026 | 공식 페이지의 Overview·Impact·WMO response 본문과 갱신일 확인. 페이지에 표시된 최종 갱신일은 2026-10-02이다. 최초 발행일 또는 모든 사례의 운영 개시일을 뜻하지 않는다. |

### 시점과 해석에 특히 주의할 자료

- **OECD 고용 보고서, 2026-12-01:** 고용주·근로자 자기보고 조사다. AI 관련 인원 감소가 관찰되는 하위 집단과 전체의 대규모 해고 여부를 구별한다. ILO 2025의 과업 노출 추정과 서로 다른 증거다.
- **ICRC 성명, 2026-11-18:** 인간 통제와 민간인 보호에 관한 인도주의·규범적 입장이다. 새 조약의 발효 또는 특정 무기의 위법성 판정으로 바꾸지 않는다.
- **NCSC 평가, 2026-11-03:** 2028년의 세 가지 시나리오는 확정 예측이 아니다. 기존 취약성·운용 환경을 함께 고려한다.
- **FSB 최종 보고서, 2026-10-15:** 6월 협의안과 구별한다. 관리 관행은 개별 시스템의 인증 또는 국가별 법규 전체가 아니다.
- **IEA, 2026-10-14:** 데이터센터와 전력계통의 관계를 다룬다. 데이터센터의 모든 사용량을 AI 단독 사용량으로 돌리지 않는다.
- **International AI Safety Report 2026, 2026-02-03:** 첨단 범용 AI 위험의 종합이다. 편향·개인정보·환경·저작권의 전반적 평가를 이 보고서 하나로 대체하지 않는다. 2월의 능력 평가는 확인 시점 12월의 모든 시스템에 자동 승계하지 않는다.
- **FAO/CFS 2026-04-08 자료:** 개념 초안이며 확정 정책·현장 효과 실험이 아니다. AI와 더 넓은 디지털 기술을 함께 다룬다.
- **NHTSA 동적 페이지:** 발행 연도를 추정하지 않고 unknown으로 둔다. 확인일만 2026-12-04로 기록한다.
- **Co-Scientist arXiv v2, 2026-06-29:** v1 및 연결 학술지의 발행·개정일과 구별한다. 일부 생의학·시험관 내 검증을 보편적 임상 효능으로 확대하지 않는다.
- **Nature 2024의 이해의 착각 Perspective:** 저자 연구실 공개 PDF의 관련 본문을 확인했다. 개념 분석으로 읽으며 실증된 피해 발생률로 사용하지 않는다.

## 5. 프로그램·Research·지능 판단과의 연결

Programs 카드의 `related_impact`는 함께 읽을 검토 주제를 연결한다. MYCIN의 의료 자문, Remote Agent·Shakey의 계획과 실행, GraphCast의 기상 예측, AlphaFold2의 과학 연구, Moses의 언어 접근성이 초기 연결 예다. 이 관계는 현재의 문헌이 그 역사적 프로그램·판본의 혜택이나 위해를 직접 평가했다는 뜻이 아니다.

군수 계획 DART를 국방 분야라는 이유만으로 자율 살상에 연결하지 않았다. 계획 프레임워크 EUROPA도 실제 배치 맥락 없이 물리 제어의 위험을 부여하지 않는다. 현재 후보에 식수·전력망·자율 무기·미래 통제 상실의 직접 사례가 없다는 공백을 유지한다.

Research는 문헌에서 확인할 질문과 검증 계획으로 요약하고 Programs의 영향 지도에 연결한다. Writing의 글 목록을 다시 복제하지 않는다. 지능 판단 하단에서는 능력을 사용 조건·영향받는 사람과 함께 읽도록 안내한다. 개인 평가의 자동 누적·이력 시각화는 아직 후속 단계다.

## 6. 다음 자료를 추가하는 순서

1. 구체적인 시스템·판본·배치 맥락과 검토할 결과를 먼저 정한다.
2. 혜택의 수혜자, 위험 부담자, 비교 기준과 기간을 명시한다.
3. 원논문·공식 기록을 읽고 발행/평가/확인 날짜와 실제 읽은 범위를 남긴다.
4. 실험·관측·전망·규범적 판단을 나누고 서로 다른 근거에는 별도 source 관계를 쓴다.
5. 기존 문헌이 다루지 않은 조건과 검증 질문을 편집적 제안으로 기록한다.
6. Jiho가 실제로 검토·선정한 프로그램만 기존 publication 절차로 공개 목록에 넣는다.
7. 원본 Markdown을 바꾼 뒤 pinned Onto_base builder로 재생성하고 오프라인 계약 검사를 통과시킨다.

