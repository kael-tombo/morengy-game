# Architecture

Next.js App Router, React and strict TypeScript with plain CSS tokens. Pages are server-rendered. Client code is limited to the header menu, combat ring, fighter explorer, rhythm player, practice ring, fighter and rhythm makers, image dialog, forms and the not-found and error pages.

```mermaid
flowchart LR
  Visitor --> Proxy["proxy.ts: / is English, /fr is French"]
  Proxy --> Pages["app/[locale] pages"]
  Copy["content/copy: en, fr"] --> Pages
  Data["content: game, fighters, arenas, devlog"] --> Pages
  Records["Cleared legacy records (none)"] --> Gate["lib/publication.ts"]
  Gate --> Pages
  Pages --> Form["Form, only when a store is configured"]
  Form --> API["/api/waitlist, /api/contact, /api/contribute"]
  API --> Store["Webhook provider, or a local file in tests"]
```

## Site map

```mermaid
flowchart TD
  Home --> Game
  Home --> Fighters --> Fighter["Fighter (4)"]
  Home --> Arenas --> Arena["Arena (10)"]
  Home --> Legacy --> Profile["Profile (0, gated)"]
  Home --> Devlog["Devlog (/news)"] --> Entry["Entry (3)"]
  Home --> Roadmap
  Home --> Waitlist
  Footer --> Gallery
  Footer --> About
  Footer --> Contact
  Footer --> Privacy
  Footer --> Credits
```

Every route of the previous site (`/about`, `/contact`, `/fighters`, `/gallery`, `/game`, `/news`) exists at the same address, so no redirects are needed. `/en/...` redirects permanently to the unprefixed address.

## Publication gate

`projectLegacy` denies by default. A record is shown only if it parses strictly, is editorially approved, is not contested, has an accepted source, has an approved text in the requested language and holds an unexpired biography permission. A game adaptation needs separate playable and likeness permissions (`mayBecomePlayable`). Profile pages render per request, so a withdrawal takes effect with the deployment that removes it, and an expiry date takes effect by itself. The list and sitemap refresh hourly.

This repository is public. Real unpublished records, permissions and private sources must never be committed, including to `content/legacy.ts`.

## Forms

The API answers 202 only after the store accepts the submission. Checks run in this order: store configured, same origin, JSON type, rate limit, 16 KB body limit, strict schema, honeypot. Errors are logged without personal data. Repeated submissions reuse the same id.

### Story contributions

`/legacy/contribute` follows `Docs/Vision/facebook-first-legacy-v1.0` on `main`. It collects leads for private review: a Facebook or YouTube link, a description, a broad region, a name, a rough date and an optional email.

- `lib/forms/link.ts` accepts an exact list of hosts, drops tracking parameters and refuses logins, forwarding pages, ports and credentials. Nothing on the site opens a contributed link.
- A contribution is never read back by the site, so it cannot appear on a page, in search or in the sitemap. Publishing still goes through `projectLegacy`.
- No file upload and no embedded player exist yet. Embeds need a review of Facebook's current terms and a change to the content security policy.

Limits to know before launch:
- The rate limiter is in memory, per server process. Add a shared limit at the host or provider.
- It trusts `x-forwarded-for`, which must be set by the hosting proxy.
- No confirmation email is sent. Double opt-in and unsubscribe must come from the chosen provider before the waitlist opens.

## Stages

`SITE_STAGE` defaults to `preview`: every page is `noindex` and shows a preview bar. `SITE_STAGE=production` makes the build fail until `content/approvals.json` is fully approved and `SITE_URL` is set.
