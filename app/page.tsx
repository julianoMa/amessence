import type { Metadata } from 'next';
import { accueil, listeSoins, reglages } from '../lib/contenu';
import PageAccueil from '../components/PageAccueil';

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await accueil();
  const p = data.page;
  return {
    title: p.meta_titre,
    description: p.meta_description,
    ...(p.meta_search ? { other: { 'claude:search': p.meta_search } } : {}),
  };
}

export default async function Page() {
  const [page, site, soins] = await Promise.all([accueil(), reglages(), listeSoins()]);
  return <PageAccueil page={page} site={site} soins={soins} />;
}
