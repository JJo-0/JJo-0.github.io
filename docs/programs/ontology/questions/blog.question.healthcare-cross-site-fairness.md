---
id: blog.question.healthcare-cross-site-fairness
type: ResearchQuestion
label_ko: 의료 영상의 기관 간 일반화
label_en: Cross-site generalization in medical imaging
summary_ko: 한 기관에서 성능과 공정성이 좋은 의료 영상 모델이 다른 기관과 인구집단에서도 그 성질을 유지하는가?
summary_en: Does a medical-imaging model that performs well and fairly at one site retain those properties across other sites and populations?
criterion_ko: 외부 기관과 집단별 오류·보정을 확인하고 적용 목적별 문턱값을 기록한다. 후향적 영상 분류 결과, 전향적 검증, 실제 진료 결과에 미친 영향은 별도의 근거로 관리한다.
criterion_en: Evaluate external-site and subgroup errors and calibration, recording thresholds for the intended use. Manage retrospective classification, prospective validation, and effects on clinical outcomes as separate evidence.
status: research_question
source_checked_at: 2026-12-04
relations:
  evidence_from: [blog.source.medical-imaging-generalization-2024]
  in_research_area: [blog.research-area.healthcare]
---
# 의료 영상의 기관 간 일반화

한 기관에서 성능과 공정성이 좋은 의료 영상 모델이 다른 기관과 인구집단에서도 그 성질을 유지하는가?
