import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import "@/app/globals.css";
import { siteConfig } from "@/site.config";
import { isLocale, locales, t, type Locale } from "@/lib/i18n";
import LanguageSwitch from "@/app/components/LanguageSwitch";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: siteConfig.siteName[locale],
      template: `%s — ${siteConfig.siteName[locale]}`,
    },
    description: siteConfig.description[locale],
    alternates: {
      canonical: `/${locale}`,
      languages: { fr: "/fr", en: "/en", es: "/es" },
    },
    openGraph: {
      type: "website",
      locale: { fr: "fr_CA", en: "en_CA", es: "es_ES" }[locale],
      url: `${siteConfig.url}/${locale}`,
      siteName: siteConfig.siteName[locale],
      title: siteConfig.siteName[locale],
      description: siteConfig.description[locale],
      images: [{ url: "/images/og-defaut.svg", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: siteConfig.siteName[locale],
      description: siteConfig.description[locale],
      images: ["/images/og-defaut.svg"],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const loc = locale as Locale;
  const tr = t(loc);

  return (
    <html lang={loc}>
      <body className="flex min-h-screen flex-col">
        <header className="bg-[color:var(--color-brand)] text-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-5">
            <Link href={`/${loc}`} className="font-serif text-2xl font-bold leading-none">
              {siteConfig.siteName[loc]}
            </Link>
            <LanguageSwitch locale={loc} />
          </div>

          <nav className="border-t border-white/15">
            <ul className="mx-auto flex max-w-5xl flex-wrap gap-x-5 gap-y-1 px-4 py-2 text-sm">
              <li>
                <Link href={`/${loc}`} className="hover:underline">
                  {tr.home}
                </Link>
              </li>
              {siteConfig.categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/${loc}/categorie/${c.slug}`} className="hover:underline">
                    {c[loc]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">{children}</main>

        <footer className="border-t border-gray-200 bg-gray-50">
          <div className="mx-auto max-w-5xl px-4 py-6 text-sm text-gray-500">
            © {new Date().getFullYear()} {siteConfig.siteName[loc]} ·{" "}
            {siteConfig.country[loc]}
          </div>
        </footer>
      </body>
    </html>
  );
}
