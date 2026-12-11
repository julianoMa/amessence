// Plan du site pour Google (/sitemap.xml), généré au build à partir des soins visibles.
import type { MetadataRoute } from 'next';
import { listeSoins, reglages } from '../lib/contenu';
import { urlSite } from '../lib/seo';

export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ data: r }, soins] = await Promise.all([reglages(), listeSoins()]);
  const base = urlSite(r.reglages);
  const maj = new Date();
  return [
    { url: `${base}/`, lastModified: maj, changeFrequency: 'monthly', priority: 1 },
    ...soins.map(s => ({ url: `${base}/soins/${s.slug}`, lastModified: maj, changeFrequency: 'monthly' as const, priority: 0.8 })),
  ];
}
