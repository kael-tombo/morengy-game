import { notFound } from "next/navigation";
import { FighterView } from "@/components/pages/FighterView";
import { fighters } from "@/data/fighters";
import { nextFighter } from "@/domain/fighters";
import { publicFighters } from "@/domain/validation";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return publicFighters(fighters).map(({ slug }) => ({ slug: slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const fighter = publicFighters(fighters).find((f) => f.slug === slug);
  if (!fighter) return {};
  return {
    ...pageMetadata({
      path: `/fighters/${slug}`,
      title: fighter.displayName,
      description: fighter.summary.en,
    }),
    // Unverified records about real people stay out of search engines.
    robots: fighter.editorialStatus === "PUBLISHED" ? undefined : { index: false, follow: true },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const register = publicFighters(fighters);
  const fighter = register.find((f) => f.slug === slug);
  if (!fighter) notFound();
  const { slug: nextSlug, displayName } = nextFighter(register, slug);
  return <FighterView fighter={fighter} next={{ slug: nextSlug, displayName }} />;
}
