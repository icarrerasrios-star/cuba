import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllSlugs, getArticle } from "@/lib/articles";
import {
  categoryLabel,
  formatDate,
  isLocale,
  locales,
  t,
  type Locale,
} from "@/lib/i18n";
import { siteConfig } from "@/site.config";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getAllSlugs(locale).map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const article = await getArticle(locale, slug);
  if (!article) return {};

  const image = article.image ?? "/images/og-defaut.svg";

  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: `/${locale}/article/${slug}`,
      languages: {
        fr: `/fr/article/${slug}`,
        en: `/en/article/${slug}`,
        es: `/es/article/${slug}`,
      },
    },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url: `${siteConfig.url}/${locale}/article/${slug}`,
      publishedTime: article.date,
      authors: [article.author],
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [image],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const loc = locale as Locale;
  const tr = t(loc);
  const article = await getArticle(loc, slug);
  if (!article) notFound();

  // Données structurées : aide Google à comprendre que c'est un article de presse.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    inLanguage: loc,
    author: { "@type": "Person", name: article.author },
    publisher: { "@type": "Organization", name: siteConfig.siteName[loc] },
    image: [`${siteConfig.url}${article.image ?? "/images/og-defaut.svg"}`],
    mainEntityOfPage: `${siteConfig.url}/${loc}/article/${slug}`,
  };

  return (
    <article className="mx-auto max-w-2xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
        href={`/${loc}/categorie/${article.category}`}
        className="text-xs font-semibold uppercase tracking-wide text-[color:var(--color-accent)] hover:underline"
      >
        {categoryLabel(article.category, loc)}
      </Link>

      <h1 className="mt-2 font-serif text-3xl font-bold leading-tight text-[color:var(--color-brand)] md:text-4xl">
        {article.title}
      </h1>

      {article.excerpt && (
        <p className="mt-3 text-lg text-gray-600">{article.excerpt}</p>
      )}

      <p className="mt-4 border-b border-gray-200 pb-4 text-sm text-gray-500">
        {tr.by} {article.author} · {tr.publishedOn}{" "}
        <time dateTime={article.date}>{formatDate(article.date, loc)}</time> ·{" "}
        {article.readingMinutes} {tr.minuteRead}
      </p>

      {article.image && (
        <figure className="my-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.image}
            alt={article.imageAlt ?? article.title}
            className="w-full rounded"
          />
          {article.imageAlt && (
            <figcaption className="mt-2 text-xs text-gray-500">
              {article.imageAlt}
            </figcaption>
          )}
        </figure>
      )}

      <div
        className="prose-article mt-6"
        dangerouslySetInnerHTML={{ __html: article.html }}
      />

      <p className="mt-12 border-t border-gray-200 pt-6">
        <Link href={`/${loc}`} className="text-[color:var(--color-brand-light)] underline">
          ← {tr.backHome}
        </Link>
      </p>
    </article>
  );
}
