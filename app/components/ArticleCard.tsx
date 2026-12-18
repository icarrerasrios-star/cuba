import Link from "next/link";
import type { Article } from "@/lib/articles";
import { categoryLabel, formatDate, t, type Locale } from "@/lib/i18n";

export default function ArticleCard({
  article,
  locale,
  featured = false,
}: {
  article: Article;
  locale: Locale;
  featured?: boolean;
}) {
  const tr = t(locale);
  const href = `/${locale}/article/${article.slug}`;

  return (
    <article className={featured ? "md:col-span-2" : ""}>
      <Link href={href} className="group block">
        {article.image && (
          <div className="mb-3 overflow-hidden rounded bg-gray-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={article.image}
              alt={article.imageAlt ?? article.title}
              className={`w-full object-cover transition group-hover:scale-[1.02] ${
                featured ? "aspect-[16/7]" : "aspect-[16/9]"
              }`}
            />
          </div>
        )}

        <div className="mb-1.5 flex items-center gap-2 text-xs">
          <span className="font-semibold uppercase tracking-wide text-[color:var(--color-accent)]">
            {categoryLabel(article.category, locale)}
          </span>
          <span className="text-gray-400">·</span>
          <time dateTime={article.date} className="text-gray-500">
            {formatDate(article.date, locale)}
          </time>
        </div>

        <h2
          className={`font-serif font-bold leading-tight text-[color:var(--color-brand)] group-hover:underline ${
            featured ? "text-3xl md:text-4xl" : "text-xl"
          }`}
        >
          {article.title}
        </h2>

        {article.excerpt && (
          <p className={`mt-2 text-gray-600 ${featured ? "text-lg" : "text-[0.95rem]"}`}>
            {article.excerpt}
          </p>
        )}

        <p className="mt-2 text-xs text-gray-500">
          {tr.by} {article.author} · {article.readingMinutes} {tr.minuteRead}
        </p>
      </Link>
    </article>
  );
}
