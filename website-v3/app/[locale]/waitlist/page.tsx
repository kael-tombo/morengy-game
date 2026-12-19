import Link from "next/link";
import { SubmissionForm } from "@/components/forms";
import { Emblem } from "@/components/logo";
import { PageIntro } from "@/components/ui";
import { getCopy } from "@/content/copy";
import { configuredStore } from "@/lib/forms/store";
import { href } from "@/lib/i18n";
import { readLocale, type LocaleParams } from "@/lib/params";
import { pageMeta } from "@/lib/site";

// Decided per request: the form is shown only while a store is really configured.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { waitlist } = getCopy(locale);
  return pageMeta(locale, "/waitlist", waitlist.title, waitlist.description);
}

export default async function WaitlistPage({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { waitlist, forms } = getCopy(locale);
  return (
    <>
      <PageIntro title={waitlist.headline} lead={waitlist.lead} />
      <section className="wrap form-area">
        {configuredStore() ? (
          <SubmissionForm
            kind="waitlist"
            locale={locale}
            copy={forms}
            submit={waitlist.submit}
            done={waitlist.done}
            doneText={waitlist.doneText}
          />
        ) : (
          <div className="closed">
            <h2>{waitlist.closedTitle}</h2>
            <p>{waitlist.closed}</p>
            <Link className="button" href={href(locale, "/news")}>
              {waitlist.closedLink}
            </Link>
          </div>
        )}
        <Emblem />
      </section>
    </>
  );
}
