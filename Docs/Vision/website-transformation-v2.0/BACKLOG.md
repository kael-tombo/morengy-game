# Delivery backlog and acceptance
P0 = first verified public-ready slice; P1 = expansion once P0 passes; P2 = externally dependent or future. All tasks are proposed, not implemented.
| ID | Priority | Task | Depends | Acceptance |
|---|---|---|---|---|
| W001 | P0 | Baseline repo/build and routes | — | Actual HEAD, scripts, output/exits, existing screenshots |
| W002 | P0 | Canonical context and decision log | W001 | Scope/naming, gaps, no duplicated website |
| W003 | P0 | Content inventory and rights boundary | W001 | Candidate vs approved; draft exclusion fixture |
| W004 | P0 | Tokens/layout/navigation/footer | W002 | Mobile and keyboard tested; legacy links |
| W005 | P0 | Home editorial + hero | W004 | Concept labels, honest game status |
| W006 | P0 | Game showcase | W004 | Build evidence separated from planned modes |
| W007 | P0 | Typed approved content projection | W003 | Validation fails unsafe publication |
| W008 | P0 | Fighters list/filter/search | W007 | T03/T04 pass, meaningful empty state |
| W009 | P0 | Fighter detail routes | W008 | Sources, unknowns, draft 404, correction path |
| W010 | P0 | Hall of Legends / heritage | W007 | Free verified entries, no fake archive assets |
| W011 | P0 | Region explorer list-first | W007 | Coverage gaps, no invented geography |
| W012 | P0 | Roadmap + development journal | W006 | No invented dates/progress |
| W013 | P0 | Localization infrastructure | W004 | Reviewed dictionaries or explicit fallback |
| W014 | P0 | SEO/accessibility/performance | W004–13 | T09–13 evidence |
| W015 | P0 | Release checks and preview | W014 | Build, screenshot audit, rollback evidence |
| W016 | P1 | Interactive map | W011 | Verified dataset/license; accessible alternative |
| W017 | P1 | Arena and regional detail | W011 | Content reviewed, proposed labels |
| W018 | P1 | Multimedia gallery, news details | W007 | Rights, captions, keyboard lightbox |
| W019 | P1 | Diaspora and community | W010 | Inclusive reviewed content, real pathways |
| W020 | P1 | Nomination endpoint | W019, provider | T07 + private queue + privacy review |
| W021 | P1 | Waitlist/live consent | Provider, W014 | T08 actual storage; unsubscribe |
| W022 | P1 | Approved concept asset integration | W005 | Provenance and clear labeling; optimized |
| W023 | P2 | Licensed real fighter reveals | Rights, game build | Verified license + implementation |
| W024 | P2 | Actual gameplay download/trailer | Approved build/media | Working links; version; requirements |
| W025 | P2 | CMS/editor tools | Scale need, rights lead | Restricted review, public projection unchanged |
| W026 | P2 | Additional regions/generations | Field research | Documented evidence and permissions |
| W027 | P2 | Public production release | Founder approval | Verified preview, rollback, environment |
## Agent worklog template
Date / HEAD / task / objective / files / commands and exits / screenshot paths / evidence / status TODO, IN_PROGRESS, BLOCKED, IMPLEMENTED, VERIFIED, DEFERRED / decision / next task. Never mark verified without acceptance.
## Phase gates
Audit -> P0 foundation -> public content -> verified experience -> P1 feature integrations -> approved release. Proposed game milestones 2027–2035 belong to roadmap, not website delivery dates.
