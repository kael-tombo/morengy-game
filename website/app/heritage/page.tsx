import { HeritageView } from "@/components/pages/HeritageView";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/heritage",
  title: "Cultural Heritage",
  description:
    "What published sources say about Moraingy, Diamanga and Moring, including where they contradict each other.",
});

export default function Page() {
  return <HeritageView />;
}
