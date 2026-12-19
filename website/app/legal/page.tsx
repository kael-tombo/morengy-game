import { LegalView } from "@/components/pages/TextViews";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/legal",
  title: "Legal & Privacy",
  description:
    "What this site stores, how messages are handled, and the rights of the people named here.",
});

export default function Page() {
  return <LegalView />;
}
