# MORAINGY — 90-day multiplatform launch strategy
Planning baseline: 18 December 2026 → 18 March 2027 (90 elapsed days). Founder asks to ship on PS5, PS4, Mobile and PC. Mobile is interpreted as Android + iOS, PC as Windows/Steam; confirm these targets. A commercial release on all platforms is an aspiration, not an externally assured date.

## Engine and platform route
Unity 6 LTS + URP, exact patch gated by supported SDK versions and compatibility testing. Existing Unity C# implementation is an accelerator but not proof of a playable game. Avoid maintaining separate games. Unity normally requires Pro (or an applicable preferred-platform key) and approved developer status to get licensed closed-platform modules. Unreal Engine supports PS4/PS5 and requires approved access, NDA and source-build workflow. Godot's console technology transition is expected in 2027; third-party ports vary by target and license. Flax lists PS4/PS5/mobile/PC but smaller production ecosystem. See [sources](05-SOURCES.md).

| Platform | Planned path | Release gate |
|---|---|---|
| PS5 | Unity authorized platform module | approved developer, accepted project, SDK/dev/test kit, compliant build, certification and release scheduling |
| PS4 | Unity authorized platform module | verify new-title submission eligibility and SDK support for March 2027; approved access, hardware and certification |
| Windows PC | Steam / Windows build | functioning build, onboarding, store review, input and performance |
| Android | Google Play AAB | signing, device testing, policy, production access and review |
| iOS | Apple App Store | Apple membership, macOS/Xcode access, iPhone test, policy/review |

## Critical path: PlayStation
Apply at https://partners.playstation.net/ now. Prepare brief pitch: studio/team, game and design, release target, platforms, why it matters and how it plays. Wait for registration approval; sign applicable agreements; request proper licensed SDK and test/development hardware; integrate on-device; complete certification and store scheduling. Sony's public hardware loan announcement allows qualifying newly registered partners with accepted concepts to request a PS5 dev kit and test kit on terms; confirm current Madagascar eligibility, shipment, access and return obligations. A retail console is not a substitute for a developer kit. Do not put restricted platform SDKs, NDA documents, or credentials in the public repository. Confirm PS4 timing directly through approved channels; no claim made that Sony has approved anything.

![Critical path](diagrams/critical-path.svg)

## Proposed release: Founders Edition
- Original stylized-realistic 3D fighters with constrained fighting movement; validate 2.5D lane vs free 3D camera in the first two days. Four original fighters and two distinctive Malagasy arenas (choose regions with local review; no licensed real person needed for launch).
- Complete 1v1 offline match loop: responsive light/heavy attack, guard, dodge, counter, readable combos, stamina, knockdown/round outcomes. Quick Fight, Arcade, Training; three opponent difficulty levels proposed, adjust from existing four only if needed.
- Local versus on PC/consoles if input and compliance gates pass. Gamepad, keyboard and mobile touch.
- Malagasy, French, English localizations; settings, accessibility, subtitles, simple unlocks/save, fighter biographies and in-game culture. Historical claims sourced; original fiction clearly distinguished from factual heritage. Original or licensed Malagasy-inspired music, not existing game assets.
- Defer online/ranked/cross-play, large campaign, open-world, huge roster, extensive customization, advanced grappling/motion capture, live service and runtime generative AI. A good four-fighter game beats forty unfinished fighters.
- This is a narrower proposed release than the existing GDD and 7–8 month online-first roadmap. Keep them as long-term vision. No unapproved representations or unlicensed likenesses, voices, outfits or recordings.

## Cross-platform game architecture
![Architecture](diagrams/platform-architecture.svg)

```mermaid
flowchart TD
  Game["Unity LTS / C# / URP"] --> Combat["Combat: rules, timing, combos, damage"]
  Game --> Animation["Animation, IK, camera, VFX"]
  Game --> Modes["AI, rounds, training, arcade"]
  Game --> Content["Fighters, arenas, audio, MG/FR/EN, heritage"]
  Combat --> Adapters["Platform abstraction: input, quality, storage, SDK"]
  Animation --> Adapters
  Modes --> Adapters
  Content --> Adapters
  Adapters --> PS5["PS5"]
  Adapters --> PS4["PS4"]
  Adapters --> Mobile["Android / iOS"]
  Adapters --> PC["Windows / Steam"]
```
One codebase, common rules/match state and data, presentation/quality presets plus platform adapters for controls, persistence, platform features, builds, controller connection/pause behavior. Fixed combat tick, stable input queue; do not claim Unity physics is cross-device deterministic without tests. Use platform modules/conditional builds and CI for permitted targets. Preserve Blender source files and lawful portable export artifacts; use Git LFS where appropriate. No cloud/backend necessary for offline core.

## Combat framework experiment: first 48 hours
Candidate Universal Fighting Engine (UFE): https://www.ufe3d.com/. Evaluate exact current engine compatibility, URP, mobile/PS4/PS5 support with official confirmation, source-code access and commercial/redistribution terms, touch and gamepad, data/animation requirements, playable loop effort and vendor lock-in. Existing repository already has combat source; benchmark against that implementation. Do not purchase solely because this conversation named the framework. No compatibility verified for the exact target SDK. If neither proven, implement a small custom original combat scope; avoid broad rewrite and duplication.

## AI-assisted solo-studio structure
Founder/game director owns priorities, decisions, cultural authenticity, rights and final review. Central Intelligence may orchestrate workstreams: gameplay engineering (moves/rules), animation (rigs/clips), character/environment art, technical art (mobile budget), platform engineering (authorized SDK/build adapters), QA (unit/playmode/device regressions), release engineering (CI/store readiness), audio and cultural research (human validation). Agents are assistance, not guaranteed autonomous staff; constrained capacity and review overhead must be scheduled.

| Work | Candidate tools (not confirmed licenses) |
|---|---|
| Coding / orchestration | Claude Code, Codex, OpenCode, Central Intelligence |
| Engine / IDE | Unity, Rider, Visual Studio, VS Code |
| Modeling | Blender, Meshy, Tripo, MakeHuman |
| Rig / animation | Blender, Mixamo, AccuRig |
| Mocap | Rokoko, DeepMotion, licensed human recordings |
| Concept art / texturing | ImageGen, Substance 3D, ArmorPaint |
| Audio | Audacity, Reaper, original local musicians |
| Source/builds | GitHub, Git LFS, GitHub Actions, Unity Build Automation |
| Docs | Markdown, design bible, diagrams; retain worklog and evidence |
Use only lawful original/authorized assets; confirm AI vendor commercial terms; optimize meshes/textures, consistent humanoid rigs, build-time import checks and cultural review. Sources/rights per asset, no unsupported game screenshots.

## 13-week schedule (planning windows)
| Week | Deliverable | Gate |
|---|---|---|
| 1 (Dec 18–24) | Engine/version choice, existing code audit, framework spike, store/PS registration | clean import, runnable test scene or documented blockers |
| 2 | Two placeholders fighting on PC and Android; touch/gamepad | actual build and device trace |
| 3 | Complete minimum combat and round rules | test attacks/guards/dodges/combos; no severe stuck states |
| 4 | Vertical slice with one coherent arena and fight | playtest feedback, profile baseline, store screenshots only from real build |
| 5 | Four original fighters | shared animation rig, distinct silhouettes, balance |
| 6 | Two arenas, source/rights and cultural review | performance presets, approved claims |
| 7 | Arcade, training and CPU | full game loop and mode tests |
| 8 | HUD, sound, locale, controller, local save | **feature freeze** |
| 9 | Platform builds if approved access/hardware available | authorized on-device run, store package prep |
| 10 | Optimization/closed testing | device cohort, memory/frame pacing and crash triage |
| 11 | Release candidate, regression tests, submissions where ready | no open critical issues, compliance evidence |
| 12 | Review feedback, certification fixes, launch assets | no major features, approved store copy |
| 13 (through Mar 18) | Release on approved platforms; report pending platforms truthfully | per-platform go/no-go; hotfix path |

Parallel tracks: registrations and store setup start week one; combat weeks 1–4; characters/arenas weeks 2–6; modes weeks 4–7; platform builds throughout; optimization weeks 7–12; QA weeks 4–13; submission work early, never reserve certification only for last week. Exact console timing is unconfirmed. Feature freeze at end of week 8.

## Performance targets (not measured)
| Target | Low-end mobile | PS4 | PS5 | PC |
|---|---:|---:|---:|---:|
| Render FPS | 30 | 60 | 60 | 60+ |
| Resolution | dynamic around 720p | up to 1080p | up to 4K | scalable |
| Quality | low/med | medium | high | scalable |
| Controls | touch | DualShock | DualSense | keyboard/gamepad |
| Online requirement | none | none | none | none |
Quality tiers: tex sizes/LOD, shadows, crowds, particles, baked lighting, pooled effects; avatar skinning and GC profile. Track frame times, latency, memory, package size, thermal behavior, crash-free match completions and visual readability. No performance claims until physically tested, including consoles.

## Distribution onboarding
Steamworks https://partner.steamgames.com/steamdirect : USD 100 per product, listed 21-day waiting period for applicable new titles, public coming-soon page at least two weeks, allow review time. Google Play https://play.google.com/console/ : applicable new personal accounts require 12 opted-in closed testers continuously for 14 days before applying for production access; start early. Apple https://developer.apple.com/programs/ : USD 99 annual membership, enrollment, TestFlight and signed iOS build, verify country enrollment/payment availability and Mac hardware. No account actions executed. Check official docs at submission.

## Illustrative 90-day budget / calculator assumptions
| Line | Example USD |
|---|---:|
| Steam Direct | 100 |
| Apple membership | 99 |
| Game assets / frameworks | 500 |
| AI tools 150/mo × 3 | 450 |
| Freelancers, animation, QA | 1000 |
| Unity Pro three payments at 210/mo | 630 |
| **Example 90-day expenditure** | **2779** |
Formula: 100 + 99 + assets + 3×AI monthly + outsourcing + (3×210 if Pro needed). Prior calculator ranges: assets 0–2000, AI monthly 0–600, outsourcing 0–10000. These are not vendor quotes or approved spend. Unity lists USD 210/month on an annual contract; three payments do NOT cap the commitment (12×210 = USD 2520 at that billing rate, verify offer). Check eligibility for platform key. Excludes Google enrollment, taxes, costs of hardware, porting/certification support, travel, local talent/rights, contingency, marketing and paid founder labor. Confirm costs and actual available budget before purchase.

## Honest feasibility
Small polished combat prototype: high feasibility if existing code integrates. PC & Android release achievable with strict scope; iOS conditional on hardware/accounts; PS4/PS5 commercial release challenging and external gates unknown; simultaneous all-platform commercial release very ambitious; full AAA vision not realistic within 90 days. Stagger public launch PC/Android then iOS/PlayStation if needed. Do not confuse compiling with store acceptance. No guarantee.

## Four open founder questions
1. Already a Sony-approved developer?
2. Playable prototype today or only scaffolding?
3. Actual maximum production budget?
4. Full-time or alongside other employment?
