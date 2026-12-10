import { esc, attr, img, paras, telHref } from './helpers.mjs';
import { layout, soinRows } from './layout.mjs';

/** Page de détail d'un soin (soins/<slug>.html). */
export default ({ site, soin: s, soins }) => {
  const tel = telHref(site.telephone);
  const autres = soins.filter(o => o.slug !== s.slug);

  const main = `<section class="s-hero">
 <div class="wrap">
  <div>
   <a class="crumb" href="../index.html#services"><span class="ph-light ph-arrow-left" aria-hidden="true"></span>Tous les soins</a>
   <h1><span class="ph-light ph-${attr(s.icone)}" aria-hidden="true"></span>${esc(s.titre)}</h1>
   <p class="lead">${esc(s.texte)}</p>
   <div class="acts">
    <a class="btn primary" href="../index.html#contact">Prendre rendez-vous <span class="ph-light ph-arrow-right" aria-hidden="true"></span></a>
    <a class="link tel" href="tel:${tel}"><span class="ph-light ph-phone" aria-hidden="true"></span>${esc(site.telephone)}</a>
   </div>
  </div>
  <dl class="facts">${(s.fiche || []).map(f => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.valeur)}</dd></div>`).join('')}</dl>
 </div>
</section>
${s.photo ? `<figure class="s-photo"><img src="${attr(img(s.photo, '../', 2000))}" alt="${attr(s.photo_alt)}" width="2000" height="1000">${s.photo_legende ? `<figcaption>${esc(s.photo_legende)}</figcaption>` : ''}</figure>` : ''}
<div class="band body">
 <div class="wrap">
  <nav class="toc" aria-label="Sur cette page"><a href="#quoi">Ce que c'est</a><a href="#seance">La séance</a><a href="#bienfaits">Ce que l'on peut en attendre</a><a href="#precautions">Précautions</a></nav>
  <article>
   <section id="quoi"><h2>Ce que c'est</h2>${paras(s.presentation)}</section>
   <section id="seance"><h2>La séance</h2><ol class="seq">${(s.seance || []).map(e => `<li><b>${esc(e.titre)}</b><span>${esc(e.texte)}</span></li>`).join('')}</ol></section>
   <section id="bienfaits"><h2>Ce que l'on peut en attendre</h2><ul class="gains">${(s.bienfaits || []).map(b => `<li><span class="ph-light ph-check" aria-hidden="true"></span><span>${esc(b)}</span></li>`).join('')}</ul></section>
   <section id="precautions"><h2>Précautions</h2><div class="care">${paras(s.precautions)}<p>${esc(site.soins_mention)}</p></div></section>
  </article>
 </div>
</div>
<section class="band more">
 <div class="wrap">
  <h2>${esc(site.soins_autres_titre)}</h2>
  ${soinRows(autres, { root: '../', prefix: '' })}
  <div class="cta-end"><p>${esc(site.soins_question)}</p><a class="btn primary" href="../index.html#contact">Prendre rendez-vous <span class="ph-light ph-arrow-right" aria-hidden="true"></span></a></div>
 </div>
</section>`;

  return layout({
    site, soins, home: false,
    title: `${s.titre}, ${site.nom}`, description: s.meta_description || s.texte, search: s.meta_search,
    css: ['soin.css'], main,
  });
};
