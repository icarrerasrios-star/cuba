"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeName, locales, type Locale } from "@/lib/i18n";

/**
 * Propose les autres langues en remplaçant le premier morceau de l'adresse.
 * /fr/article/mon-texte  →  /es/article/mon-texte
 */
export default function LanguageSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname() ?? `/${locale}`;

  return (
    <div className="flex items-center gap-1.5">
      {locales
        .filter((l) => l !== locale)
        .map((l) => (
          <Link
            key={l}
            href={pathname.replace(/^\/(fr|en|es)/, `/${l}`) || `/${l}`}
            hrefLang={l}
            className="rounded border border-white/30 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-white/15"
          >
            {localeName[l]}
          </Link>
        ))}
    </div>
  );
}
