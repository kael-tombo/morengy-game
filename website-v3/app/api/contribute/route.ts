import { createLimiter, handleForm } from "@/lib/forms/handler";
import { contributionSchema } from "@/lib/forms/schema";
import { configuredStore } from "@/lib/forms/store";

const allow = createLimiter();

export function POST(request: Request) {
  return handleForm(request, { kind: "contribution", schema: contributionSchema, store: configuredStore(), allow });
}
