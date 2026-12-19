import { DiasporaView } from "@/components/pages/DiasporaView";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/diaspora",
  title: "For the Diaspora",
  description:
    "A game for Malagasy families around the world, and the traditions that already travel with them.",
});

export default function Page() {
  return <DiasporaView />;
}
