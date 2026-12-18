import path from "node:path";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Indique à Next que la racine du projet est bien ce dossier-ci.
  turbopack: { root: path.dirname(new URL(import.meta.url).pathname.slice(1)) },

  async redirects() {
    return [{ source: "/", destination: "/fr", permanent: false }];
  },
};
export default nextConfig;
