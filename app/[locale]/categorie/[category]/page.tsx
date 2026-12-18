import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticlesByCategory } from "@/lib/articles";
import { categoryLabel, isLocale, locales, t, type Locale } from "@/lib/i18n";
import { siteConfig } from "@/site.config";
import ArticleCard from "@/app/components/ArticleCard";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    siteConfig.categories.map((c) => ({ locale, category: c.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}): Promise<Metadata> {
  const { locale, category } = await params;
  if (!isLocale(locale)) return {};

  const label = categoryLabel(category, locale);
  return {
    title: label,
    description: `${label} — ${siteConfig.country[locale]}`,
    alternates: {
      canonical: `/${locale}/categorie/${category}`,
      languages: {
        fr: `/fr/categorie/${category}`,
        en: `/en/categorie/${category}`,
        es: `/es/categorie/${category}`,
      },
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}) {
  const { locale, category } = await params;
  if (!isLocale(locale)) notFound();
  if (!siteConfig.categories.some((c) => c.slug === category)) notFound();

  const loc = locale as Locale;
  const tr = t(loc);
  const articles = getArticlesByCategory(loc, category);

  return (
    <>
      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
        {tr.section}
      </p>
      <h1 className="mt-1 mb-8 border-b border-gray-200 pb-4 font-serif text-3xl font-bold text-[color:var(--color-brand)]">
        {categoryLabel(category, loc)}
      </h1>

      {articles.length === 0 ? (
        <p className="text-gray-500">{tr.noArticles}</p>
      ) : (
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-2">
          {articles.map((a) => (
            <ArticleCard key={a.slug} article={a} locale={loc} />
          ))}
        </div>
      )}
    </>
  );
}
