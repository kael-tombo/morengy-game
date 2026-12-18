# Editable diagrams
The SVGs are rendered schematic versions of these source relationships. Wireframes are conceptual layouts, not screenshots. Previous v2.0 media are linked in the README.

## Publication boundary
```mermaid
flowchart LR
  A[Restricted research] --> B[Evidence review]
  B --> C[Rights by purpose]
  C --> D[Editorial and locale approval]
  D --> E{All gates valid?}
  E -->|Yes| F[Public projection]
  E -->|No| G[Hold privately]
  F --> H[Website / approved cache]
  F -->|Expired or withdrawn| G
  H -->|Purge after withdrawal| G
```

## Release stages
```mermaid
flowchart TD
 S0[Baseline] --> S1[Truth and trust gates]
 S1 --> S2[Shared UI shell]
 S2 --> S3[Game and arenas]
 S2 --> S4[Approved legacy and roster]
 S2 --> S5[Real forms]
 S3 --> S6[Integrated QA]
 S4 --> S6
 S5 --> S6
 S6 --> G{Founder and editorial go?}
 G -->|Yes| S7[Release + smoke test]
 G -->|No| S1
 S7 -->|Regression| R[Rollback / disable]
```

## Landing hierarchy
```mermaid
flowchart TD
 N[Logo / navigation / language] --> H[Game-first hero and concept label]
 H --> C[Explore the game]
 H --> L[Discover fighter legacy]
 C --> M[Mechanics and feature states]
 L --> R[Approved legacy or research-in-progress]
 M --> A[Arena preview]
 R --> A
 A --> D[Devlog and honest waitlist]
```

## Profile layout
```mermaid
flowchart TD
 P[Legacy record] --> I[Authorized portrait or neutral monogram]
 P --> B[Approved name / category / reviewed date]
 B --> S[Story and contribution]
 S --> E[Approved sources and activity evidence]
 E --> G[Related licensed game content, if any]
 G --> C[Correction or withdrawal channel]
```
