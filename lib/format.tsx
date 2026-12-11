// Petites fonctions de mise en forme partagées par les sections.
import type { ReactNode } from 'react';

/** "07 69 03 66 88" -> "+33769036688" (lien tel: / sms:). */
export const telHref = (tel: string | null | undefined = '') => {
  const d = String(tel ?? '').replace(/[^\d+]/g, '');
  return d.startsWith('0') ? '+33' + d.slice(1) : d;
};

/**
 * Texte multi-lignes -> paragraphes.
 * Une ligne vide sépare deux paragraphes ; une ligne qui commence par "### " devient un intertitre.
 * field : attribut data-tina-field, pour que la cliente puisse cliquer sur le texte dans l'aperçu.
 */
export const paras = (text: string | null | undefined, field?: string): ReactNode[] =>
  String(text ?? '').split(/\n\s*\n/).map(b => b.trim()).filter(Boolean).map((b, i) => {
    if (b.startsWith('### ')) return <h3 key={i} data-tina-field={field}>{b.slice(4).trim()}</h3>;
    const lines = b.split('\n');
    return <p key={i} data-tina-field={field}>{lines.flatMap((l, j) => (j ? [<br key={j} />, l] : [l]))}</p>;
  });

/**
 * Chemin d'image saisi dans le CMS -> URL utilisable dans la page.
 * Pour Unsplash, la largeur demandée est ajustée.
 */
export const img = (src: string | null | undefined, width?: number) => {
  if (!src) return '';
  if (width && /images\.unsplash\.com/.test(src)) return src.replace(/([?&]w=)\d+/, `$1${width}`);
  return src;
};

/** Lien saisi dans le CMS ("#contact", "https://…", "/soins/yoga") -> href, en tenant compte de la page courante. */
export const lien = (href: string | null | undefined, home: boolean) => {
  const h = String(href ?? '').trim();
  if (!h) return home ? '#contact' : '/#contact';
  return h.startsWith('#') && !home ? '/' + h : h;
};
