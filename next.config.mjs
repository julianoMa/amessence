// Export statique : `next build` produit le dossier out/ (HTML, CSS, JS), publié par Netlify et envoyé chez Yorkhost.
/** @type {import('next').NextConfig} */
export default {
  output: 'export',
  trailingSlash: false,
  images: { unoptimized: true },
  // Pas de fichier AGENTS.md généré automatiquement par `next dev`.
  agentRules: false,
  experimental: { agentUpgrade: false },
};
