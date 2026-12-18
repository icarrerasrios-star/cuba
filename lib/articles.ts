import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";
import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/site.config";

const CONTENT_DIR = path.join(process.cwd(), "content");

export type Article = {
  slug: string;
  locale: Locale;
  title: string;
  date: string;        // AAAA-MM-JJ
  category: string;    // slug de rubrique
  excerpt: string;
  image?: string;
  imageAlt?: string;
  author: string;
  readingMinutes: number;
};

export type ArticleWithBody = Article & { html: string };

function dirFor(locale: Locale) {
  return path.join(CONTENT_DIR, locale);
}

function listFiles(locale: Locale): string[] {
  const dir = dirFor(locale);
  if (!fs.existsSync(dir)) return [];
  // Les fichiers dont le nom commence par "_" sont ignorés :
  // ce sont vos gabarits et vos brouillons, ils ne sont pas publiés.
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"));
}

function parse(locale: Locale, filename: string) {
  const slug = filename.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(dirFor(locale), filename), "utf8");
  const { data, content } = matter(raw);

  const words = content.trim().split(/\s+/).length;

  const article: Article = {
    slug,
    locale,
    title: String(data.title ?? slug),
    date: String(data.date ?? "1970-01-01").slice(0, 10),
    category: String(data.category ?? "societe"),
    excerpt: String(data.excerpt ?? ""),
    image: data.image ? String(data.image) : undefined,
    imageAlt: data.imageAlt ? String(data.imageAlt) : undefined,
    author: String(data.author ?? siteConfig.defaultAuthor),
    readingMinutes: Math.max(1, Math.round(words / 200)),
  };

  return { article, content };
}

/** Tous les articles d'une langue, du plus récent au plus ancien. */
export function getArticles(locale: Locale): Article[] {
  return listFiles(locale)
    .map((f) => parse(locale, f).article)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getArticlesByCategory(locale: Locale, category: string): Article[] {
  return getArticles(locale).filter((a) => a.category === category);
}

/** Un article complet, avec son texte converti en HTML. */
export async function getArticle(
  locale: Locale,
  slug: string,
): Promise<ArticleWithBody | null> {
  const filename = `${slug}.md`;
  if (!fs.existsSync(path.join(dirFor(locale), filename))) return null;

  const { article, content } = parse(locale, filename);
  const processed = await remark().use(remarkGfm).use(remarkHtml).process(content);

  return { ...article, html: String(processed) };
}

/** Sert à Next.js pour fabriquer une page par article au moment de la publication. */
export function getAllSlugs(locale: Locale): string[] {
  return listFiles(locale).map((f) => f.replace(/\.md$/, ""));
}
