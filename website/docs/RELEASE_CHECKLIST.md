# RELEASE CHECKLIST

Use before any production deployment (S7). Deployment requires explicit founder approval.

## Pre-deployment

- [ ] Founder approves brand spelling (MORAINGY vs MORENGY) and provisional logo
- [ ] Founder approves deployment target (Vercel project, domain)
- [ ] `NEXT_PUBLIC_SITE_URL` set to the production domain (affects metadata, sitemap, robots)
- [ ] Production build green: `npm run build`
- [ ] Tests green: `npm test`
- [ ] `npx tsc --noEmit` clean
- [ ] Sitemap/robots verified against production domain
- [ ] Malgasy heritage statement linguistically reviewed (or clearly marked provisional)
- [ ] Concept art labels visible on every media surface
- [ ] No research-register names in public data (test suite enforces)
- [ ] Contact/waitlist/nomination pages show honest states (or providers configured and tested)
- [ ] Security headers active (verify with `curl -I` after deploy)

## During deployment

- [ ] Deploy preview first; verify all routes, redirects, 404 page
- [ ] Verify `/gallery` → `/media` redirect on the live domain
- [ ] Verify robots.txt and sitemap.xml on the live domain
- [ ] Smoke-test mobile menu, fighters search/filters, media lightbox

## Rollback

- [ ] Pin the pre-release commit: `git rev-parse HEAD` recorded
- [ ] Rollback path: redeploy previous Vercel deployment or `git revert`
- [ ] No force-push, no history rewrite

## Post-deployment

- [ ] Monitor console errors and failed requests
- [ ] Submit sitemap to search engines (founder's choice)
- [ ] Record deployment evidence in WORKLOG.md
