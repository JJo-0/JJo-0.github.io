# Antigravity Robotics 해부 연재 마스터 문서

기준일: 2026-12-29 (KST)
시리즈 ID: `antigravity-robotics` (`Antigravity Robotics 해부` / `Antigravity Robotics Deep Dive`)
총 계획 편수: 24편 (`00`–`23`, 6개 Part)

## 1. 업스트림 원문 기준점

| 저장소 | 고정 커밋 | 커밋 시각 (UTC) | 버전 / 비고 | 라이선스 |
|---|---|---|---|---|
| `google-deepmind/robotics-antigravity-plugin` | `d4a1de712f7be21e3838fe1a67ae9b92c97361bb` | `2026-12-18T18:50:30Z` | v0.2.0, 5개 플러그인·176개 blob·자체 스킬 28개 | Apache-2.0 (`Copyright 2026 Google LLC`) |
| `google-deepmind/mujoco` (`doc/skills/`) | `7e342349194d4748a916011d7e6292dac700640c` | `2026-12-29T10:11:54Z` | Marketplace 번들 MuJoCo API 스킬 7종 + 업스트림 `deformables` (총 14파일) | Apache-2.0 |
| `CAD and Simulation` (`cad`) | 해당 없음 (비공개) | — | Antigravity Marketplace 전용 (`antigravity-plugins-official`); 2026-12-29 기준 공개 GitHub 저장소 없음. 23편에서는 검증된 마켓플레이스 문서와 교차 플러그인 계약만 근거로 투명하게 정리 (원문 토글 0건, 임의 복원 없음) | 확인 필요 |

## 2. 플러그인별 파일 인벤토리 (`d4a1de71`)

| 디렉터리 / 플러그인 | 전체 blob | 스킬 수 | 규칙 수 | 사이드카 | 레퍼런스 | Python 스크립트 |
|---|---:|---:|---:|---:|---:|---:|
| `_root` (README, plugins.json, LICENSE, CONTRIBUTING, .gitignore, overview.png) | 6 | 0 | 0 | 0 | 0 | 0 |
| `robotics_overview` (`robotics-overview`) | 5 | 2 | 0 | 0 | 0 | 0 |
| `robotics_planning_and_control` (`robotics-planning-and-control`) | 66 | 13 | 1 | 0 | 8 | 35 |
| `robotics_simulation` (`robotics-simulation`) | 66 | 10 (+7 번들) | 2 | 1 (4파일) | 1 | 42 |
| `human_robot_interaction` (`human-robot-interaction`) | 20 | 1 | 0 | 0 | 0 | 3 |
| `robotics_hardware_design` (`robotics-hardware-design`) | 13 | 2 | 0 | 0 | 1 | 2 |
| **합계** | **176** | **28 (+7 = 35)** | **3** | **1** | **10** | **82** |

## 3. 연재 로드맵 및 진행 상태

| 편 | Part | 제목 (KO) | 다루는 원문/스킬 | 상태 |
|---:|---:|---|---|---|
| 00 | 1 | 전체 지도, Robotics Overview, 그리고 규칙 3종 총정리 | root README/plugins.json, `robotics_overview/*`, `physical_robot_safety.md`, `mujoco_studio_workflow.md`, `mujoco_asset_standards.md` | 머지 완료 (PR #415, `46054874`) |
| 01 | 2 | Planning & Control 개요와 SO-101 브링업 | `robotics_planning_and_control/README.md`, `plugin.json`, `so101-bringup` | 머지 완료 (PR #416, `93806387`) |
| 02 | 2 | 양팔·모바일 XLeRobot 브링업 | `xlerobot-bringup` | 머지 완료 (PR #418, `e9ddca06`) |
| 03 | 2 | I2RT YAM 브링업과 Mink+DAQP 6-DoF IK | `i2rt-yam-bringup`, `i2rt-yam-ik` | 머지 완료 (PR #418, `e9ddca06`) |
| 04 | 2 | Franka FR3 Duo 제어 ① — 아키텍처·안전·세션·모델 | `fr3-duo-control` (전반) | 머지 완료 (PR #418, `e9ddca06`) |
| 05 | 2 | Franka FR3 Duo 제어 ② — 암·그리퍼·카메라·VQA·REPL | `fr3-duo-control` (후반) | 머지 완료 (PR #418, `e9ddca06`) |
| 06 | 3 | 단일 ChArUco 시트 캘리브레이션 ① — 핵심 솔버와 엣지 와이어프레임 | `charuco-calibration` (`charuco_lib.py`, `edge_wireframe_fit.py`) | 머지 완료 (PR #419, `44e7bf18`) |
| 07 | 3 | 단일 ChArUco 시트 캘리브레이션 ② — 범용 러너·YAM/Trossen·대시보드 | `charuco-calibration` (`calibration_runner.py`, `yam_*`, `trossen_*`, `wave_dashboard.py`) | 머지 완료 (PR #419, `44e7bf18`) |
| 08 | 3 | 보드리스 캘리브레이션·RGB 3D 로컬라이제이션·시각 서보잉 | `workspace-calibration`, `rgb-object-localization`, `visual-servoing` | 머지 완료 (PR #419, `44e7bf18`) |
| 09 | 3 | 충돌 회피 6-DoF 모션 플래닝 | `motion-planning` (`motion_planner.py`) | 머지 완료 (PR #419, `44e7bf18`) |
| 10 | 3 | 픽앤플레이스·영속 로봇 REPL·영상 기반 반복 디버깅 | `pick-and-place`, `robot-repl`, `iteration` | 머지 완료 (PR #419, `44e7bf18`) |
| 11 | 4 | Robotics Simulation 개요와 MuJoCo Studio 사이드카 | `robotics_simulation/README.md`, `plugin.json`, `sidecars/mujoco_studio`, `mujoco-studio-sidecar` | 머지 완료 (PR #420, `61f043f6`) |
| 12 | 4 | 번들 MuJoCo API 스킬 ① — Python·MjSpec·Studio·GUI | `mujoco/doc/skills/{python,spec_editing,studio,gui}` | 머지 완료 (PR #420, `61f043f6`) |
| 13 | 4 | 번들 MuJoCo API 스킬 ② — 렌더링·GPU 가속·패리티·변형체 | `mujoco/doc/skills/{rendering,accelerated,parity,deformables}` | 머지 완료 (PR #420, `61f043f6`) |
| 14 | 4 | Blender PBR 에셋·10시나리오 물리 감사·턴테이블 렌더 | `blender-creation`, `mujoco-audit`, `mujoco-showcase-shot` | 머지 완료 (PR #420, `61f043f6`) |
| 15 | 4 | 선언적 태스크 저작과 검증 | `task-studio` | 머지 완료 (PR #420, `61f043f6`) |
| 16 | 4 | 안전한 여기 궤적과 동역학 시스템 식별 | `sysid-excitation` | 머지 완료 (PR #420, `61f043f6`) |
| 17 | 5 | MuJoCo Playground 실기 전이와 GPU RL 학습 | `mujoco-playground`, `mujoco-playground-rl` | 완료 (Part 5–6, `content/antigravity-robotics-part5-6`) |
| 18 | 5 | Sim-to-Real Gauntlet — T0–T4 섭동·안전 채점·MCAP | `sim2real-gauntlet` | 완료 (Part 5–6, `content/antigravity-robotics-part5-6`) |
| 19 | 5 | Sim-to-Real 반복 튜닝과 크리틱 루브릭 | `sim2real-iteration` | 완료 (Part 5–6, `content/antigravity-robotics-part5-6`) |
| 20 | 6 | Human-Robot Interaction — 영상 기반 제스처 모방과 Gemini 크리틱 | `human_robot_interaction/*`, `gesture-refinement` | 완료 (Part 5–6, `content/antigravity-robotics-part5-6`) |
| 21 | 6 | Robotics Hardware Design ① — 출력 검증과 오목 충돌 분해 | `robotics_hardware_design/README.md`, `plugin.json`, `printable-cad-to-mujoco` | 완료 (Part 5–6, `content/antigravity-robotics-part5-6`) |
| 22 | 6 | Robotics Hardware Design ② — 하드웨어-스킬 공동 설계와 제작 팩 | `hardware-skill-codesign` | 완료 (Part 5–6, `content/antigravity-robotics-part5-6`) |
| 23 | 6 | 동반 CAD and Simulation 플러그인 연계 가이드 | `cad` (비공개 마켓플레이스 문서 기반 정리, 원문 토글 0건) | 완료 (Part 5–6, `content/antigravity-robotics-part5-6`) |

## 4. 최종 원문 커버리지 요약 (`spaceship-ui/src/data/antigravity-robotics/manifest.json`)

| 출처 저장소 | 고정 커밋 | 편입 파일 수 | 제외 항목 / 비고 |
|---|---|---:|---|
| `google-deepmind/robotics-antigravity-plugin` | `d4a1de712f7be21e3838fe1a67ae9b92c97361bb` | **142 / 142** | 전체 176개 blob 중 바이너리 미디어 31건 및 메타 파일 3건(`.gitignore`, `CONTRIBUTING.md`, `LICENSE`)을 제외한 모든 텍스트·코드 파일 편입 |
| `google-deepmind/mujoco` (`doc/skills/`) | `7e342349194d4748a916011d7e6292dac700640c` | **14 / 14** | Marketplace 번들 API 스킬 7종 + 업스트림 `deformables` 스킬·레퍼런스·스크립트 전량 편입 |
| `CAD and Simulation` (`cad`) | — | **0 (공개 저장소 없음)** | 2026-12-29 기준 Antigravity Marketplace 전용; 23편에서 검증된 마켓플레이스 설명 및 교차 플러그인 계약만 투명하게 기록 |
| **합계** | — | **156 / 156 (100%)** | SHA-256 해시·바이트·줄 수·KO/EN 1:1 토글 매칭·0 orphan 검증 통과 |

### Part별 누적 현황

- **Part 1 (00편, PR #415 `46054874`)**: +9파일 (누적 9)
- **Part 2 (01–05편, PR #416 `93806387` + PR #418 `e9ddca06`)**: +37파일 (누적 46)
- **Part 3 (06–10편, PR #419 `44e7bf18`)**: +21파일 (누적 67)
- **Part 4 (11–16편, PR #420 `61f043f6`)**: +53파일 (누적 120)
- **Part 5 (17–19편, `content/antigravity-robotics-part5-6`)**: +22파일 (누적 142)
- **Part 6 (20–23편, `content/antigravity-robotics-part5-6`)**: +14파일 (누적 **156**)

## 5. 무결성 검증

`spaceship-ui/scripts/antigravity-robotics-sources.test.mjs` (`content:check` 연동)가 매 CI 실행마다 다음을 강제한다:

1. `manifest.json`의 **156개** 고정 원문 파일 전량의 바이트 길이, SHA-256 해시, 줄 수, 40자 커밋 고정 `githubUrl`, 한글 미혼입, `HTML_BLOCK_START` 미해당 여부.
2. `antigravity-robotics-series.json`의 6개 Part / 24편(`00`–`23`) 연속 `order` 및 한영 제목 완비 여부.
3. 24쌍(총 48편) KO/EN 포스트의 `<VerbatimSourceToggle id="...">` 순서 1:1 일치, 알 수 없는 ID 부재, **미사용(orphan) 원문 파일 0건**.
