# Opening the forms with Neon

Status: built and tested against a local PostgreSQL, never yet against a real Neon account. Opens **contact** and **fighter stories**. The waitlist stays closed, because it also needs confirmation and unsubscribe emails.

1. Create a free Neon account and a project in **AWS Europe (Frankfurt)**. The region cannot be changed later.
2. Open `db/schema.sql`, copy it into the Neon SQL editor, replace the password with a long random one, and run it once.
3. In Neon, copy the connection string for the role `site_forms`, never the owner's.
4. Put it in the hosting settings as `FORM_DATABASE_URL`, with `FORM_STORE=neon`. Never put it in the repository or in a chat.
5. Send a test message with invented details and look for it in the `inbox` view.

The website's role can add messages and nothing else. Export a private copy every week: the free plan can restore only the last 6 hours (Neon's plans page, December 2026).

Still to decide before opening: how long messages are kept, who reads them, and local advice on Malagasy law 2014-038.
