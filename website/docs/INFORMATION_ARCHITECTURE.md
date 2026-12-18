# INFORMATION ARCHITECTURE

Route inventory of the MORAINGY website. All routes render real content; no empty pages exist to inflate the route count.

## Primary navigation

| Route | Page | Key content |
|---|---|---|
| `/` | Home | 12-section cinematic narrative journey |
| `/game` | The Game | Overview, combat systems, modes, arenas, honest status, FAQ |
| `/fighters` | Fighters | Search/filters with URL parameters, publication notice, collections |
| `/fighters/[slug]` | Fighter profile | Identity, fictional/game data separation, sources, related fighters |
| `/world` | Explore Madagascar | 9 narrative region groups + arena collection (accessible list) |
| `/world/[regionSlug]` | Region detail | Research status, localities, chapter, arenas, fighters |
| `/legends` | Hall of Legends | Museum principles, generations, free-remembrance promise |
| `/media` | Media center | Labeled concept art gallery with accessible lightbox |
| `/news` | Development journal | Verified milestone entries |
| `/news/[slug]` | Journal entry | Article with breadcrumb, sources, related entries |
| `/roadmap` | Roadmap | Phases 0–7 with evidence-driven statuses |

## Secondary navigation (footer + mobile)

| Route | Page |
|---|---|
| `/about` | About MORAINGY |
| `/heritage` | Cultural Heritage (evidence standards, traditions, research register) |
| `/diaspora` | Diaspora experience |
| `/community` | Community pathways |
| `/community/submit-fighter` | Fighter nomination (honest unavailable state) — noindex |
| `/waitlist` | Game waitlist (honest unavailable state) — noindex |
| `/faq` | FAQ |
| `/contact` | Contact (honest unavailable state) |
| `/credits` | Credits |
| `/legal` | Legal notice — noindex |
| `/privacy` | Privacy policy — noindex |

## Redirects

| From | To | Reason |
|---|---|---|
| `/gallery` | `/media` | Preserve legacy URLs; media center is the successor |

## Calls to action — all target real pages

- Discover the Game → `/game`
- Explore the Fighters → `/fighters`
- Discover Our Heritage → `/about`
- Join the Waitlist → `/waitlist` (honest status page)
- No trailer button, no download button: neither exists.

## Indexing policy

- Indexable: all public content pages.
- Noindex: `/community/submit-fighter`, `/waitlist`, `/legal`, `/privacy`.
- Draft or unapproved fighter content is never rendered, never indexed.
