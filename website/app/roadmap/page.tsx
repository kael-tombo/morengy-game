import { RoadmapView } from "@/components/pages/RoadmapView";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/roadmap",
  title: "Roadmap",
  description:
    "The proposed path from a two-fighter prototype to a national game, with targets that can move.",
});

export default function Page() {
  return <RoadmapView />;
}
