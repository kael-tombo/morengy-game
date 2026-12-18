# KNOWN LIMITATIONS

Honest accounting of what this transformation does and does not deliver.

## Functional limitations

1. **No live forms.** Contact, waitlist and fighter nomination channels are designed but not backed by a provider. Pages show explicit unavailable states; nothing is simulated.
2. **No real fighter publications.** The research register (31 candidates) remains unpublished pending verification and permissions. Public fighter content is fictional fixtures only.
3. **No gameplay media.** Only original concept art is published, labeled as such. No trailer, no screenshots, no download.
4. **Single language published.** Architecture supports MG/FR/EN; only English copy is published. The Malagasy heritage statement is provisional pending linguistic review.
5. **No analytics.** No visitor measurement configured.

## Technical limitations

6. **No E2E test suite.** Vitest covers unit + content integrity; browser checks were performed manually via scripted verification (documented in TEST_REPORT.md).
7. **No database/CMS.** Content lives in typed static datasets behind repository helpers; a CMS/database can be introduced behind those helpers later.
8. **Accessibility not fully audited.** Semantic, keyboard, focus and reduced-motion foundations are implemented and machine-checked; a full WCAG 2.2 AA audit with assistive technology is outstanding.
9. **Performance measured in lab only.** LCP/INP/CLS targets are not claimed as achieved until real-world measurement.
10. **Visual review pending.** Design decisions follow the spec, but a human visual review pass (and founder aesthetic approval) is outstanding.

## Game-side limitations (unchanged by this work)

11. The Unity prototype's Phase 1 systems are not yet independently build-validated against the national vision.
12. No licensed fighters, music or environments exist yet.
13. All roadmap phases beyond Phase 0 are proposals, subject to research, resources and validation.

## Resolving limitations

Each limitation maps to a backlog item (IMPLEMENTATION_BACKLOG.md). Highest-value next steps: founder review of the preview (T63/T64 completion), form provider configuration (T70), and MG/FR translation review (T71).
