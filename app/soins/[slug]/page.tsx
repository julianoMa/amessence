import type { Metadata } from 'next';
import { accueil, listeSoins, reglages, soin } from '../../../lib/contenu';
import PageSoin from '../../../components/PageSoin';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await listeSoins()).map(s => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const [{ data }, { data: r }] = await Promise.all([soin(slug), reglages()]);
  const s = data.soin;
  return {
    title: `${s.titre}, ${r.reglages.nom}`,
    description: s.meta_description || s.texte,
    ...(s.meta_search ? { other: { 'claude:search': s.meta_search } } : {}),
  };
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const [doc, site, soins, page] = await Promise.all([soin(slug), reglages(), listeSoins(), accueil()]);
  // Le menu des pages de soin reprend celui de l'accueil.
  const menu = (page.data.page.blocs || []).map((b: any) => ({ __typename: b?.__typename, menu: b?.menu, ancre: b?.ancre }));
  return <PageSoin doc={doc} site={site} soins={soins} slug={slug} menu={menu} />;
}
