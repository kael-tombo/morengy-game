import { DevlogList } from "@/components/sections";
import { PageIntro } from "@/components/ui";
import { getCopy } from "@/content/copy";
import { devlog } from "@/content/devlog";
import { readLocale, type LocaleParams } from "@/lib/params";
import { pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { news } = getCopy(locale);
  return pageMeta(locale, "/news", news.title, news.description);
}

export default async function NewsPage({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const { news } = getCopy(locale);
  return (
    <>
      <PageIntro title={news.headline} lead={news.lead} />
      <section className="wrap page-end">
        <DevlogList entries={devlog} locale={locale} />
      </section>
    </>
  );
}
