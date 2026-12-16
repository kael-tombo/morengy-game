import { createLimiter, handleForm } from "@/lib/forms/handler";
import { waitlistSchema } from "@/lib/forms/schema";
import { configuredStore } from "@/lib/forms/store";

const allow = createLimiter();

export function POST(request: Request) {
  return handleForm(request, { kind: "waitlist", schema: waitlistSchema, store: configuredStore(), allow });
}
