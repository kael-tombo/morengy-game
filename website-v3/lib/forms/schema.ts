import { z } from "zod";
import { PRIVACY_VERSION, regions, topics } from "./constants";
import { cleanLink } from "./link";

const email = z
  .string()
  .trim()
  .max(254)
  .pipe(z.email())
  .transform((value) => value.toLowerCase());

const shared = {
  locale: z.enum(["en", "fr"]),
  privacyVersion: z.literal(PRIVACY_VERSION),
  /** Honeypot. People never see it; a filled value is discarded. */
  website: z.string().max(200).default(""),
};

export const waitlistSchema = z.strictObject({ ...shared, email, consent: z.literal(true) });
export const contactSchema = z.strictObject({
  ...shared,
  email,
  name: z.string().trim().min(1).max(100),
  topic: z.enum(topics),
  message: z.string().trim().min(10).max(2000),
});

const line = (max: number) => z.string().trim().max(max).default("");

/** A lead for private review. It is never a permission, and the link is never opened by this site. */
export const contributionSchema = z
  .strictObject({
    ...shared,
    link: line(500).transform((value, context) => {
      if (!value) return "";
      const link = cleanLink(value);
      if (link) return link;
      context.addIssue({ code: "custom", message: "link" });
      return z.NEVER;
    }),
    description: line(2000).refine((value) => value === "" || value.length >= 10),
    region: z.enum(regions),
    subject: line(120),
    when: line(60),
    email: z.union([z.literal(""), email]).default(""),
    understood: z.literal(true),
  })
  .refine((data) => data.link || data.description, { path: ["description"] });
