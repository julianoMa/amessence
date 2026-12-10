import { esc, attr, img, telHref } from './helpers.mjs';

const NAV = [
  ['accueil', 'Accueil'], ['therapeute', 'Votre thérapeute'], ['services', 'Mes services'],
  ['informations', 'Informations'], ['temoignages', 'Témoignages'],
];

/**
 * Squelette commun : <head>, menu, pied de page.
 * home = true pour la page d'accueil (liens d'ancre directs), false pour les pages de soin.
 */
export const layout = ({ site, soins, home, title, description, search, css = [], main, scripts = '' }) => {
  const root = home ? '' : '../';
  const page = home ? '' : '../index.html';
  const soinHref = s => (home ? 'soins/' : '') + `${s.slug}.html`;
  const tel = telHref(site.telephone);
  const nav = home
    ? `
  <ul class="nav" id="menu">
${NAV.map(([id, label]) => `   <li><a href="#${id}">${esc(label)}</a></li>`).join('\n')}
   <li class="cta"><a href="#contact">Contact</a></li>
  </ul>`
    : `
  <ul class="nav" id="menu">${NAV.map(([id, label]) => `<li><a href="${page}#${id}">${esc(label)}</a></li>`).join('')}<li class="cta"><a href="${page}#contact">Contact</a></li></ul>`;

  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>${search ? `
<meta name="claude:search" content="${attr(search)}">` : ''}
<meta name="description" content="${attr(description)}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@300;400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/light/style.css">
<link rel="stylesheet" href="${root}style.css">
${css.map(c => `<link rel="stylesheet" href="${c}">\n`).join('')}</head>
<body>

<header class="top">
 <div class="wrap">
  <a class="brand" href="${page}#accueil">${esc(site.nom)}</a>
  <button class="burger" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="menu"><span class="ph-light ph-list" aria-hidden="true"></span></button>${nav}
 </div>
</header>

<main>
${main}
</main>

<footer class="foot">
 <div class="wrap">
  <div><h3>${esc(site.nom)}</h3><p>${esc(site.pied_description)}</p></div>
  <div><h3>Soins</h3><ul>${soins.map(s => `<li><a href="${soinHref(s)}">${esc(s.titre)}</a></li>`).join('')}</ul></div>
  <div><h3>Contact</h3><ul><li><a class="tel" href="tel:${tel}">${esc(site.telephone)}</a></li>${(site.pied_contact || []).map(l => `<li>${esc(l)}</li>`).join('')}</ul></div>
  <p class="fine">© <span id="yr">${new Date().getFullYear()}</span> ${esc(site.nom)}. ${esc(site.pied_mention)}${home && site.credits_photos ? `<br>${esc(site.credits_photos)}` : ''}</p>
 </div>
</footer>
${scripts}<script src="${root}main.js"></script>
</body>
</html>
`;
};

/** Liste de vignettes cliquables vers les pages de soin (accueil et "Les autres soins"). */
export const soinRows = (list, { root, prefix }) => `<ul class="rows">${list.map(s => `<li><a href="${prefix}${s.slug}.html"><span class="thumb"><span class="ph-light ph-${attr(s.icone)}" aria-hidden="true"></span>${s.photo ? `<img src="${attr(img(s.photo, root, 480))}" alt="${attr(s.photo_alt)}" width="480" height="360" loading="lazy">` : ''}</span><h3>${esc(s.titre)}</h3><p class="mute">${esc(s.resume)}</p><span class="ph-light ph-arrow-right go" aria-hidden="true"></span></a></li>`).join('')}</ul>`;
