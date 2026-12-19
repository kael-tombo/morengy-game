"use client";

import { useSearchParams } from "next/navigation";
import { useLocale } from "@/lib/i18n";
import { RecordPreview } from "@/components/community/RecordPreview";
import { HandoffForm } from "@/components/forms/HandoffForm";

/** Rendered inside <Suspense>: reads ?record= from fighter pages. */
export function ContactForm() {
  const { t, tx, locale } = useLocale();
  const requested = useSearchParams().get("record") ?? "";
  const record = /^MG-[A-Z]{2,3}-\d{6}$/.test(requested) ? requested : "";
  return (
    <HandoffForm
      key={locale}
      subject={(v) => `[Website] ${v.subject}`}
      fields={[
        {
          name: "subject",
          label: tx({ en: "What is it about?", fr: "De quoi s'agit-il ?" }),
          required: true,
          max: 120,
          initial: record && tx({ en: `Fighter record ${record}`, fr: `Fiche de combattant ${record}` }),
        },
        {
          name: "message",
          label: tx({ en: "Your message", fr: "Votre message" }),
          required: true,
          max: 2000,
          multiline: true,
        },
      ]}
      consent={tx({
        en: "My message contains no private information that I am not entitled to share.",
        fr: "Mon message ne contient aucune information privée que je ne suis pas en droit de partager.",
      })}
      submitLabel={tx({ en: "Prepare my message", fr: "Préparer mon message" })}
    />
  );
}

export function SubmitFighterForm() {
  const { t, tx, locale } = useLocale();
  const s = t.submitFighter;
  return (
    <HandoffForm
      key={locale}
      subject={(v) => `[Nomination] ${v.name}`}
      fields={[
        { name: "name", label: s.name, help: s.nameHelp, required: true, max: 120 },
        { name: "region", label: s.region, max: 120 },
        { name: "locality", label: s.locality, max: 120 },
        { name: "discipline", label: s.discipline, max: 120 },
        { name: "generation", label: s.generation, max: 120 },
        { name: "sources", label: s.sources, max: 1000, multiline: true },
        { name: "memory", label: s.memory, help: s.memoryHelp, max: 2000, multiline: true },
      ]}
      consent={s.consent}
      submitLabel={tx({ en: "Prepare the nomination", fr: "Préparer la proposition", mg: "Omano ny tolo-kevitra" })}
      aside={(values) => <RecordPreview values={values} />}
    />
  );
}
