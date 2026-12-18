# Repository evidence and decision log
Date: 2026-12-18 | Audit type: read-only source tree/docs inspection, not an executable build.

Baseline: main commit 4c1e5cb4e6676122bd89274f06adbdcf2c4c0580. Public repository https://github.com/kael-tombo/morengy-game. The existing project already chose Unity. The README describes Unity 2022.3 LTS and URP recommendations. Current tracked files include FighterController, FighterStats, CombatSystem, ComboTracker, GrapplingSystem, InputManager, AIBehavior, AILearningSystem, RivalAI, camera, VFX, HUD, pause, audio, GameManager, CareerMode and additional scripts; four text fighter resource examples. The tree did not show Unity/ProjectSettings, Unity/Packages, scene files, prefab files or actual models/animation/audio needed to reproduce a playable build from that checkout. Absence from Git does not establish absence on the founder's machine. Nothing has been compiled or benchmarked in this capture. First task: locate the actual working Unity project, reconstruct missing tracked config if needed, then import and test in a clean checkout.

## Decisions and conflicts
| ID | Status | Decision / rationale |
|---|---|---|
| ADR-90-01 | Proposed | Unity LTS + URP; reuse current scripts, choose exact version by tested SDK and dependencies. No unsupported migration claim. |
| ADR-90-02 | Proposed | 90-day Founders Edition, 4 fictional fighters / 2 arenas; offline first; prior 8–12 fighter/full roadmap remains expansion vision. |
| ADR-90-03 | Proposed | Avoid HDRP migration because mobile+PS4+deadline are constraints; old roadmap's HDRP objective is historical, not active 90-day guidance. |
| ADR-90-04 | Proposed | Defer complex online multiplayer, rollback, live infrastructure, campaign and advanced grappling; preserve compatible domain boundaries. Old 7–8 month online-first roadmap remains valid as a historical plan, not an accepted requirement for the March release. |
| ADR-90-05 | Proposed | One codebase, platform adapter layer; builds gated by authorization, QA, certification and real device testing. |
| ADR-90-06 | Proposed | First 48h evaluate current code vs UFE; seek explicit licensed platform confirmation; no purchasing commitment. |
| ADR-90-07 | Proposed | Cultural representation/rights gate: fictional launch cast, sourced heritage data, local review; real fighters only with appropriate written permission. |
| ADR-90-08 | Proposed | Release independently by platform if necessary; no false store dates or synthetic gameplay footage. |
| ADR-90-09 | Proposed | March 18 target and week-8 scope freeze; founder to confirm hours, budget, actual project state and platform accounts. |

References: [old roadmap](../../../IMPLEMENTATION_ROADMAP.md), [Unity README](../../../Unity/README.md), [game vision roadmap](../../Vision/website-transformation-v2.1/08-GAME-ROADMAP.md), [design bible v3](../../Vision/2026-12-17-GAME-DESIGN-BIBLE-v3.0.md).

## 48-hour executable checklist
- [ ] Confirm actual Unity project location/version and set up clean reproducible project with ProjectSettings, Packages, .gitignore, .meta files and licensed playable assets. Never include NDA SDK files or secrets.
- [ ] Review compile errors and dependencies; run existing tests or add minimum editmode/playmode smoke tests.
- [ ] Reuse actual combat scripts where sound. Build one graybox training scene, camera, keyboard/gamepad inputs, two simple fighters and full round result/restart.
- [ ] Install Android build tools, use actual target device, record baseline FPS, memory, input feel and thermal limitations.
- [ ] Evaluate framework vs custom with same fight loop; choose based on proven time and rights, not speculative score.
- [ ] Submit PlayStation Partner registration/pitch and investigate PS4 future title approval; confirm dev-kit and console SDK access without sharing NDA materials in public.
- [ ] Create or verify Steam, Google Play, Apple enrollment, Mac/iOS device access and timeline.
- [ ] Timebox art pipeline: one rig, one tested clip, one texture preset, one modular arena.
- [ ] Founder approves minimum features, hours, budget, release fallback and heritage consent workflow.

## Launch acceptance criteria
- Each released platform has a verified installable build, correct input and controller behavior, round completion, repeat matches, training/simple arcade, save/settings, locale strings and no severity-1 issues.
- Establish a test device matrix and performance target; profile physical devices; console test/certification through authorized developer resources. No confidential details here.
- Review every named person, voice, music, model and regional claim; provenance + permission register; no copied game content. Fictional character names/biographies explicitly fictional.
- Store metadata, screenshots/trailer, rating, privacy and support information reflect actual build; review status recorded with date/owner.
- Release candidate tagged and build provenance documented (version, commit, SDK/engine reference without restricted detail, package hash, QA summary).
- Keep a worklog with date, commitment, blockers, decisions and evidence. Unvalidated platforms show "planned" or "in testing", not "available".
