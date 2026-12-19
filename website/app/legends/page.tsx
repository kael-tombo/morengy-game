import { LegendsView } from "@/components/pages/LegendsView";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/legends",
  title: "Hall of Legends",
  description:
    "The planned in-game museum of Malagasy fighters. Biographies and memorials will always be free.",
});

export default function Page() {
  return <LegendsView />;
}
