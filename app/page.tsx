import type { Metadata } from 'next';
import { accueil, listeSoins, reglages } from '../lib/contenu';
import PageAccueil from '../components/PageAccueil';
import { imagePartage, JsonLd, ldAccueil } from '../lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const [{ data }, { data: r }] = await Promise.all([accueil(), reglages()]);
  const p = data.page;
  const image = imagePartage(r.reglages, p);
  return {
    title: p.meta_titre,
    description: p.meta_description,
    alternates: { canonical: '/' },
    openGraph: {
      type: 'website', locale: 'fr_FR', siteName: r.reglages.nom, url: '/',
      title: p.meta_titre || r.reglages.nom, description: p.meta_description || undefined,
      ...(image ? { images: [{ url: image }] } : {}),
    },
    ...(p.meta_search ? { other: { 'claude:search': p.meta_search } } : {}),
  };
}

export default async function Page() {
  const [page, site, soins] = await Promise.all([accueil(), reglages(), listeSoins()]);
  return (
    <>
      <JsonLd data={ldAccueil(site.data.reglages, page.data.page, soins)} />
      <PageAccueil page={page} site={site} soins={soins} />
    </>
  );
}
