"use client";

import type { Copy } from "@/content/copy";
import { topics } from "@/lib/forms/constants";
import type { Locale } from "@/lib/i18n";
import { FormFrame, looksLikeEmail, textOf } from "./form-frame";

type Field = "email" | "name" | "message" | "consent";
type Props = {
  kind: "waitlist" | "contact";
  locale: Locale;
  copy: Copy["forms"];
  submit: string;
  done: string;
  doneText: string;
};

const order: Field[] = ["name", "email", "message", "consent"];

function localProblems(kind: Props["kind"], data: FormData): Field[] {
  const problems: Field[] = [];
  if (!looksLikeEmail(textOf(data, "email"))) problems.push("email");
  if (kind === "waitlist" && data.get("consent") !== "on") problems.push("consent");
  if (kind === "contact") {
    const { length } = textOf(data, "message");
    if (!textOf(data, "name")) problems.push("name");
    if (length < 10 || length > 2000) problems.push("message");
  }
  return problems;
}

export function SubmissionForm({ kind, locale, copy, submit, done, doneText }: Props) {
  return (
    <FormFrame
      endpoint={`/api/${kind}`}
      locale={locale}
      copy={copy}
      errors={copy.errors}
      order={order}
      check={(data) => localProblems(kind, data)}
      payload={(data) =>
        kind === "waitlist"
          ? { email: data.get("email"), consent: true }
          : {
              email: data.get("email"),
              name: data.get("name"),
              topic: data.get("topic"),
              message: data.get("message"),
            }
      }
      note={copy.required}
      submit={submit}
      done={done}
      doneText={doneText}
    >
      {({ described, problem }) => (
        <>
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
        </>
      )}
    </FormFrame>
  );
}
