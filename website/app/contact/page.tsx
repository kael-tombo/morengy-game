import { Suspense } from "react";
import { ContactIntro } from "@/components/pages/TextViews";
import { ContactForm } from "@/components/pages/FormViews";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/contact",
  title: "Contact",
  description:
    "Ask a question, correct a record or request its removal.",
});

export default function Page() {
  return (
    <>
      <ContactIntro />
      <div className="shell py-12 md:py-16">
        {/* Reads URL parameters, so it renders in the browser. */}
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <ContactForm />
        </Suspense>
      </div>
    </>
  );
}
