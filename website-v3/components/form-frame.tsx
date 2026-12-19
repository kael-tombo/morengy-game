"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Copy } from "@/content/copy";
import { href, type Locale } from "@/lib/i18n";
import { PRIVACY_VERSION } from "@/lib/forms/constants";

type State<F> =
  | { step: "idle" | "sending" }
  | { step: "failed"; message: string; fields: F[] }
  | { step: "accepted"; reference?: string };

export type Help<F> = {
  described: (field: F) => { "aria-invalid"?: true; "aria-describedby"?: string };
  problem: (field: F) => React.ReactNode;
};

type Props<F extends string> = {
  endpoint: string;
  locale: Locale;
  copy: Copy["forms"];
  /** One message per field that can be wrong. */
  errors: Record<F, string>;
  /** Every field that can be wrong, in page order. Focus goes to the first wrong one. */
  order: readonly F[];
  check: (data: FormData) => F[];
  payload: (data: FormData) => Record<string, unknown>;
  note: string;
  submit: string;
  done: string;
  doneText: string;
  children: (help: Help<F>) => React.ReactNode;
};

/** Sending, failure, focus and success, shared by every form. Text stays in place after a failure. */
export function FormFrame<F extends string>(props: Props<F>) {
  const { endpoint, locale, copy, errors, order, check, payload, note, submit, done, doneText, children } = props;
  const [state, setState] = useState<State<F>>({ step: "idle" });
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
    const problems = check(data);
    if (problems.length) {
      const fields = order.filter((field) => problems.includes(field));
      setState({ step: "failed", message: copy.errors.invalid, fields });
      return;
    }
    setState({ step: "sending" });
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...payload(data),
          locale,
          privacyVersion: PRIVACY_VERSION,
          website: data.get("website"),
        }),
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

  const help: Help<F> = {
    described: (field) =>
      failed.includes(field) ? { "aria-invalid": true, "aria-describedby": `${field}-error` } : {},
    problem: (field) =>
      failed.includes(field) && (
        <span className="field-error" id={`${field}-error`}>
          {errors[field]}
        </span>
      ),
  };

  return (
    <form ref={form} className="form" onSubmit={send} noValidate>
      <noscript>{copy.noScript}</noscript>
      <p className="form-note">{note}</p>
      {children(help)}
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

export const textOf = (data: FormData, name: string) => String(data.get(name) ?? "").trim();
export const looksLikeEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
