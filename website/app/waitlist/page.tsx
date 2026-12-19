import { AccessView } from "@/components/pages/TextViews";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/waitlist",
  title: "Game Access",
  description:
    "MORAINGY is in development. There is no demo or download yet.",
});

export default function Page() {
  return <AccessView />;
}
