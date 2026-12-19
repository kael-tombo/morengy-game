import { WorldView } from "@/components/pages/WorldView";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/world",
  title: "Explore Madagascar",
  description:
    "Nine areas of Madagascar, the fighters documented in each, and what still needs to be researched.",
});

export default function Page() {
  return <WorldView />;
}
