// /robots.txt : tout le site est ouvert aux moteurs, sauf l'interface d'édition.
import type { MetadataRoute } from 'next';
import { reglages } from '../lib/contenu';
import { urlSite } from '../lib/seo';

export const dynamic = 'force-static';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const { data: r } = await reglages();
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/admin/' },
    sitemap: `${urlSite(r.reglages)}/sitemap.xml`,
  };
}
