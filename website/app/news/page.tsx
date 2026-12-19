import { NewsView } from "@/components/pages/NewsViews";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/news",
  title: "Development Journal",
  description:
    "Dated updates on the development of MORAINGY and the research behind it.",
});

export default function Page() {
  return <NewsView />;
}
