import { notFound } from "next/navigation";
import { RegionView } from "@/components/pages/RegionView";
import { getRegion, regions } from "@/data/regions";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ regionSlug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return regions.map(({ slug }) => ({ regionSlug: slug }));
}

export async function generateMetadata({ params }: Props) {
  const { regionSlug } = await params;
  const region = getRegion(regionSlug);
  if (!region) return {};
  return pageMetadata({
    path: `/world/${regionSlug}`,
    title: region.name.en,
    description: region.intro.en,
  });
}

export default async function Page({ params }: Props) {
  const { regionSlug } = await params;
  const region = getRegion(regionSlug);
  if (!region) notFound();
  return <RegionView region={region} />;
}
