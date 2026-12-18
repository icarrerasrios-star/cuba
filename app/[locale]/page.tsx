import { notFound } from "next/navigation";
import { getArticles } from "@/lib/articles";
import { isLocale, t, type Locale } from "@/lib/i18n";
import { siteConfig } from "@/site.config";
import ArticleCard from "@/app/components/ArticleCard";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const loc = locale as Locale;
  const tr = t(loc);
  const articles = getArticles(loc);
  const [featured, ...rest] = articles;

  return (
    <>
      <p className="mb-8 border-b border-gray-200 pb-4 text-gray-600">
        {siteConfig.description[loc]}
      </p>

      {articles.length === 0 && <p className="text-gray-500">{tr.noArticles}</p>}

      {featured && (
        <section className="mb-10">
          <h1 className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400">
            {tr.headline}
          </h1>
          <ArticleCard article={featured} locale={loc} featured />
        </section>
      )}

      {rest.length > 0 && (
        <section>
          <h2 className="mb-5 border-b border-gray-200 pb-2 text-xs font-semibold uppercase tracking-widest text-gray-400">
            {tr.latest}
          </h2>
          <div className="grid gap-x-8 gap-y-10 md:grid-cols-2">
            {rest.map((a) => (
              <ArticleCard key={a.slug} article={a} locale={loc} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
