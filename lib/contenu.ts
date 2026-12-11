// Lecture des contenus au moment du build, via le client GraphQL généré par TinaCMS.
import client from '../tina/__generated__/client';

/**
 * Avec Tina Cloud, les photos de la médiathèque sont renvoyées sous forme d'URL assets.tina.io.
 * Elles sont aussi enregistrées dans public/media/ : on les sert depuis le site lui-même,
 * pour que l'export statique (Netlify, Yorkhost) ne dépende pas de Tina.
 */
const CLOUD = /^https:\/\/assets\.tina\.io\/[^/]+\//;
const local = <T,>(v: T): T => {
  if (typeof v === 'string') return (CLOUD.test(v) ? v.replace(CLOUD, '/media/') : v) as T;
  if (Array.isArray(v)) return v.map(local) as T;
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, local(x)])) as T;
  return v;
};
const prepare = <R extends { data: unknown }>(res: R): R => ({ ...res, data: local(res.data) });

export type SoinResume = { slug: string; titre: string; resume: string; icone: string; photo: string; photo_alt: string };

/** Tous les soins visibles, dans l'ordre d'affichage. */
export async function listeSoins() {
  const res = await client.queries.soinConnection({ first: 200 });
  const nodes = (res.data.soinConnection.edges || []).map(e => local(e?.node)).filter(Boolean) as any[];
  return nodes
    .filter(s => s.titre && !s.masquer)
    .sort((a, b) => (a.ordre ?? 999) - (b.ordre ?? 999) || a.titre.localeCompare(b.titre, 'fr'))
    .map(s => ({
      slug: s._sys.filename, titre: s.titre, resume: s.resume || '', icone: s.icone || '',
      photo: s.photo || '', photo_alt: s.photo_alt || '',
    })) as SoinResume[];
}

export const reglages = async () => prepare(await client.queries.reglages({ relativePath: 'site.json' }));
export const accueil = async () => prepare(await client.queries.page({ relativePath: 'accueil.json' }));
export const soin = async (slug: string) => prepare(await client.queries.soin({ relativePath: `${slug}.json` }));
