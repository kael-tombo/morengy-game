import { createLimiter, handleForm } from "@/lib/forms/handler";
import { contactSchema } from "@/lib/forms/schema";
import { configuredStore } from "@/lib/forms/store";

const allow = createLimiter();

export function POST(request: Request) {
  return handleForm(request, { kind: "contact", schema: contactSchema, store: configuredStore(), allow });
}
