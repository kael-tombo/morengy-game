import { ArenasView } from "@/components/pages/ArenasView";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/game/arenas",
  title: "Arenas",
  description:
    "Proposed fighting grounds inspired by real places across Madagascar, from Antsiranana to the Androy spiny forest.",
});

export default function Page() {
  return <ArenasView />;
}
