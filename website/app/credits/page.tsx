import { CreditsView } from "@/components/pages/TextViews";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/credits",
  title: "Credits",
  description:
    "The people and sources behind MORAINGY.",
});

export default function Page() {
  return <CreditsView />;
}
