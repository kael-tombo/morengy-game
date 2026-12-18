# Unity vs Godot — engine assessment
Date: 2026-12-18. Original question: “Unity vs godot”. This was the initial mobile-first assessment before the founder added a strict three-month PS4/PS5/PC/mobile constraint. Scores are qualitative analyst judgments, not benchmark data.

## Versions and comparison
Unity 6.7 LTS (9 December 2026); Godot 4.8 stable (10 December 2026), per the official release pages [S1–S2](05-SOURCES.md). In Unity, C# is the primary scripting language; Godot offers GDScript, C# and native extensions. Unity has a commercial ecosystem; Godot MIT licensing permits commercial games and engine customization subject to notice obligations.

| Criteria | Unity | Godot |
|---|---|---|
| 2D development | Excellent | Excellent |
| 3D development | Excellent | Very good |
| Mobile 3D gaming | Excellent | Good |
| Character animation / mocap integration | Excellent | Very good / good |
| Fighting game development | Excellent | Good |
| Physics | Excellent | Very good |
| Graphics and lighting | Excellent | Very good |
| Multiplayer ecosystem | Mature | Growing |
| Asset marketplace / AI coding ecosystem | Extensive | Smaller / good |
| Android and iOS publishing | Mature | Good; C# mobile support experimental in cited docs |
| Console publishing | Established, approval gated | Third-party ports; evolving |
| Language | C# | GDScript, C#, C++ |
| Editor resource consumption | Higher | Lower |
| Beginner accessibility | Good | Excellent |
| Engine customization / licensing independence | Limited | Excellent |
| Community | Very large | Growing |

| MORAINGY-specific criterion | Unity /100 | Godot /100 |
|---|---:|---:|
| 3D combat | 96 | 78 |
| Mobile production readiness | 95 | 78 |
| Character animation ecosystem | 97 | 80 |
| AI-assisted solo development | 94 | 81 |
| Assets and plugins | 98 | 67 |
| Multiplayer ecosystem | 90 | 77 |
| Ease of learning | 82 | 94 |
| Lightweight development | 71 | 97 |
| Technological sovereignty | 55 | 100 |
| Long-term cross-platform ecosystem | 95 | 78 |

Original weighted project-fit assessment: **Unity 9.1/10; Godot 8.0/10** (no explicit numerical weight model; not an empirical metric). Later alternative-engine scores are separate judgments with different framing, not a measured change.

## Fighting game needs
Animation blending, retargeting, inverse kinematics, root motion; hitboxes/hurtboxes; unique stances; combos; startup/active/recovery phases; blocks, dodges, knockdowns; dynamic cameras; responsive touch controls; frame-based simulation. Unity's humanoid retargeting/animation ecosystem and asset store can speed generic prototyping. Godot AnimationTree provides blending and state machines. Generic asset animations are not authentic Moraingy recordings; capture and validate real techniques with practitioners over time. Official examples and docs: [S3–S7](05-SOURCES.md).

## Initial mobile rendering proposal
| Target | Low-end | Mid-range | High-end |
|---|---|---|---|
| FPS (goal) | 30 | 60 | 60+ |
| Textures | Low | Medium | High |
| Shadows | Limited | Dynamic | Enhanced |
| Crowd | Simplified | Moderate | Detailed |
| Effects | Minimal | Standard | Cinematic |
Set measurable targets on actual Malagasy market Android devices. Keep simulation independent of presentation and avoid lowering gameplay timing fidelity with graphics presets.

## Skills transfer: Java to Unity C#
Interfaces, generics and OOP transfer readily; Java Streams map conceptually to LINQ, CompletableFuture to Task/async-await, JUnit to Unity Test Framework, Spring component familiarity to GameObject composition (not the same lifecycle). Main learning curve is realtime game behavior, engine lifecycle, rendering/asset workflows, fixed timestep, physical animation, profiling, builds and playtesting. Use Claude Code, OpenCode, Codex/AI-assisted workflows to write/review code, tests and docs; humans verify gameplay and rights.

## Licensing and cost
| | Unity | Godot |
|---|---|---|
| Entry cost | Personal is free if eligible | Free |
| Revenue/funding threshold | Personal below USD 200k under applicable terms | None |
| Runtime fee | Cancelled in 2024 | None |
| Engine source | Proprietary, access under terms | MIT |
| Paid plan | Applies at thresholds and normally for consoles; check preferred platform key eligibility | No mandatory engine subscription |
| Commercial game | Yes | Yes |
Godot has greater long-term license independence. Unity console modules require platform approval and usually a Pro license. See [S8–S11](05-SOURCES.md).

## Preliminary architecture and stack
Unity 6 LTS + C# + URP; combat engine (moves, combos, damage, stamina), animator/Mecanim/rigging/IK, fighter data and progression, arenas and crowds, opponent AI, cultural biographies/history; online services later. Blender; MakeHuman as base-model option; Mixamo and original mocap; Substance Painter or ArmorPaint; Rider/Visual Studio/VS Code; GitHub + Git LFS; GitHub Actions; Next.js website; optional later backend Spring Boot or Nakama with PostgreSQL; evaluate Photon Fusion or Unity Netcode only for later multiplayer, not a V1 commitment.

## When Godot is better
2D/2.5D or stylized games, open source cultural project, no proprietary vendor dependency, future custom Malagasy engine ecosystem. Its current C# Android/iOS docs still caveat experimental support; validate rather than assume.

## Initial 90-day mobile roadmap (historical suggestion)
Days 1–30: two placeholder fighters, single training arena, movement/attacks/defense, Android build. Days 31–60: original fighters, authentic animations, first culturally inspired arena and CPU opponent. Days 61–90: fight rounds, touch UI, sound/VFX, fighter selection and mobile test. Seven-day apples-to-apples prototype comparison originally proposed using same assets, arena/device, frame rate, memory, size, effort and responsiveness. With the later deadline and existing Unity work, shorten this timebox to day-1/2 viability checks; avoid a new-engine bakeoff unless Unity fails an actual gate.

## Direction
Unity is recommended, but keep fighter data, rule definitions, combat domain, progression and heritage records separated from rendering and store integration. Portable source meshes/animations reduce lock-in without maintaining two engines. The goal is to ship a game, not to master an engine.
