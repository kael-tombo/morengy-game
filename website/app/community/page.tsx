import { CommunityView } from "@/components/pages/CommunityView";
import { fighters } from "@/data/fighters";
import { publicFighters } from "@/domain/validation";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/community",
  title: "Community",
  description:
    "How fighters, families, practitioners, translators and artists can help preserve Malagasy fighting heritage.",
});

export default function Page() {
  return <CommunityView records={publicFighters(fighters).length} />;
}
