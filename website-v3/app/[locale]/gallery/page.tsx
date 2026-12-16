import Link from "next/link";
import { Lightbox } from "@/components/lightbox";
import { ConceptImage, PageIntro } from "@/components/ui";
import { getCopy } from "@/content/copy";
import { allAssets, assetKinds } from "@/lib/assets";
import { href } from "@/lib/i18n";
import { readLocale, type LocaleParams } from "@/lib/params";
import { oneOf } from "@/lib/search";
import { pageMeta } from "@/lib/site";

type Props = LocaleParams & { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { gallery } = getCopy(locale);
  return pageMeta(locale, "/gallery", gallery.title, gallery.description);
}

export default async function GalleryPage({ params, searchParams }: Props) {
  const locale = await readLocale(params);
  const copy = getCopy(locale);
  const { gallery } = copy;
  const type = oneOf((await searchParams).type, assetKinds);
  const shown = allAssets.filter((asset) => !type || asset.kind === type);
  const path = href(locale, "/gallery");
  return (
    <>
      <PageIntro title={gallery.headline} lead={gallery.lead}>
        <nav className="anchors" aria-label={gallery.filter}>
          <Link href={path} scroll={false} aria-current={type ? undefined : "true"}>
            {gallery.all} ({allAssets.length})
          </Link>
          {assetKinds.map((kind) => (
            <Link key={kind} href={`${path}?type=${kind}`} scroll={false} aria-current={type === kind ? "true" : undefined}>
              {gallery[kind]} ({allAssets.filter((asset) => asset.kind === kind).length})
            </Link>
          ))}
        </nav>
      </PageIntro>
      <section className="wrap page-end">
        {shown.length === 0 && <p className="lead">{gallery.none}</p>}
        <ul className="gallery">
          {shown.map((asset, index) => (
            <li key={asset.id}>
              <Lightbox
                image={{
                  src: asset.src,
                  width: asset.width,
                  height: asset.height,
                  alt: asset.alt[locale],
                  title: asset.title[locale],
                }}
                caption={copy.concept}
                credit={gallery.credit}
                labels={{ open: gallery.open, close: gallery.close }}
              >
                <ConceptImage id={asset.id} locale={locale} sizes="(min-width: 60rem) 46vw, 100vw" priority={index === 0} />
                <h2>{asset.title[locale]}</h2>
                <p className="quiet">{gallery.credit}</p>
              </Lightbox>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
