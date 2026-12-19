"use client";

import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useLocale } from "@/lib/i18n";
import { BRAND_URLS, CONTACT_EMAIL } from "@/lib/brand";
import { buildHandoff, formatMessage, validateFields, type FieldError } from "@/domain/forms";
import { Button } from "@/components/ui/Button";
import { Notice } from "@/components/ui/Notice";

export interface FormField {
  name: string;
  label: string;
  help?: string;
  required?: boolean;
  max: number;
  multiline?: boolean;
  initial?: string;
}

/**
 * The site has no submission server. This form checks the answers, then shows
 * the finished message and lets the person send it themselves. It never
 * claims that anything was sent.
 */
export function HandoffForm({
  subject,
  fields,
  consent,
  submitLabel,
  aside,
}: {
  subject: (values: Record<string, string>) => string;
  fields: FormField[];
  consent: string;
  submitLabel: string;
  /** Shown beside the form on wide screens, updated while typing. */
  aside?: (values: Record<string, string>) => ReactNode;
}) {
  const { t, tx } = useLocale();
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(fields.map((f) => [f.name, f.initial ?? ""]))
  );
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Record<string, FieldError | undefined>>({});
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");

  const message = formatMessage(fields.map((f) => [f.label, values[f.name]]));
  const handoff = buildHandoff(subject(values), message, {
    email: CONTACT_EMAIL,
    repository: BRAND_URLS.github,
  });

  const edit = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
    setReady(false);
    setCopied("idle");
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const found: Record<string, FieldError | undefined> = validateFields(
      values,
      Object.fromEntries(fields.map((f) => [f.name, { required: f.required, max: f.max }]))
    );
    if (!agreed) found.consent = "REQUIRED";
    setErrors(found);
    const first = [...fields.map((f) => f.name), "consent"].find((name) => found[name]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setReady(true);
    requestAnimationFrame(() => resultRef.current?.focus());
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied("done");
    } catch {
      setCopied("failed");
    }
  };

  const errorText = (error: FieldError) =>
    error === "TOO_LONG"
      ? t.submitFighter.tooLong
      : tx({ en: "This is required.", fr: "Ce champ est obligatoire." });

  const isPublic = handoff.channel === "PUBLIC_ISSUE";

  const form = (
    <div className="max-w-2xl">
      <Notice
        title={
          isPublic
            ? tx({ en: "Your message will be public", fr: "Votre message sera public" })
            : tx({ en: "Your message goes by email", fr: "Votre message part par e-mail" })
        }
      >
        {isPublic
          ? tx({
              en: "The project has no private mailbox yet, so messages are posted on its public GitHub tracker, which needs a GitHub account. Leave out phone numbers, addresses and anything private about you or someone else.",
              fr: "Le projet n'a pas encore de boîte privée : les messages sont publiés sur son suivi GitHub public, qui demande un compte GitHub. N'indiquez ni téléphone, ni adresse, ni information privée sur vous ou quelqu'un d'autre.",
            })
          : tx({
              en: "This page prepares the message. Your own mail application sends it.",
              fr: "Cette page prépare le message. C'est votre application de messagerie qui l'envoie.",
            })}
      </Notice>

      <form ref={formRef} onSubmit={onSubmit} noValidate className="mt-8 space-y-6">
        {fields.map((field) => {
          const error = errors[field.name];
          const inputId = `${id}-${field.name}`;
          const describedBy =
            [field.help && `${inputId}-help`, error && `${inputId}-error`]
              .filter(Boolean)
              .join(" ") || undefined;
          const shared = {
            id: inputId,
            name: field.name,
            value: values[field.name],
            required: field.required,
            "aria-invalid": error ? true : undefined,
            "aria-describedby": describedBy,
            className: "field",
          };
          return (
            <div key={field.name}>
              <label htmlFor={inputId} className="font-semibold text-brand-ivory">
                {field.label}
              </label>
              {field.help && (
                <p id={`${inputId}-help`} className="text-sm text-brand-stone">
                  {field.help}
                </p>
              )}
              {field.multiline ? (
                <textarea
                  {...shared}
                  rows={5}
                  onChange={(e) => edit(field.name, e.target.value)}
                />
              ) : (
                <input
                  {...shared}
                  type="text"
                  onChange={(e) => edit(field.name, e.target.value)}
                />
              )}
              {error && (
                <p id={`${inputId}-error`} className="mt-1 text-sm text-brand-gold">
                  {errorText(error)}
                </p>
              )}
            </div>
          );
        })}

        <div>
          <label className="flex gap-3 leading-relaxed text-brand-ivory/85">
            <input
              type="checkbox"
              name="consent"
              checked={agreed}
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? `${id}-consent-error` : undefined}
              onChange={(e) => {
                setAgreed(e.target.checked);
                setErrors((x) => ({ ...x, consent: undefined }));
                setReady(false);
              }}
              className="mt-1 h-5 w-5 shrink-0 accent-brand-gold"
            />
            {consent}
          </label>
          {errors.consent && (
            <p id={`${id}-consent-error`} className="mt-1 text-sm text-brand-gold">
              {errorText(errors.consent)}
            </p>
          )}
        </div>

        <Button type="submit">{submitLabel}</Button>
      </form>

      {ready && (
        <div
          ref={resultRef}
          tabIndex={-1}
          className="rise mt-10 border border-brand-gold p-6 focus:outline-none"
        >
          <h2 className="text-2xl uppercase">
            {tx({ en: "Ready. Nothing has been sent yet.", fr: "Prêt. Rien n'a encore été envoyé." })}
          </h2>
          <pre className="mt-4 max-h-80 overflow-auto whitespace-pre-wrap break-words bg-brand-obsidian p-4 font-body">
            {message}
          </pre>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={handoff.url}
              {...(isPublic ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex min-h-[48px] items-center bg-brand-gold px-6 py-3 font-semibold text-brand-deep-black hover:bg-brand-ivory"
            >
              {isPublic
                ? tx({ en: "Continue on GitHub (public)", fr: "Continuer sur GitHub (public)" })
                : tx({ en: "Open in my mail app", fr: "Ouvrir dans ma messagerie" })}
            </a>
            <Button type="button" variant="secondary" onClick={copy}>
              {tx({ en: "Copy the text", fr: "Copier le texte" })}
            </Button>
          </div>
          <p role="status" className="mt-3 text-sm text-brand-stone">
            {copied === "done" && tx({ en: "Copied.", fr: "Copié." })}
            {copied === "failed" &&
              tx({
                en: "Your browser blocked copying. Select the text above instead.",
                fr: "Votre navigateur a bloqué la copie. Sélectionnez le texte ci-dessus.",
              })}
          </p>
        </div>
      )}
    </div>
  );

  if (!aside) return form;
  return (
    <div className="grid gap-16 lg:grid-cols-[7fr_5fr]">
      {form}
      <div className="hidden lg:block">{aside(values)}</div>
    </div>
  );
}
