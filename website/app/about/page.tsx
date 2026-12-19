import { AboutView } from "@/components/pages/TextViews";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/about",
  title: "About",
  description:
    "Where the MORAINGY project comes from, what it is for, and what it will not do.",
});

export default function Page() {
  return <AboutView />;
}
