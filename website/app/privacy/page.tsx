import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for the MORAINGY website: data minimization, no unnecessary tracking, and what happens when forms open.",
  alternates: { canonical: "/privacy" },
  robots: { index: false },
};

export default function PrivacyPage() {
  const year = new Date().getFullYear();

  return (
    <div>
      <PageHeader
        eyebrow="Privacy"
        title="Privacy Policy"
        subtitle="Short version: this site collects almost nothing. Long version below."
      />
      <section className="section bg-moraingy-obsidian">
        <div className="container-page max-w-3xl space-y-8">
          <section className="card p-7">
            <h2 className="font-display text-lg font-semibold text-moraingy-gold">
              1. What this site collects today
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-moraingy-ivory/75">
              Nothing personal. This website has no login, no cookies it sets
              itself, no newsletter, no waitlist storage, and no contact form
              backend. Pages are served as static content. Where this site is
              hosted (for example, Vercel), the host may keep standard server
              logs outside this project&apos;s control.
            </p>
          </section>

          <section className="card p-7">
            <h2 className="font-display text-lg font-semibold text-moraingy-gold">
              2. What future forms will collect
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-moraingy-ivory/75">
              When the waitlist, contact and nomination channels open, they
              will collect the minimum needed for their purpose: for the
              waitlist, an email address, preferred language, optional
              platform preference and consent; for nominations, the fields
              shown on the nomination page — never government identity
              documents and never unrestricted file uploads.
            </p>
          </section>

          <section className="card p-7">
            <h2 className="font-display text-lg font-semibold text-moraingy-gold">
              3. Fighter and family data
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-moraingy-ivory/75">
              Private records — consent documents, contact information,
              unpublished interviews and sensitive personal records — are kept
              out of public repositories and client bundles entirely. They are
              never exposed on this website or committed to public GitHub
              files.
            </p>
          </section>

          <section className="card p-7">
            <h2 className="font-display text-lg font-semibold text-moraingy-gold">
              4. Deletion and correction
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-moraingy-ivory/75">
              Correction and deletion requests are honored: fighters and
              families can request changes to published records, and
              withdrawals are respected. Contact channels are listed on the
              Contact page.
            </p>
          </section>

          <section className="card p-7">
            <h2 className="font-display text-lg font-semibold text-moraingy-gold">
              5. No unnecessary tracking
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-moraingy-ivory/75">
              This site does not use advertising trackers or send visitor
              information to external AI services. If analytics are ever
              added, they will be privacy-respecting, disclosed here, and
              optional where regulation requires.
            </p>
          </section>

          <p className="text-center text-xs text-moraingy-stone">
            © {year} MORAINGY. This policy is reviewed whenever new features
            that touch data are introduced.
          </p>
        </div>
      </section>
    </div>
  );
}
