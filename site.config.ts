// ============================================================
//  RÉGLAGES DU SITE — c'est le seul fichier à modifier
//  pour changer le pays, le nom du site ou les rubriques.
// ============================================================

export const siteConfig = {
  // Le pays couvert par le site.
  country: { fr: "Cuba", en: "Cuba", es: "Cuba" },

  // Le nom affiché en haut du site.
  siteName: {
    fr: "Actualités de Cuba",
    en: "Cuba News",
    es: "Noticias de Cuba",
  },

  // Phrase de présentation (utilisée par Google et les réseaux sociaux).
  description: {
    fr: "Articles et nouvelles sur Cuba : politique, économie, société et culture.",
    en: "Articles and news about Cuba: politics, economy, society and culture.",
    es: "Artículos y noticias sobre Cuba: política, economía, sociedad y cultura.",
  },

  // L'adresse publique du site, une fois en ligne (sans barre oblique finale).
  url: "https://actualites-cuba.vercel.app",

  // Le nom qui apparaît sous les articles si vous n'en mettez pas dans l'article.
  defaultAuthor: "La rédaction",

  // Les rubriques. « slug » est le mot qui apparaît dans l'adresse web
  // (sans accent, sans espace, sans majuscule).
  categories: [
    { slug: "politique", fr: "Politique", en: "Politics", es: "Política" },
    { slug: "economie", fr: "Économie", en: "Economy", es: "Economía" },
    { slug: "societe", fr: "Société", en: "Society", es: "Sociedad" },
    { slug: "culture", fr: "Culture", en: "Culture", es: "Cultura" },
  ],
} as const;

export type CategorySlug = (typeof siteConfig.categories)[number]["slug"];
