# NEWS draft 발행 대기열

기준: main, 2026-12-17. 대상: `spaceship-ui/site/content/posts/*-news.mdx` 중 `draft: true` **73편** (대표 23 · 후보 50). 자동 생성 표이며 원고 본문은 바꾸지 않았다.

## 원칙

- **draft는 삭제하거나 보관 처리하지 않는다.** 이미 조사·집필에 들인 원고이므로 다듬어 공개하는 것을 기본으로 한다.
- 발행 시점의 시의성은 “발표일 기준 해설”로 처리한다. 원 발표일과 실제 공개일을 본문 상단에 함께 적고, 공개 이후 나온 후속 연구·정정·재현 결과가 있으면 반영한다.
- 공개 전 완료 조건은 [news-production.md](./news-production.md)의 “한 묶음의 완료 조건”과 “독자용 최종본의 편집 정보 정리”를 그대로 따른다. 분량은 통과 기준이 아니며, 각 절이 질문·원문 근거·수식 해석·비교 조건·한계 중 하나를 더해야 한다.
- 순위·점수·선정 코드·contentId·정규화 제목 등 후보 기록은 독자 본문에서 제거하고 비공개 인계 원장에 보존한다. 이 문서에도 옮기지 않는다.
- 공개한 원고는 `node scripts/news-reader-copy-check.mjs <절대 경로>` 통과 후 `draft: false`로 바꾸고, EN판과 `english-edition.json`·편집본 manifest를 같은 변경에 맞춘다.

## 다듬기 순서

1. **대표 원고(같은 날 1위)** 부터 날짜 역순으로 진행한다. 가장 최근 원고일수록 후속 자료를 확인할 부담이 적다.
2. 후보 원고는 대표 원고와 주제가 겹치지 않는 것부터, 같은 분야 원고끼리 묶어 진행한다. 같은 날 다른 원고가 이미 공개된 경우는 주제 해설형(“이 연구가 바꾸는 것”)으로 재구성한다.
3. 본문에 “확인 필요/재확인 필요” 메모가 있는 원고는 전문·보충자료를 먼저 확보한다. 확보하지 못하면 해당 주장을 확인 범위와 함께 한계로 명시한다.


## 대표 원고 (23편)

| 날짜 | 원고 | 제목 | 분류 | 본문 글자 | 그림 | 같은 날 공개 | 필요한 작업 |
|---|---|---|---|---:|---:|---|---|
| 11-17 | `2026-11-17-openscientist-biomedical-agentic-ai-news.mdx` | AI 공동과학자는 발견을 가속했지만 독립 과학자는 아니다 | ai-machine-learning | 2694 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 11-16 | `2026-11-16-cue-locality-temporal-shortcuts-news.mdx` | OOD 실패가 시간 순서 사용의 증거는 아니다 | ai-machine-learning | 2756 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 11-15 | `2026-11-15-split-rna-guided-scas9-news.mdx` | 가이드 RNA를 나누자 Cas9이 진단 센서가 됐다 | health-lifestyle | 2878 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 11-14 | `2026-11-14-single-crystal-dielectric-2d-cfet-news.mdx` | 단결정 절연막이 2D CFET의 누설을 낮추다 | finance-industry | 2811 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 11-12 | `2026-11-12-flexible-tidal-turbine-blades-news.mdx` | 고무 블레이드는 피치장치를 대신할 수 있나 | finance-industry | 2798 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 11-11 | `2026-11-11-tsmc-40b-capital-approval-news.mdx` | TSMC 409억달러 투자 승인, 무엇이 바뀌나 | finance-industry | 2088 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 11-10 | `2026-11-10-retatrutide-knee-osteoarthritis-news.mdx` | 레타트루타이드가 무릎 통증을 줄인 두 시험 | health-lifestyle | 2568 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 11-09 | `2026-11-09-gait-foundation-model-news.mdx` | 걸음걸이가 18개 신체계통을 읽는 법 | vision-perception-neuroscience | 2801 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 11-08 | `2026-11-08-perovskite-led-1000nit-lifetime-news.mdx` | PeLED, 1000니트에서 1350시간 | finance-industry | 2243 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, 본문 “확인 필요” 해소, EN판 |
| 11-07 | `2026-11-07-autodna-autonomous-lab-news.mdx` | AutoDNA, AI가 실험실 전체를 움직이다 | ai-machine-learning | 2257 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, 본문 “확인 필요” 해소, EN판 |
| 11-06 | `2026-11-06-halo-humanoid-sim2real-news.mdx` | HALO, 시뮬레이션에서 실제 집으로 | robotics-embedded | 2806 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 11-05 | `2026-11-05-conjugation-regulated-tandem-solar-news.mdx` | 35.1% 탠덤 태양전지의 비틀린 계면분자 | finance-industry | 2733 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 11-04 | `2026-11-04-alscn-igo-mfmis-fefet-news.mdx` | 어닐링 없는 AlScN FeFET의 64단계 기억 | finance-industry | 2379 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 11-03 | `2026-11-03-povorcitinib-stop-v-vitiligo-news.mdx` | 백반증 경구 JAK1, 두 3상의 성적표 | health-lifestyle | 2832 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 11-02 | `2026-11-02-ccq-linear-attention-news.mdx` | 선형 어텐션의 기억을 곡률로 청소하다 | ai-machine-learning | 3261 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 11-01 | `2026-11-01-tenk10k-single-cell-eqtl-news.mdx` | 543만 세포가 드러낸 면역 유전 조절 지도 | health-lifestyle | 2649 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 10-31 | `2026-10-31-one-minute-grid-synchronization-news.mdx` | 전력망은 왜 정확히 1분마다 흔들렸나 | finance-industry | 2654 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, 본문 “확인 필요” 해소, EN판 |
| 10-30 | `2026-10-30-vla-stem-safety-layer-news.mdx` | VLA에 반사신경을 붙인 안전 계층 | robotics-embedded | 2919 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 10-29 | `2026-10-29-pseudo-direct-semiconductor-solar-energy-news.mdx` | 빛 흡수와 재결합의 규칙을 비껴가다 | finance-industry | 2871 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 10-28 | `2026-10-28-ultraviolet-lithium-tantalate-modulator-news.mdx` | 자외선 변조기를 200μm 칩으로 줄이다 | software-engineering-cs | 2788 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 10-27 | `2026-10-27-late-mt-news.mdx` | 뇌졸중 72시간 뒤 혈전제거술의 경계 | health-lifestyle | 1915 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 10-26 | `2026-10-26-active-learning-ood-uncertainty-news.mdx` | OOD 불확실성 보정이 액티브러닝을 망칠 때 | ai-machine-learning | 2639 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 10-25 | `2026-10-25-circular-oligodisulfide-flow-battery-news.mdx` | 재활용되는 수계 흐름전지 전해질 | finance-industry | 2470 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |

## 후보 원고 (50편)

| 날짜 | 원고 | 제목 | 분류 | 본문 글자 | 그림 | 같은 날 공개 | 필요한 작업 |
|---|---|---|---|---:|---:|---|---|
| 11-18 | `2026-11-18-nvidia-fovi-dex-foveated-robot-learning-news.mdx` | NVIDIA FOVI-Dex: 로봇은 어디를 자세히 봐야 하나 (unranked 보관 기록) | robotics-embedded | 1758 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, 본문 “확인 필요” 해소, EN판 |
| 11-17 | `2026-11-17-superb-seq-crispr-transcriptome-news.mdx` | Superb-seq이 편집 위치와 전사 변화를 한 세포에서 연결했다 | health-lifestyle | 1182 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 11-17 | `2026-11-17-cd7-aav-immune-cell-engineering-news.mdx` | CD7 표적 AAV가 T·NK 세포 공학의 투여량을 낮췄다 | health-lifestyle | 1087 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, 본문 “확인 필요” 해소, EN판 |
| 11-16 | `2026-11-16-self-supervised-polishing-collision-news.mdx` | 라벨 없는 로봇 신호가 충돌 탐지를 배웠다 | robotics-embedded | 945 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, 본문 “확인 필요” 해소, EN판 |
| 11-16 | `2026-11-16-multi-topology-rl-critical-nodes-news.mdx` | 여러 그래프를 함께 학습한 RL이 핵심 노드를 찾았다 | ai-machine-learning | 1014 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, 본문 “확인 필요” 해소, EN판 |
| 11-15 | `2026-11-15-disordered-rocksalt-li-transport-news.mdx` | 리튬 길이 많아도 에너지 지형이 거칠면 느리다 | finance-industry | 1157 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 11-15 | `2026-11-15-cervical-pathology-self-supervised-ai-news.mdx` | 자궁경부 병리만 배운 AI가 범용 모델을 앞섰다 | ai-machine-learning | 1123 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 11-14 | `2026-11-14-perovskite-molecular-anchor-transistor-news.mdx` | 분자 극성으로 페로브스카이트 이온을 묶다 | finance-industry | 1030 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 11-14 | `2026-11-14-aluminium-graphite-3v-battery-news.mdx` | 알루미늄–흑연 전지가 3볼트를 넘긴 방법 | finance-industry | 1099 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 11-12 | `2026-11-12-organic-photocatalyst-sheet-news.mdx` | 유기 광촉매 시트가 물을 직접 분해하다 | finance-industry | 848 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 11-12 | `2026-11-12-four-electron-iodine-battery-news.mdx` | 비할로겐 전해질로 4전자 아이오딘 전환 | finance-industry | 943 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 11-11 | `2026-11-11-pico-x-nanowatt-microcontroller-news.mdx` | 24.9나노와트 MCU, 센서를 얼마나 오래 깨우나 | finance-industry | 855 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 11-11 | `2026-11-11-fe-vofet-reservoir-readout-news.mdx` | 한 수직 트랜지스터에 비전 기억을 겹치다 | finance-industry | 930 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 11-10 | `2026-11-10-semaglutide-hfpef-hemodynamics-news.mdx` | 세마글루타이드가 HFpEF 충만압을 낮춘 시험 | health-lifestyle | 1390 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 11-10 | `2026-11-10-left-bundle-pacing-av-block-news.mdx` | 좌각영역 조율이 방실차단 예후를 바꿨나 | health-lifestyle | 1524 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 11-09 | `2026-11-09-redundancy-hopfield-memory-news.mdx` | 중복 정보를 키운 홉필드 기억 | ai-machine-learning | 987 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, 본문 “확인 필요” 해소, EN판 |
| 11-09 | `2026-11-09-multishap-cross-modal-news.mdx` | 이미지와 단어의 상호작용을 재는 MultiSHAP | ai-machine-learning | 1105 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, 본문 “확인 필요” 해소, EN판 |
| 11-08 | `2026-11-08-tfln-optical-memristor-news.mdx` | 리튬나이오베이트가 광학 메모리가 되다 | finance-industry | 1184 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, 본문 “확인 필요” 해소, EN판 |
| 11-08 | `2026-11-08-angptl3-base-editing-news.mdx` | ANGPTL3 염기편집, 3년 지속의 경계 | health-lifestyle | 1394 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 11-07 | `2026-11-07-smartwatch-hypertension-screening-news.mdx` | 스마트워치로 고혈압 신호를 찾다 | health-lifestyle | 1267 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 11-07 | `2026-11-07-rybrevant-faspro-hnscc-news.mdx` | 두경부암에 EGFR·MET 이중표적 승인 | health-lifestyle | 1358 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 11-06 | `2026-11-06-curobov2-fast-motion-planning-news.mdx` | 4.4ms 토크 제한 로봇 모션 플래너 | robotics-embedded | 1268 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 11-06 | `2026-11-06-asynchronous-robot-policies-news.mdx` | 느린 VLM과 빠른 제어를 분리한 ARP | robotics-embedded | 1085 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 11-05 | `2026-11-05-metallomesogen-tandem-solar-news.mdx` | 결정립계 변형을 푼 31.62% 탠덤 태양전지 | finance-industry | 998 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 11-05 | `2026-11-05-anode-free-sodium-battery-news.mdx` | 1,400회를 버틴 무음극 나트륨 파우치셀 | finance-industry | 888 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 11-04 | `2026-11-04-millisecond-in-sensor-olfaction-news.mdx` | 센서 안에서 계산한 밀리초 후각 시스템 | robotics-embedded | 849 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 11-04 | `2026-11-04-cryogenic-gaa-interconnect-news.mdx` | 2나노 극저온 GAA의 트랜지스터·배선 공동 최적화 | finance-industry | 921 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 11-03 | `2026-11-03-unicorn-colon-cancer-news.mdx` | 수술 전 이중 면역요법의 대장암 신호 | health-lifestyle | 953 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 11-03 | `2026-11-03-tribo-seq-active-trna-news.mdx` | 번역 중인 tRNA만 읽는 tRIBO-seq | research-methods-tools | 1161 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 11-02 | `2026-11-02-skillharm-agent-skills-news.mdx` | 에이전트 스킬이 공격면이 되는 순간 | ai-machine-learning | 1083 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 11-02 | `2026-11-02-discotrace-answer-strategies-news.mdx` | LLM 답변 전략은 왜 서로 닮았나 | ai-machine-learning | 915 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 11-01 | `2026-11-01-perinatal-neuron-selection-news.mdx` | 출생 전후 사라지는 유전체 이상 뉴런 | health-lifestyle | 837 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 11-01 | `2026-11-01-pbs-infrared-imager-news.mdx` | CMOS 위에서 자란 PbS 적외선 카메라 | software-engineering-cs | 848 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 10-31 | `2026-10-31-subvolt-hzo-dram-capacitor-news.mdx` | 0.6V HZO가 DRAM 문턱을 넘나 | finance-industry | 973 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 10-31 | `2026-10-31-self-reinforcing-co2-catalyst-news.mdx` | 1,000시간을 버틴 반응성 CO₂ 촉매 | finance-industry | 847 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 10-30 | `2026-10-30-surgical-robot-adaptive-autonomy-news.mdx` | 시야가 흐려질 때 수술로봇 자율성을 낮추다 | robotics-embedded | 739 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 10-30 | `2026-10-30-just-action-models-news.mdx` | 미래 영상을 만들지 않는 로봇 foresight | robotics-embedded | 730 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 10-29 | `2026-10-29-existing-grid-colocation-pnas-news.mdx` | 기존 발전소 접속점에 597GW를 더하다 | finance-industry | 1900 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 10-29 | `2026-10-29-ai-guided-sam-perovskite-news.mdx` | AI가 고른 27.2% 태양전지 계면분자 | finance-industry | 2108 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 10-28 | `2026-10-28-vera-rubin-oci-availability-news.mdx` | Vera Rubin이 OCI에서 실제 선택지가 됐다 | finance-industry | 1204 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 10-28 | `2026-10-28-iii-nitride-in-sensor-computing-news.mdx` | III-질화물로 센서와 메모리를 합치다 | software-engineering-cs | 1280 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, 본문 “확인 필요” 해소, EN판 |
| 10-27 | `2026-10-27-volga-bladder-cancer-news.mdx` | 방광암 수술 전후 EV·면역요법의 EFS | health-lifestyle | 781 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 10-27 | `2026-10-27-saffron-nsclc-news.mdx` | 오시머티닙 내성 뒤 MET 병용의 생존 신호 | health-lifestyle | 732 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |
| 10-26 | `2026-10-26-traceweaver-web-agent-news.mdx` | TraceWeaver는 웹 에이전트의 지연 제약을 풀까 | ai-machine-learning | 1281 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 10-26 | `2026-10-26-agentic-rl-interference-news.mdx` | 추론과 도구사용은 함께 학습하면 충돌하는가 | ai-machine-learning | 1255 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 10-25 | `2026-10-25-slow-light-silicon-modulator-news.mdx` | 느린 빛으로 줄인 실리콘 변조기 전력 | finance-industry | 1763 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 10-25 | `2026-10-25-chemistry-infused-bandit-electrocatalysis-news.mdx` | 화학 지식을 넣은 촉매 탐색 밴딧 | ai-machine-learning | 1721 | 0 | 없음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, EN판 |
| 10-23 | `2026-10-23-structural-bias-swarm-sim2real-news.mdx` | 군집 강화학습의 심투리얼 간극 줄이기 | robotics-embedded | 464 | 0 | 있음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, 본문 “확인 필요” 해소, EN판 |
| 10-22 | `2026-10-22-low-chloride-zinc-iodine-battery-news.mdx` | 저염화물 전해질의 Ah급 아연-요오드 배터리 | finance-industry | 2153 | 0 | 있음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 상단 후보 헤더 제거, 본문 “확인 필요” 해소, EN판 |
| 10-21 | `2026-10-21-augmented-vision-sensor-news.mdx` | 10마이크로초 비전 센서가 줄인 데이터 | vision-perception-neuroscience | 1118 | 0 | 있음 | 본문 보강(원리·방법·결과·한계), 그림 2–3, 기록 필드 블록→비공개 원장 이관, 상단 후보 헤더 제거, EN판 |

## 범례

- 본문 글자: frontmatter·후보 헤더·기록 필드 블록·링크 URL·공백을 뺀 대략치다. 발행 NEWS 중앙값은 약 6.5k자다(2026-12-15 감사).
- ⚠︎: `category: finance-industry`이지만 파일명·subcategory·태그가 의생명·AI 주제를 가리킨다. 공개 전 분류 체계(`src/data`)에 맞춰 재분류한다.
- 같은 날 공개: 같은 날짜에 이미 공개된 NEWS가 있는지 여부다. 있으면 대표 원고 자리 대신 주제 해설형으로 다듬는다.
