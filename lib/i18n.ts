import { siteConfig } from "@/site.config";

export const locales = ["fr", "en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

/** Le nom de chaque langue, écrit dans cette langue. */
export const localeName: Record<Locale, string> = {
  fr: "Français",
  en: "English",
  es: "Español",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Petit dictionnaire des textes de l'interface. */
export const dictionary = {
  fr: {
    home: "Accueil",
    sections: "Rubriques",
    headline: "À la une",
    latest: "Derniers articles",
    readMore: "Lire la suite",
    by: "Par",
    backHome: "Retour à l’accueil",
    noArticles: "Aucun article pour le moment.",
    section: "Rubrique",
    switchTo: "English",
    allSections: "Toutes les rubriques",
    minuteRead: "min de lecture",
    publishedOn: "Publié le",
  },
  en: {
    home: "Home",
    sections: "Sections",
    headline: "Top story",
    latest: "Latest articles",
    readMore: "Read more",
    by: "By",
    backHome: "Back to home",
    noArticles: "No articles yet.",
    section: "Section",
    switchTo: "Français",
    allSections: "All sections",
    minuteRead: "min read",
    publishedOn: "Published on",
  },
  es: {
    home: "Inicio",
    sections: "Secciones",
    headline: "Destacado",
    latest: "Últimos artículos",
    readMore: "Leer más",
    by: "Por",
    backHome: "Volver al inicio",
    noArticles: "Todavía no hay artículos.",
    section: "Sección",
    switchTo: "Español",
    allSections: "Todas las secciones",
    minuteRead: "min de lectura",
    publishedOn: "Publicado el",
  },
} satisfies Record<Locale, Record<string, string>>;

export function t(locale: Locale) {
  return dictionary[locale];
}

export function categoryLabel(slug: string, locale: Locale): string {
  const found = siteConfig.categories.find((c) => c.slug === slug);
  return found ? found[locale] : slug;
}

export function formatDate(iso: string, locale: Locale): string {
  const tags = { fr: "fr-CA", en: "en-CA", es: "es-ES" } as const;
  return new Intl.DateTimeFormat(tags[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso + "T12:00:00"));
}
