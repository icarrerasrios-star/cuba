import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <p className="font-serif text-5xl font-bold text-[color:var(--color-brand)]">404</p>
      <p className="mt-3 text-gray-600">
        Page introuvable / Page not found
      </p>
      <Link href="/fr" className="mt-6 inline-block text-[color:var(--color-brand-light)] underline">
        Accueil / Home
      </Link>
    </div>
  );
}
