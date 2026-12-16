# Release checklist

**Current state: NO-GO for production.** Ready for founder review as a preview.

## Before production

- [ ] Every key in `content/approvals.json` approved and logged in [DECISIONS.md](DECISIONS.md)
- [ ] Domain chosen and `SITE_URL` set
- [ ] A form provider connected and tested with fake addresses. Required while the fighter register is in the site
- [ ] If the waitlist opens: confirmation email, unsubscribe and a retention period
- [ ] Shared rate limit at the host
- [ ] Checked on a modest Android phone, an iPhone and one screen reader
- [ ] `npm run release:check` prints GO, and the full test list passes on the release commit

## Switch

The old and new sites share no files. With the current Vercel setup, the switch is one setting:

1. Note the current production deployment.
2. Change the project's root directory from `website` to `website-v3` and add the variables from `.env.example`.
3. Deploy to a preview address and repeat the smoke checks there.
4. Promote to production after explicit founder approval.

## Roll back

Promote the deployment noted in step 1, or set the root directory back to `website`. No data is migrated. If only the forms misbehave, clear `FORM_STORE` and redeploy: the pages return to their closed state.
