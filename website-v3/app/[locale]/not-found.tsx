import { NotFoundMessage } from "@/components/not-found-message";
import { getCopy } from "@/content/copy";

export default function NotFound() {
  return <NotFoundMessage copy={{ en: getCopy("en").notFound, fr: getCopy("fr").notFound }} />;
}
