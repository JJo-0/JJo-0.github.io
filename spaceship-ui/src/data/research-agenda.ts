export interface LocalizedResearchText {
  ko: string;
  en: string;
}

export interface ResearchSource {
  id: string;
  title: string;
  authors: string;
  year: number;
  venue: string;
  kind: 'review' | 'paper' | 'report' | 'framework';
  url: string;
  version?: string;
  role: LocalizedResearchText;
  checkedAt: string;
  inspection: 'metadata-and-abstract' | 'metadata-and-overview';
}

export interface ResearchAgenda {
  areaId: string;
  question: LocalizedResearchText;
  scope: LocalizedResearchText;
  sources: ResearchSource[];
  validation: LocalizedResearchText[];
  status: 'literature-question';
}

// These are literature questions and starting references, not completed replications.
// Keep the source date/version distinct from the date its metadata was checked.
export const RESEARCH_AGENDA: ResearchAgenda[] = [
  {
    areaId: 'robotics-autonomous-systems',
    question: {
      ko: '학습한 제어기는 센서 오차와 예측 밖의 상황에서도 안전 조건을 지킬 수 있는가?',
      en: 'Can a learned controller preserve safety constraints under sensing errors and unexpected conditions?',
    },
    scope: {
      ko: '제어·계획·강화학습이 사용하는 모델과 가정을 비교하고, 실제 로봇에서 확인할 조건을 정리합니다.',
      en: 'Compare the models and assumptions used in control, planning and reinforcement learning, then identify what needs validation on a physical robot.',
    },
    sources: [
      {
        id: 'brunke-2022-safe-learning',
        title: 'Safe Learning in Robotics: From Learning-Based Control to Safe Reinforcement Learning',
        authors: 'Brunke et al.',
        year: 2022,
        venue: 'Annual Review of Control, Robotics, and Autonomous Systems',
        kind: 'review',
        url: 'https://doi.org/10.1146/annurev-control-042920-020211',
        version: 'Vol. 5, pp. 411–444; preprint 2021',
        role: {
          ko: '학습 기반 제어와 안전 강화학습의 보장·가정·평가 방법을 비교할 출발 문헌입니다.',
          en: 'A starting review for comparing guarantees, assumptions and evaluation methods in learning-based control and safe reinforcement learning.',
        },
        checkedAt: '2026-12-04',
        inspection: 'metadata-and-abstract',
      },
    ],
    validation: [
      {
        ko: '안전 조건, 센서 지연·오차의 범위, 제어 주기를 실험 전에 명시합니다.',
        en: 'Specify safety constraints, sensing delay and error bounds, and the control period before an experiment.',
      },
      {
        ko: '가림·모델 불일치·분포 변화에서 제약 위반과 정지·복구 동작을 함께 확인합니다.',
        en: 'Evaluate constraint violations together with stopping and recovery under occlusion, model mismatch and distribution shifts.',
      },
    ],
    status: 'literature-question',
  },
  {
    areaId: 'vision-pose-human-perception',
    question: {
      ko: '가림과 카메라 변화 속에서 3D 자세와 미래 움직임을 얼마나 신뢰할 수 있는가?',
      en: 'How reliable are 3D pose estimates and motion forecasts under occlusion and camera changes?',
    },
    scope: {
      ko: '2D 관측에서 3D 자세를 복원하는 문제와 미래 동작을 예측하는 문제를 구별하고, 오차가 후속 판단에 미치는 영향을 살핍니다.',
      en: 'Separate reconstructing 3D pose from 2D observations from forecasting future motion, and trace how errors affect downstream decisions.',
    },
    sources: [
      {
        id: 'pavllo-2019-videopose3d',
        title: '3D Human Pose Estimation in Video With Temporal Convolutions and Semi-Supervised Training',
        authors: 'Pavllo et al.',
        year: 2019,
        venue: 'CVPR',
        kind: 'paper',
        url: 'https://openaccess.thecvf.com/content_CVPR_2019/html/Pavllo_3D_Human_Pose_Estimation_in_Video_With_Temporal_Convolutions_and_CVPR_2019_paper.html',
        version: 'CVPR 2019; preprint 2018',
        role: {
          ko: '시간축의 2D 관절 관측으로 3D 자세를 추정하는 VideoPose3D의 가정과 평가 설정을 읽습니다.',
          en: 'Read the assumptions and evaluation setup of VideoPose3D, which estimates 3D pose from temporal sequences of 2D joint observations.',
        },
        checkedAt: '2026-12-04',
        inspection: 'metadata-and-abstract',
      },
    ],
    validation: [
      {
        ko: '관측 누락·카메라 외부 파라미터 오차·낯선 동작을 나누어 오차와 불확실성을 기록합니다.',
        en: 'Record errors and uncertainty separately for missing observations, camera extrinsic errors and unfamiliar motions.',
      },
      {
        ko: '평균 관절 오차와 위험한 순간의 최대 오차를 구별하고, 예측 시간별 결과를 확인합니다.',
        en: 'Distinguish average joint error from the largest errors at critical moments and evaluate each forecasting horizon.',
      },
    ],
    status: 'literature-question',
  },
  {
    areaId: 'ml-foundations-evaluation',
    question: {
      ko: '높은 벤치마크 점수와 신뢰할 수 있는 현실 판단은 어떻게 구별하는가?',
      en: 'How do we distinguish a high benchmark score from reliable decisions in deployment?',
    },
    scope: {
      ko: '정확도·확률 보정·분포 밖 일반화의 질문을 나누고, 데이터와 평가 절차가 결론에 주는 영향을 추적합니다.',
      en: 'Separate accuracy, probability calibration and generalization under distribution shifts, and trace how data and evaluation procedures shape conclusions.',
    },
    sources: [
      {
        id: 'guo-2017-calibration',
        title: 'On Calibration of Modern Neural Networks',
        authors: 'Guo et al.',
        year: 2017,
        venue: 'ICML',
        kind: 'paper',
        url: 'https://proceedings.mlr.press/v70/guo17a.html',
        role: {
          ko: '예측 확률과 실제 정답률의 관계, 그리고 사후 보정의 평가 조건을 읽습니다.',
          en: 'Examine the relation between predicted confidence and empirical correctness, and the conditions used to evaluate post-hoc calibration.',
        },
        checkedAt: '2026-12-04',
        inspection: 'metadata-and-abstract',
      },
      {
        id: 'koh-2021-wilds',
        title: 'WILDS: A Benchmark of in-the-Wild Distribution Shifts',
        authors: 'Koh et al.',
        year: 2021,
        venue: 'ICML',
        kind: 'paper',
        url: 'https://proceedings.mlr.press/v139/koh21a.html',
        role: {
          ko: '장소·시간·관측 환경이 바뀌는 평가에서 학습 분포와 시험 분포를 어떻게 구분하는지 확인합니다.',
          en: 'Inspect how training and test distributions are separated when locations, time periods or observation environments change.',
        },
        checkedAt: '2026-12-04',
        inspection: 'metadata-and-abstract',
      },
    ],
    validation: [
      {
        ko: '데이터 중복·오염, 분할 기준, 비교 모델, 평가 비용을 기록합니다.',
        en: 'Record data overlap and contamination checks, split criteria, baselines and evaluation costs.',
      },
      {
        ko: '평균 성능과 집단별 실패를 함께 보고, 분포가 바뀐 뒤 확률 보정도 다시 확인합니다.',
        en: 'Report subgroup failures alongside average performance and reassess calibration after a distribution shift.',
      },
    ],
    status: 'literature-question',
  },
  {
    areaId: 'ai-consciousness-governance',
    question: {
      ko: 'AI의 지능·의식·위험을 각각 어떤 증거로 판단할 것인가?',
      en: 'What evidence should inform separate judgments about AI capability, consciousness and risk?',
    },
    scope: {
      ko: '행동·구조·인과적 증거와 적용 맥락을 구분하여, 무엇을 관찰했고 어떤 판단이 남아 있는지 기록합니다.',
      en: 'Separate behavioral, structural and causal evidence from the deployment context, recording what was observed and which judgments remain open.',
    },
    sources: [
      {
        id: 'butlin-2023-consciousness',
        title: 'Consciousness in Artificial Intelligence: Insights from the Science of Consciousness',
        authors: 'Butlin et al.',
        year: 2023,
        venue: 'arXiv report',
        kind: 'report',
        url: 'https://arxiv.org/abs/2308.08708v3',
        version: 'v3 · 2023-08-22',
        role: {
          ko: '2023년 보고서의 이론 기반 지표와 평가 가정을 읽고, 새 시스템에 적용할 때 필요한 증거를 묻습니다.',
          en: 'Read the theory-based indicators and assessment assumptions in the 2023 report, then ask what evidence is needed to apply them to a new system.',
        },
        checkedAt: '2026-12-04',
        inspection: 'metadata-and-abstract',
      },
      {
        id: 'nist-2023-ai-rmf',
        title: 'Artificial Intelligence Risk Management Framework (AI RMF 1.0)',
        authors: 'NIST',
        year: 2023,
        venue: 'NIST AI 100-1',
        kind: 'framework',
        url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf',
        version: '1.0 · 2023-01',
        role: {
          ko: '이 판본의 위험 관리 기능과 사용 맥락을 살펴보고, 능력 평가와 운영 판단을 연결할 항목을 정리합니다.',
          en: 'Review the risk-management functions and use contexts in this edition, and identify what connects capability evaluation to operational decisions.',
        },
        checkedAt: '2026-12-04',
        inspection: 'metadata-and-overview',
      },
    ],
    validation: [
      {
        ko: '자기보고·행동·내부 구조·인과 개입 중 실제로 확보한 증거와 대안 설명을 구분합니다.',
        en: 'Distinguish the evidence actually available from self-reports, behavior, internal structure and causal interventions, and record alternative explanations.',
      },
      {
        ko: '평가한 모델·버전·환경·시점을 명시하고, 능력·의식·위험 판단의 근거를 각각 남깁니다.',
        en: 'Specify the model, version, environment and assessment date, with separate evidence for capability, consciousness and risk judgments.',
      },
    ],
    status: 'literature-question',
  },
];
