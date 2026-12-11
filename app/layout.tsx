import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { accueil, reglages } from '../lib/contenu';
import { imagePartage, urlSite } from '../lib/seo';
import '../styles/style.css';
import '../styles/sections.css';
import '../styles/soin.css';
import '../styles/blocs.css';

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#F5E2E3' };

// Réglages communes à toutes les pages : adresse du site (pour les URL absolues) et aperçu de partage.
export async function generateMetadata(): Promise<Metadata> {
  const [{ data: r }, { data: p }] = await Promise.all([reglages(), accueil()]);
  const image = imagePartage(r.reglages, p.page);
  return {
    metadataBase: new URL(urlSite(r.reglages)),
    applicationName: r.reglages.nom,
    openGraph: { type: 'website', locale: 'fr_FR', siteName: r.reglages.nom, ...(image ? { images: [{ url: image }] } : {}) },
    twitter: { card: 'summary_large_image' },
    formatDetection: { telephone: false },
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@300;400;500;700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/light/style.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
