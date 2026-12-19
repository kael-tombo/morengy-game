"use client";

import type { Copy } from "@/content/copy";
import { regions } from "@/lib/forms/constants";
import { cleanLink } from "@/lib/forms/link";
import type { Locale } from "@/lib/i18n";
import { FormFrame, looksLikeEmail, textOf } from "./form-frame";

const order = ["link", "description", "email", "understood"] as const;
type Field = (typeof order)[number];

function check(data: FormData): Field[] {
  const link = textOf(data, "link");
  const description = textOf(data, "description");
  const email = textOf(data, "email");
  const wrong: Field[] = [];
  if (link && !cleanLink(link)) wrong.push("link");
  if (description ? description.length < 10 : !link) wrong.push("description");
  if (email && !looksLikeEmail(email)) wrong.push("email");
  if (data.get("understood") !== "on") wrong.push("understood");
  return wrong;
}

const payload = (data: FormData) => ({
  link: textOf(data, "link"),
  description: textOf(data, "description"),
  region: data.get("region"),
  subject: textOf(data, "subject"),
  when: textOf(data, "when"),
  email: textOf(data, "email"),
  understood: true,
});

export function ContributeForm({ locale, copy, text }: { locale: Locale; copy: Copy["forms"]; text: Copy["contribute"] }) {
  const { fields } = text;
  return (
    <FormFrame
      endpoint="/api/contribute"
      locale={locale}
      copy={copy}
      errors={text.errors}
      order={order}
      check={check}
      payload={payload}
      note={text.required}
      submit={text.submit}
      done={text.done}
      doneText={text.doneText}
    >
      {({ described, problem }) => (
        <>
          <div className="field">
            <label>
              {fields.link}
              {/* Plain text, so an address pasted without https:// is still accepted. */}
              <input name="link" inputMode="url" autoComplete="off" maxLength={500} {...described("link")} />
            </label>
            {problem("link")}
          </div>
          <div className="field">
            <label>
              {fields.description}
              <textarea name="description" rows={5} maxLength={2000} {...described("description")} />
            </label>
            {problem("description")}
          </div>
          <label>
            {fields.region}
            <select name="region" defaultValue="unknown">
              {regions.map((region) => (
                <option key={region} value={region}>
                  {text.regions[region]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {fields.subject}
            <input name="subject" autoComplete="off" maxLength={120} />
          </label>
          <label>
            {fields.when}
            <input name="when" autoComplete="off" maxLength={60} />
          </label>
          <div className="field">
            <label>
              {fields.email}
              <input name="email" type="email" autoComplete="email" maxLength={254} {...described("email")} />
            </label>
            {problem("email")}
          </div>
          <div>
            <label className="check">
              <input name="understood" type="checkbox" required {...described("understood")} />
              <span>{fields.understood}</span>
            </label>
            {problem("understood")}
          </div>
        </>
      )}
    </FormFrame>
  );
}
