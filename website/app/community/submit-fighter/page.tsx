import { SubmitIntro } from "@/components/pages/TextViews";
import { SubmitFighterForm } from "@/components/pages/FormViews";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/community/submit-fighter",
  title: "Submit a Fighter",
  description:
    "Nominate a Malagasy fighter for research and possible inclusion in the legacy archive.",
});

export default function Page() {
  return (
    <>
      <SubmitIntro />
      <div className="shell py-12 md:py-16">
        <SubmitFighterForm />
      </div>
    </>
  );
}
