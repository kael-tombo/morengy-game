import { FaqView } from "@/components/pages/TextViews";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/faq",
  title: "FAQ",
  description:
    "Release, platforms, real fighters, rights and the name: direct answers about MORAINGY.",
});

export default function Page() {
  return <FaqView />;
}
