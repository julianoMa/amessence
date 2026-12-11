import type { Metadata } from 'next';
import { accueil, listeSoins, reglages, soin } from '../../../lib/contenu';
import PageSoin from '../../../components/PageSoin';
import { absolue, imagePartage, JsonLd, ldSoin, urlSite } from '../../../lib/seo';
import { img } from '../../../lib/format';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await listeSoins()).map(s => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const [{ data }, { data: r }, { data: p }] = await Promise.all([soin(slug), reglages(), accueil()]);
  const s = data.soin;
  const titre = `${s.titre}, ${r.reglages.nom}`;
  const description = s.meta_description || s.texte || undefined;
  const image = s.photo ? absolue(urlSite(r.reglages), img(s.photo, 1200)) : imagePartage(r.reglages, p.page);
  return {
    title: titre,
    description,
    alternates: { canonical: `/soins/${slug}` },
    openGraph: {
      type: 'article', locale: 'fr_FR', siteName: r.reglages.nom, url: `/soins/${slug}`,
      title: titre, description, ...(image ? { images: [{ url: image, alt: s.photo_alt || undefined }] } : {}),
    },
    ...(s.meta_search ? { other: { 'claude:search': s.meta_search } } : {}),
  };
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const [doc, site, soins, page] = await Promise.all([soin(slug), reglages(), listeSoins(), accueil()]);
  // Le menu des pages de soin reprend celui de l'accueil.
  const menu = (page.data.page.blocs || []).map((b: any) => ({ __typename: b?.__typename, menu: b?.menu, ancre: b?.ancre }));
  return (
    <>
      <JsonLd data={ldSoin(site.data.reglages, doc.data.soin, slug)} />
      <PageSoin doc={doc} site={site} soins={soins} slug={slug} menu={menu} />
    </>
  );
}
