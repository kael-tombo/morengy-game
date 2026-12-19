import { CommunityView } from "@/components/pages/CommunityView";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/community",
  title: "Community",
  description:
    "How fighters, families, practitioners, translators and artists can help preserve Malagasy fighting heritage.",
});

export default function Page() {
  return <CommunityView />;
}
