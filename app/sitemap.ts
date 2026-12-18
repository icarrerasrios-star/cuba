import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/articles";
import { locales } from "@/lib/i18n";
import { siteConfig } from "@/site.config";

/** Plan du site : la liste des pages donnée à Google. */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    entries.push({
      url: `${siteConfig.url}/${locale}`,
      lastModified: new Date(),
      priority: 1,
    });

    for (const c of siteConfig.categories) {
      entries.push({
        url: `${siteConfig.url}/${locale}/categorie/${c.slug}`,
        priority: 0.5,
      });
    }

    for (const a of getArticles(locale)) {
      entries.push({
        url: `${siteConfig.url}/${locale}/article/${a.slug}`,
        lastModified: new Date(a.date),
        priority: 0.8,
      });
    }
  }

  return entries;
}
