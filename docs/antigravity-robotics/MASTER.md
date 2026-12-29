# Antigravity Robotics 해부 연재 마스터 문서

기준일: 2026-12-29 (KST)
시리즈 ID: `antigravity-robotics` (`Antigravity Robotics 해부` / `Antigravity Robotics Deep Dive`)
총 계획 편수: 24편 (`00`–`23`, 6개 Part)

## 1. 업스트림 원문 기준점

| 저장소 | 고정 커밋 | 커밋 시각 (UTC) | 버전 / 비고 | 라이선스 |
|---|---|---|---|---|
| `google-deepmind/robotics-antigravity-plugin` | `d4a1de712f7be21e3838fe1a67ae9b92c97361bb` | `2026-12-18T18:50:30Z` | v0.2.0, 5개 플러그인·176개 blob·자체 스킬 28개 | Apache-2.0 (`Copyright 2026 Google LLC`) |
| `google-deepmind/mujoco` (`doc/skills/`) | `7e342349194d4748a916011d7e6292dac700640c` | `2026-12-29T10:11:54Z` | Marketplace 번들 MuJoCo API 스킬 7종 + 업스트림 `deformables` (총 14파일) | Apache-2.0 |
| `CAD and Simulation` (`cad`) | 미확보 | — | Antigravity Marketplace 전용 (`antigravity-plugins-official`); 2026-12-29 기준 공개 GitHub 저장소 미확인. 로컬 `~/.gemini/config/plugins/cad` 확보 시 23편에서 분석 | 확인 필요 |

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
| 11 | 4 | Robotics Simulation 개요와 MuJoCo Studio 사이드카 | `robotics_simulation/README.md`, `plugin.json`, `sidecars/mujoco_studio`, `mujoco-studio-sidecar` | PR 준비 중 (`content/antigravity-robotics-part4`) |
| 12 | 4 | 번들 MuJoCo API 스킬 ① — Python·MjSpec·Studio·GUI | `mujoco/doc/skills/{python,spec_editing,studio,gui}` | PR 준비 중 (`content/antigravity-robotics-part4`) |
| 13 | 4 | 번들 MuJoCo API 스킬 ② — 렌더링·GPU 가속·패리티·변형체 | `mujoco/doc/skills/{rendering,accelerated,parity,deformables}` | PR 준비 중 (`content/antigravity-robotics-part4`) |
| 14 | 4 | Blender PBR 에셋·10시나리오 물리 감사·턴테이블 렌더 | `blender-creation`, `mujoco-audit`, `mujoco-showcase-shot` | PR 준비 중 (`content/antigravity-robotics-part4`) |
| 15 | 4 | 선언적 태스크 저작과 검증 | `task-studio` | PR 준비 중 (`content/antigravity-robotics-part4`) |
| 16 | 4 | 안전한 여기 궤적과 동역학 시스템 식별 | `sysid-excitation` | PR 준비 중 (`content/antigravity-robotics-part4`) |
| 17 | 5 | MuJoCo Playground 실기 전이와 GPU RL 학습 | `mujoco-playground`, `mujoco-playground-rl` | planned |
| 18 | 5 | Sim-to-Real Gauntlet — T0–T4 섭동·안전 채점·MCAP | `sim2real-gauntlet` | planned |
| 19 | 5 | Sim-to-Real 반복 튜닝과 크리틱 루브릭 | `sim2real-iteration` | planned |
| 20 | 6 | Human-Robot Interaction — 영상 기반 제스처 모방과 Gemini 크리틱 | `human_robot_interaction/*`, `gesture-refinement` | planned |
| 21 | 6 | Robotics Hardware Design ① — 출력 검증과 오목 충돌 분해 | `robotics_hardware_design/README.md`, `plugin.json`, `printable-cad-to-mujoco` | planned |
| 22 | 6 | Robotics Hardware Design ② — 하드웨어-스킬 공동 설계와 제작 팩 | `hardware-skill-codesign` | planned |
| 23 | 6 | 동반 CAD and Simulation 플러그인 연계 가이드 | `cad` (로컬 확보 시 원문 해부) | planned |

## 4. 고정 원문 목록 (`spaceship-ui/src/data/antigravity-robotics/manifest.json`)

### 00편 (9파일)

- `root-readme` → `README.md` (10,487 B, 213 lines)
- `root-plugins-json` → `plugins.json` (59 B, 7 lines)
- `overview-readme` → `plugins/robotics_overview/README.md` (1,667 B, 25 lines)
- `overview-plugin-json` → `plugins/robotics_overview/plugin.json` (688 B, 21 lines)
- `skill-robotics-overview` → `plugins/robotics_overview/skills/robotics-overview/SKILL.md` (2,429 B, 42 lines)
- `skill-share-example` → `plugins/robotics_overview/skills/share-example/SKILL.md` (2,560 B, 52 lines)
- `rule-physical-robot-safety` → `plugins/robotics_planning_and_control/rules/physical_robot_safety.md` (3,794 B, 68 lines)
- `rule-mujoco-studio-workflow` → `plugins/robotics_simulation/rules/mujoco_studio_workflow.md` (2,956 B, 51 lines)
- `rule-mujoco-asset-standards` → `plugins/robotics_simulation/rules/mujoco_asset_standards.md` (67,604 B, 1,105 lines)

### 01편 (6파일, 누적 15파일)

- `pnc-readme` → `plugins/robotics_planning_and_control/README.md` (4,556 B, 98 lines)
- `pnc-plugin-json` → `plugins/robotics_planning_and_control/plugin.json` (840 B, 25 lines)
- `skill-so101-bringup` → `plugins/robotics_planning_and_control/skills/so101-bringup/SKILL.md` (9,490 B, 152 lines)
- `script-so101-calibrate` → `plugins/robotics_planning_and_control/skills/so101-bringup/scripts/calibrate.py` (25,271 B, 787 lines)
- `script-so101-wave` → `plugins/robotics_planning_and_control/skills/so101-bringup/scripts/wave.py` (27,225 B, 830 lines)
- `script-so101-repl-adapter` → `plugins/robotics_planning_and_control/skills/so101-bringup/scripts/so101_repl_adapter.py` (8,698 B, 257 lines)

## 5. 02편 재개 절차

1. `main` 최신 커밋과 열린 PR을 확인한 뒤 새 브랜치(`content/antigravity-robotics-02`)를 분기한다.
2. `google-deepmind/robotics-antigravity-plugin` (`d4a1de712f7be21e3838fe1a67ae9b92c97361bb`)에서 다음 4개 파일을 바이트 단위로 내려받아 `sources/`와 `manifest.json`에 추가한다:
   - `plugins/robotics_planning_and_control/skills/xlerobot-bringup/SKILL.md`
   - `plugins/robotics_planning_and_control/skills/xlerobot-bringup/scripts/calibrate.py`
   - `plugins/robotics_planning_and_control/skills/xlerobot-bringup/scripts/teleop_wheels.py`
   - `plugins/robotics_planning_and_control/skills/xlerobot-bringup/scripts/test_wheels.py`
3. KO/EN 한 쌍(`antigravity-robotics-02-xlerobot-bringup.mdx` / `en-antigravity-robotics-02-xlerobot-bringup.mdx`)을 집필하고 모든 파일에 `<VerbatimSourceToggle>`을 연결한다.
4. `scripts/normalize_tags_current.py`, `spaceship-ui/site/english-edition.json`에 등록 후 로컬 무의존성 검사와 CI를 통과시킨다.
