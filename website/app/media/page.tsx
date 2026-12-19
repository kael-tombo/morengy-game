import { MediaView } from "@/components/pages/MediaView";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/media",
  title: "Media",
  description:
    "Trailers, footage and approved images of MORAINGY, published only when they exist.",
});

export default function Page() {
  return <MediaView />;
}
