import { SubmissionForm } from "@/components/forms";
import { Emblem } from "@/components/logo";
import { PageIntro } from "@/components/ui";
import { getCopy } from "@/content/copy";
import { configuredStore } from "@/lib/forms/store";
import { readLocale, type LocaleParams } from "@/lib/params";
import { issuesUrl, pageMeta } from "@/lib/site";

// Decided per request: the form is shown only while a store is really configured.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { contact } = getCopy(locale);
  return pageMeta(locale, "/contact", contact.title, contact.description);
}

export default async function ContactPage({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { contact, forms } = getCopy(locale);
  return (
    <>
      <PageIntro title={contact.headline} lead={contact.lead} />
      <section className="wrap form-area">
        {configuredStore() ? (
          <SubmissionForm
            kind="contact"
            locale={locale}
            copy={forms}
            submit={contact.submit}
            done={contact.done}
            doneText={contact.doneText}
          />
        ) : (
          <div className="closed">
            <h2>{contact.closedTitle}</h2>
            <p>{contact.closed}</p>
            <p>
              <strong>{contact.closedWarning}</strong>
            </p>
            <a className="button" href={issuesUrl}>
              {contact.closedLink}
            </a>
          </div>
        )}
        <Emblem />
      </section>
    </>
  );
}
