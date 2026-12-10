// Petites fonctions partagées par les gabarits (aucune dépendance).

/** Échappe un texte saisi dans le CMS avant de l'insérer dans le HTML. */
export const esc = (s = '') => String(s ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** "07 69 03 66 88" -> "+33769036688" (lien tel: / sms:). */
export const telHref = (tel = '') => {
  const d = String(tel).replace(/[^\d+]/g, '');
  return d.startsWith('0') ? '+33' + d.slice(1) : d;
};

/**
 * Texte multi-lignes -> paragraphes.
 * Une ligne vide sépare deux paragraphes ; une ligne qui commence par "### " devient un intertitre.
 */
export const paras = (text = '') => String(text ?? '').split(/\n\s*\n/).map(b => b.trim()).filter(Boolean)
  .map(b => b.startsWith('### ') ? `<h3>${esc(b.slice(4).trim())}</h3>` : `<p>${esc(b).replace(/\n/g, '<br>')}</p>`)
  .join('');

/**
 * Chemin d'image saisi dans le CMS -> URL utilisable depuis la page.
 * - URL complète (https://…) : gardée telle quelle ; pour Unsplash, la largeur demandée est ajustée.
 * - Fichier de la médiathèque ("/media/photo.jpg") : rendu relatif à la page (root = "" ou "../").
 */
export const img = (src = '', root = '', width) => {
  if (!src) return '';
  if (/^https?:\/\//.test(src)) {
    if (width && /images\.unsplash\.com/.test(src)) return src.replace(/([?&]w=)\d+/, `$1${width}`);
    return src;
  }
  return root + String(src).replace(/^\/+/, '');
};

/** Attribut HTML : échappe aussi les &, pour les URL. */
export const attr = esc;
