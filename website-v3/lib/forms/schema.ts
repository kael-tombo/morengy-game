import { z } from "zod";
import { PRIVACY_VERSION, topics } from "./constants";


const email = z
  .string()
  .trim()
  .max(254)
  .pipe(z.email())
  .transform((value) => value.toLowerCase());

const shared = {
  email,
  locale: z.enum(["en", "fr"]),
  privacyVersion: z.literal(PRIVACY_VERSION),
  /** Honeypot. People never see it; a filled value is discarded. */
  website: z.string().max(200).default(""),
};

export const waitlistSchema = z.strictObject({ ...shared, consent: z.literal(true) });
export const contactSchema = z.strictObject({
  ...shared,
  name: z.string().trim().min(1).max(100),
  topic: z.enum(topics),
  message: z.string().trim().min(10).max(2000),
});
