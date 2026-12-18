# DECISION LOG

Architecture and product decisions for the MORAINGY website transformation.

## Decisions (newest first)

### D-2026-12-18-05 — Unit test framework: Vitest
- **Context:** The project had no test runner; the spec requires unit tests for search, filtering and publication rules.
- **Options:** Node's built-in test runner (requires TS transform tooling), Jest (heavy), Vitest (light, TS-native).
- **Decision:** Vitest 2, `vitest.config.ts` with `@` alias.
- **Rationale:** Minimal footprint, first-class TypeScript, fast, no babel config.
- **Trade-offs:** One extra devDependency.
- **Reversal:** Tests are framework-agnostic in structure; swap config + imports if needed.

### D-2026-12-18-04 — Honest unavailable states instead of stub backends
- **Context:** Contact/waitlist/nomination forms previously simulated success or had no handler.
- **Decision:** Show the real state ("channel not configured") with the designed form as a disabled reference; zero fake success paths.
- **Rationale:** Trust is a product requirement; a fake success is worse than no form.
- **Reversal:** Wire a provider by replacing the `UnavailableNotice` block with the live form.

### D-2026-12-18-03 — Fictional fixtures as the only public fighter content
- **Context:** Legacy fighter records mixed invented biographies with real-sounding names; research register names are unverified.
- **Decision:** Public dataset contains only clearly labeled fictional concept characters; automated tests block research-register names from leaking in.
- **Rationale:** Cultural governance rule "never invent fighter biographies" applies to publication, not just game content.
- **Reversal:** Add verified records behind the same `PUBLISHED` gate as clearance arrives.

### D-2026-12-18-02 — Route strategy: preserve old routes, add new ones, redirect /gallery
- **Context:** v2.1 playbook preserved `/gallery`; the master prompt names the media center `/media`.
- **Decision:** Build `/media`; `/gallery` 302-redirects to it. All other legacy routes (`/`, `/about`, `/fighters`, `/game`, `/news`, `/contact`) preserved.
- **Rationale:** One canonical media URL going forward while inbound links keep working.
- **Reversal:** Make `/gallery` the canonical again by swapping the redirect direction.

### D-2026-12-18-01 — Centralized brand module
- **Context:** MORAINGY vs MORENGY spelling is unresolved; hardcoded strings would make the final decision expensive.
- **Decision:** All brand strings in `lib/brand.ts`; repository/package identifiers keep MORENGY until explicit migration.
- **Rationale:** One-file rename when the founder decides.
- **Reversal:** None needed — config change only.

### D-2026-12-18-00 — Execute the v2.1 slice plan (S0–S6), stop before S7
- **Context:** Prior sessions produced planning docs; this session's task is implementation.
- **Decision:** Follow the v2.1 playbook; no production deployment.
- **Rationale:** Latest founder instruction (master prompt §41) mandates implementation; deployment requires separate approval.
- **Reversal:** S7 proceeds only on founder go-ahead.

## Carried-over proposals (v2.1 decisions log)

See `Docs/Vision/website-transformation-v2.1/09-DECISIONS-AND-WORKLOG.md` for D1–D8 and open questions (canonical spelling/domain/logo, engine/build status, target devices, form provider, deployment owner).
