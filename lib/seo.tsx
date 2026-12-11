// Référencement : adresse du site, images de partage et données structurées (schema.org) lues par Google.
import { img, telHref } from './format';
import type { SoinResume } from './contenu';

/**
 * Adresse publique du site, sans « / » final.
 * Ordre : champ « Adresse du site » des réglages, puis NEXT_PUBLIC_SITE_URL, puis URL (fournie par Netlify).
 */
export const urlSite = (r: any): string => {
  const u = String(r?.url_site || process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || '').trim().replace(/\/+$/, '');
  if (u) return u;
  console.warn("⚠ Adresse du site inconnue : renseignez « Adresse du site » dans les Réglages généraux (Tina).");
  return 'http://localhost:3000';
};

/** URL absolue à partir d'un chemin du site (/media/…) ou d'une URL déjà complète. */
export const absolue = (base: string, chemin: string) => (/^https?:\/\//.test(chemin) ? chemin : base + (chemin.startsWith('/') ? '' : '/') + chemin);

/** Image de partage : celle des réglages, sinon la photo de l'accueil. */
export const imagePartage = (r: any, page: any): string => {
  const hero = (page?.blocs || []).find((b: any) => b?.image)?.image;
  const src = r?.image_partage || hero || '';
  return src ? absolue(urlSite(r), img(src, 1200)) : '';
};

/** Code postal et commune depuis un texte du type « 81250 Alban ». */
const adresse = (texte: string, nom: string) => {
  const m = String(texte || '').match(/\b(\d{5})\s+([^.,]+)/);
  const cp = m?.[1] || '';
  return {
    '@type': 'PostalAddress',
    postalCode: cp || undefined,
    addressLocality: (m?.[2] || nom || '').trim(),
    addressRegion: /^(81|12)/.test(cp) ? 'Occitanie' : undefined,
    addressCountry: 'FR',
  };
};

/** Fiche « entreprise locale » pour l'accueil : nom, téléphone, lieux, praticienne, soins, questions fréquentes. */
export const ldAccueil = (r: any, page: any, soins: SoinResume[]) => {
  const base = urlSite(r);
  const blocs: any[] = page?.blocs || [];
  const contact = blocs.find(b => String(b?.__typename || b?._template || '').toLowerCase().endsWith('contact'));
  const therapeute = blocs.find(b => String(b?.__typename || b?._template || '').toLowerCase().endsWith('therapeute'));
  const infos = blocs.find(b => (b?.faq || []).length);
  const lieux = (contact?.lieux || []).filter((l: any) => l?.nom || l?.adresse);
  const image = imagePartage(r, page);
  const horaires = (r?.horaires || []).filter((h: any) => h?.jours?.length && h?.ouverture && h?.fermeture);
  const id = `${base}/#entreprise`;

  const graph: any[] = [
    {
      '@type': 'HealthAndBeautyBusiness',
      '@id': id,
      name: r?.nom,
      description: r?.pied_description || page?.meta_description,
      url: `${base}/`,
      telephone: telHref(r?.telephone),
      image: image || undefined,
      address: lieux.map((l: any) => adresse(l.adresse, l.nom)),
      areaServed: (r?.pied_contact || []).map((l: string) => ({ '@type': 'Place', name: l })),
      sameAs: r?.fiche_google ? [r.fiche_google] : undefined,
      openingHoursSpecification: horaires.length
        ? horaires.map((h: any) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.jours, opens: h.ouverture, closes: h.fermeture }))
        : undefined,
      founder: therapeute
        ? { '@type': 'Person', name: String(therapeute.intro || '').match(/Je suis (\p{Lu}[\p{L}-]+)/u)?.[1] || undefined, jobTitle: 'Relaxologue' }
        : undefined,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Soins',
        itemListElement: soins.map(s => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.titre, description: s.resume || undefined, url: `${base}/soins/${s.slug}` },
        })),
      },
    },
    { '@type': 'WebSite', '@id': `${base}/#site`, url: `${base}/`, name: r?.nom, inLanguage: 'fr-FR', publisher: { '@id': id } },
  ];

  if (infos) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: infos.faq.filter((q: any) => q?.question && q?.reponse).map((q: any) => ({
        '@type': 'Question', name: q.question, acceptedAnswer: { '@type': 'Answer', text: q.reponse },
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
};

/** Page de soin : le service proposé et le fil d'Ariane (Accueil > Soin). */
export const ldSoin = (r: any, s: any, slug: string) => {
  const base = urlSite(r);
  const url = `${base}/soins/${slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: s?.titre,
        description: s?.meta_description || s?.texte || s?.resume,
        url,
        image: s?.photo ? absolue(base, img(s.photo, 1200)) : undefined,
        provider: { '@id': `${base}/#entreprise` },
        areaServed: (r?.pied_contact || []).map((l: string) => ({ '@type': 'Place', name: l })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: r?.nom || 'Accueil', item: `${base}/` },
          { '@type': 'ListItem', position: 2, name: s?.titre, item: url },
        ],
      },
    ],
  };
};

/** Balise <script type="application/ld+json"> ; « < » est échappé pour ne jamais fermer la balise. */
export const JsonLd = ({ data }: { data: unknown }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
);
