# Editable Mermaid diagrams

Renderings are SVG files in diagrams/. All are original planning visuals; no implementation status implied.

## Website information architecture
![Website information architecture](diagrams/sitemap.svg)

```mermaid
flowchart TD
 N0["MORAINGY official website"]
 N1["Game · Fighters · Explore Madagascar"]
 N2["Hall of Legends · Heritage · Diaspora"]
 N3["Media · News · Roadmap"]
 N4["Community · Nominate · Contact"]
 N0 --> N1
 N1 --> N2
 N2 --> N3
 N3 --> N4
```

Hierarchy / primary and supporting pages.

## Visitor journey
![Visitor journey](diagrams/journey.svg)

```mermaid
flowchart TD
 N0["Arrive on homepage"]
 N1["Choose game or heritage"]
 N2["Search fighter or explore region"]
 N3["View approved biography or game details"]
 N4["Contribute or join configured waitlist"]
 N0 --> N1
 N1 --> N2
 N2 --> N3
 N3 --> N4
```

All remembrance content remains free.

## Fighter publication gates
![Fighter publication gates](diagrams/publication.svg)

```mermaid
flowchart TD
 N0["Research candidate"]
 N1["Claim-level source verification"]
 N2["Human editorial and rights review"]
 N3["Generate approved public projection"]
 N4["Publish / correct / withdraw"]
 N0 --> N1
 N1 --> N2
 N2 --> N3
 N3 --> N4
```

Public content only; confidential consent stays private.

## Website architecture
![Website architecture](diagrams/architecture.svg)

```mermaid
flowchart TD
 N0["Next.js experience: game, roster, world, heritage"]
 N1["Server routes and typed public projection"]
 N2["Validated public content: sources, media, locales"]
 N3["Private nomination / rights review outside public bundles"]
 N4["Testing, CI, release preview"]
 N0 --> N1
 N1 --> N2
 N2 --> N3
 N3 --> N4
```

Static-first; online integrations optional.

## Contribution workflow
![Contribution workflow](diagrams/nomination.svg)

```mermaid
flowchart TD
 N0["Visitor submits minimum data and consent"]
 N1["Server validation + anti-abuse + dedupe"]
 N2["Durable private review queue"]
 N3["Human identity / evidence / rights review"]
 N4["Approved public profile or reject / hold"]
 N0 --> N1
 N1 --> N2
 N2 --> N3
 N3 --> N4
```

Never publish a submission automatically.

## Quality and release gates
![Quality and release gates](diagrams/release.svg)

```mermaid
flowchart TD
 N0["Baseline audit and branch"]
 N1["Implement vertical slice"]
 N2["Content gate + unit / E2E / build"]
 N3["Visual, accessibility, security review"]
 N4["Preview + explicit deployment approval"]
 N0 --> N1
 N1 --> N2
 N2 --> N3
 N3 --> N4
```

Failure → fix or document blocker; never fake pass.

## Persistent agent context
![Persistent agent context](diagrams/context-loop.svg)

```mermaid
flowchart TD
 N0["Read canonical vision + decisions"]
 N1["Inspect Git and backlog"]
 N2["Implement next highest-priority task"]
 N3["Run tests and capture evidence"]
 N4["Update worklog, decisions and backlog"]
 N0 --> N1
 N1 --> N2
 N2 --> N3
 N3 --> N4
 N4 --> N0
```

Repeat at every session restart.
