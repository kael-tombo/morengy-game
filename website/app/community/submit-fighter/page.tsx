import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { UnavailableNotice } from "@/components/ui/UnavailableNotice";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Submit a Fighter",
  description:
    "Nominate a fighter for MORAINGY's Hall of Legends. The nomination channel is designed but not yet live — this page shows the real status, honestly.",
  alternates: { canonical: "/community/submit-fighter" },
  robots: { index: false },
};

/**
 * Fighter nomination.
 * The public workflow is designed per the cultural governance rules:
 * no identity documents, no unrestricted uploads, no automatic publishing.
 * The backend is NOT configured yet, so no submission is accepted and no
 * success is ever simulated. The form design is shown as reference.
 */
export default function SubmitFighterPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Community"
        title="Nominate a Fighter"
        subtitle="Every fighter has a name. Every name has a story. If you know a documented Malagasy fighter — past or present, famous or forgotten — this is where their story begins."
      />

      <section className="section bg-moraingy-obsidian">
        <div className="container-page max-w-3xl">
          <UnavailableNotice title="The nomination channel is not live yet">
            <p>
              The nomination workflow exists as a design, but the secure
              review backend is not configured.{" "}
              <strong className="text-moraingy-ivory">
                Submissions cannot be received right now
              </strong>{" "}
              — this page will never pretend a message was sent when it was
              not.
            </p>
            <p>
              The form below shows exactly what will be asked when the channel
              opens. You will not be asked for identity documents, contact
              details are optional, and nothing is ever published without
              verification and permission.
            </p>
          </UnavailableNotice>

          {/* Reference form design — disabled, nothing submits */}
          <form className="card mt-8 space-y-6 p-8">
            <p className="font-display text-base font-semibold text-moraingy-ivory">
              Preview of the nomination form
            </p>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="nom-name" className="mb-2 block text-sm font-semibold text-moraingy-ivory/85">
                  Fighter name or nickname
                </label>
                <input
                  id="nom-name"
                  type="text"
                  disabled
                  placeholder="Name as it is publicly known"
                  className="w-full cursor-not-allowed rounded-sm border border-moraingy-gold/20 bg-moraingy-deep/50 px-4 py-3 text-sm text-moraingy-stone"
                />
              </div>
              <div>
                <label htmlFor="nom-region" className="mb-2 block text-sm font-semibold text-moraingy-ivory/85">
                  Known region
                </label>
                <input
                  id="nom-region"
                  type="text"
                  disabled
                  placeholder="Region or province, if known"
                  className="w-full cursor-not-allowed rounded-sm border border-moraingy-gold/20 bg-moraingy-deep/50 px-4 py-3 text-sm text-moraingy-stone"
                />
              </div>
              <div>
                <label htmlFor="nom-locality" className="mb-2 block text-sm font-semibold text-moraingy-ivory/85">
                  Village or locality
                </label>
                <input
                  id="nom-locality"
                  type="text"
                  disabled
                  placeholder="Optional"
                  className="w-full cursor-not-allowed rounded-sm border border-moraingy-gold/20 bg-moraingy-deep/50 px-4 py-3 text-sm text-moraingy-stone"
                />
              </div>
              <div>
                <label htmlFor="nom-discipline" className="mb-2 block text-sm font-semibold text-moraingy-ivory/85">
                  Discipline
                </label>
                <input
                  id="nom-discipline"
                  type="text"
                  disabled
                  placeholder="Moraingy, kickboxing, MMA…"
                  className="w-full cursor-not-allowed rounded-sm border border-moraingy-gold/20 bg-moraingy-deep/50 px-4 py-3 text-sm text-moraingy-stone"
                />
              </div>
            </div>

            <div>
              <label htmlFor="nom-sources" className="mb-2 block text-sm font-semibold text-moraingy-ivory/85">
                Supporting public sources
              </label>
              <textarea
                id="nom-sources"
                disabled
                rows={3}
                placeholder="Links to public articles, reports or documentation"
                className="w-full cursor-not-allowed rounded-sm border border-moraingy-gold/20 bg-moraingy-deep/50 px-4 py-3 text-sm text-moraingy-stone"
              />
              <p className="mt-2 text-xs text-moraingy-stone">
                No confidential documents, no file uploads, no government ID.
              </p>
            </div>

            <div>
              <label htmlFor="nom-memory" className="mb-2 block text-sm font-semibold text-moraingy-ivory/85">
                Optional personal memory
              </label>
              <textarea
                id="nom-memory"
                disabled
                rows={3}
                placeholder="What you remember, and your relationship to the fighter"
                className="w-full cursor-not-allowed rounded-sm border border-moraingy-gold/20 bg-moraingy-deep/50 px-4 py-3 text-sm text-moraingy-stone"
              />
            </div>

            <div className="flex items-start gap-3 border-t border-moraingy-gold/10 pt-6">
              <input id="nom-consent" type="checkbox" disabled className="mt-1" />
              <label htmlFor="nom-consent" className="text-sm leading-relaxed text-moraingy-ivory/75">
                I understand that nominations are researched before any
                publication, that nothing is published without the fighter&apos;s
                or family&apos;s permission, and that my own contact details are
                only used for follow-up about this nomination.
              </label>
            </div>

            <button
              type="button"
              disabled
              className="w-full cursor-not-allowed rounded-sm border border-moraingy-gold/40 px-6 py-3 font-semibold text-moraingy-stone"
            >
              Nominations are not open yet
            </button>
          </form>

          <div className="mt-8 text-center">
            <ButtonLink href="/community" variant="secondary">
              Back to Community
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}
