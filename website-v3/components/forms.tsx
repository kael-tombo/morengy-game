"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Copy } from "@/content/copy";
import { href, type Locale } from "@/lib/i18n";
import { PRIVACY_VERSION, topics } from "@/lib/forms/constants";

type FormCopy = Copy["forms"];
type Field = "email" | "name" | "message" | "consent";
type State =
  | { step: "idle" | "sending" }
  | { step: "failed"; message: string; fields: Field[] }
  | { step: "accepted"; reference?: string };

type Props = {
  kind: "waitlist" | "contact";
  locale: Locale;
  copy: FormCopy;
  submit: string;
  done: string;
  doneText: string;
};

const order: Field[] = ["name", "email", "message", "consent"];

function localProblems(kind: Props["kind"], data: FormData): Field[] {
  const text = (name: string) => String(data.get(name) ?? "").trim();
  const problems: Field[] = [];
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text("email"))) problems.push("email");
  if (kind === "waitlist" && data.get("consent") !== "on") problems.push("consent");
  if (kind === "contact") {
    if (!text("name")) problems.push("name");
    if (text("message").length < 10 || text("message").length > 2000) problems.push("message");
  }
  return order.filter((field) => problems.includes(field));
}

export function SubmissionForm({ kind, locale, copy, submit, done, doneText }: Props) {
  const [state, setState] = useState<State>({ step: "idle" });
  const form = useRef<HTMLFormElement>(null);
  const success = useRef<HTMLDivElement>(null);
  const failed = state.step === "failed" ? state.fields : [];

  useEffect(() => {
    if (state.step === "accepted") success.current?.focus();
    if (state.step === "failed" && state.fields[0]) {
      form.current?.querySelector<HTMLElement>(`[name="${state.fields[0]}"]`)?.focus();
    }
  }, [state]);

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state.step === "sending") return;
    const data = new FormData(event.currentTarget);
    const problems = localProblems(kind, data);
    if (problems.length) {
      setState({ step: "failed", message: copy.errors.invalid, fields: problems });
      return;
    }
    setState({ step: "sending" });
    const common = {
      email: data.get("email"),
      locale,
      privacyVersion: PRIVACY_VERSION,
      website: data.get("website"),
    };
    const payload =
      kind === "waitlist"
        ? { ...common, consent: true }
        : { ...common, name: data.get("name"), topic: data.get("topic"), message: data.get("message") };
    try {
      const response = await fetch(`/api/${kind}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { accepted?: boolean; reference?: string; fields?: string[] };
      if (response.status === 202 && result.accepted) {
        setState({ step: "accepted", reference: result.reference });
      } else if (response.status === 400) {
        const fields = order.filter((field) => result.fields?.includes(field));
        setState({ step: "failed", message: copy.errors.invalid, fields });
      } else {
        const message = response.status === 429 ? copy.errors.busy : copy.errors.unavailable;
        setState({ step: "failed", message, fields: [] });
      }
    } catch {
      setState({ step: "failed", message: copy.errors.unavailable, fields: [] });
    }
  }

  if (state.step === "accepted") {
    return (
      <div className="form-done" ref={success} tabIndex={-1} role="status">
        <h2>{done}</h2>
        <p>
          {doneText} {state.reference && <code>{state.reference}</code>}
        </p>
      </div>
    );
  }

  const described = (field: Field) => ({
    "aria-invalid": failed.includes(field) || undefined,
    "aria-describedby": failed.includes(field) ? `${field}-error` : undefined,
  });
  const problem = (field: Field) =>
    failed.includes(field) && (
      <span className="field-error" id={`${field}-error`}>
        {copy.errors[field]}
      </span>
    );

  return (
    <form ref={form} className="form" onSubmit={send} noValidate>
      <noscript>{copy.noScript}</noscript>
      <p className="form-note">{copy.required}</p>
      {kind === "contact" && (
        <div className="field">
          <label>
            {copy.name}
            <input name="name" autoComplete="name" maxLength={100} required {...described("name")} />
          </label>
          {problem("name")}
        </div>
      )}
      <div className="field">
        <label>
          {copy.email}
          <input name="email" type="email" autoComplete="email" maxLength={254} required {...described("email")} />
        </label>
        {problem("email")}
      </div>
      {kind === "contact" && (
        <>
          <label>
            {copy.topic}
            <select name="topic">
              {topics.map((topic) => (
                <option key={topic} value={topic}>
                  {copy.topics[topic]}
                </option>
              ))}
            </select>
          </label>
          <div className="field">
            <label>
              {copy.message}
              <textarea name="message" rows={7} maxLength={2000} required {...described("message")} />
            </label>
            {problem("message")}
          </div>
        </>
      )}
      {kind === "waitlist" && (
        <div>
          <label className="check">
            <input name="consent" type="checkbox" required {...described("consent")} />
            <span>{copy.consent}</span>
          </label>
          {problem("consent")}
        </div>
      )}
      <div className="trap" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="form-note">
        <Link href={href(locale, "/privacy")}>{copy.privacyLink}</Link>
      </p>
      <p className="form-error" role="alert">
        {state.step === "failed" && state.message}
      </p>
      <button type="submit" className="button" aria-disabled={state.step === "sending"}>
        {state.step === "sending" ? copy.sending : submit}
      </button>
    </form>
  );
}
