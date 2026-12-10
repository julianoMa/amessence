import { esc, attr, img, paras, telHref } from './helpers.mjs';
import { layout, soinRows } from './layout.mjs';

/* Les blocs <style> ci-dessous sont repris tels quels de la maquette d'origine : seul le contenu vient de content/. */

/** Frise des formations : position de chaque année entre 7 % et 89 % (comme la maquette). */
const frise = list => {
  const years = [...new Set(list.map(f => String(f.annee).trim()).filter(Boolean))];
  const nums = years.map(y => parseInt(y, 10)).filter(n => !isNaN(n));
  const min = Math.min(...nums), max = Math.max(...nums);
  return years.map((y, i) => {
    const n = parseInt(y, 10);
    const left = isNaN(n) || max === min ? 7 + (years.length > 1 ? i / (years.length - 1) : 0) * 82 : 7 + (n - min) / (max - min) * 82;
    return `<span${i === years.length - 1 ? ' class="now"' : ''} style="left:${Math.round(left)}%">${esc(y)}</span>`;
  }).join('');
};

export default ({ site, accueil, therapeute, services, informations, temoignages, contact, soins }) => {
  const tel = telHref(site.telephone);
  const telLink = cls => `<a class="${cls}" href="tel:${tel}">${esc(site.telephone)}</a>`;
  const forms = therapeute.formations || [];
  const avis = (temoignages.avis || []).filter(a => a && a.texte);
  const faqIntro = esc(informations.faq_texte).split('{telephone}').join(telLink('tel'));

  const main = `<!-- ACCUEIL : beaucoup de vide, texte à gauche, lieux en liste fine à droite -->
<style>
.hero{position:relative;isolation:isolate;padding-block:clamp(72px,9vw,136px) clamp(80px,10vw,144px);background:var(--surface)}
.hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}
.hero::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(245,226,227,.95) 0,rgba(245,226,227,.9) 42%,rgba(245,226,227,.45) 100%)}
.where{background:rgba(250,239,239,.92);padding:22px 24px 6px}
.hero .ginkgo{position:absolute;z-index:-1;right:clamp(12px,3vw,48px);top:clamp(4px,1.5vw,20px);width:clamp(90px,9vw,130px);height:auto;transform:rotate(-18deg);pointer-events:none;filter:drop-shadow(0 6px 14px rgba(47,158,154,.25))}
@media(max-width:820px){.hero::before{background:rgba(245,226,227,.88)}.hero .ginkgo{width:72px;opacity:.85}}
.hero .wrap{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(280px,1fr);gap:clamp(40px,8vw,128px);align-items:end}
.hero .lead{margin:28px 0 40px;max-width:44ch}
.hero .acts{display:flex;flex-wrap:wrap;align-items:center;gap:16px 32px}
.where h2{font-size:14px;letter-spacing:.08em;color:var(--mute);font-weight:400;margin-bottom:10px}
.where ul{list-style:none;margin:0;padding:0;border-top:1px solid var(--ink)}
.where li{padding:16px 0;border-bottom:1px solid var(--line)}
.where b{display:block;font-weight:500}
.where span{font-size:14.5px;color:var(--mute);line-height:1.6;display:block}
@media(max-width:820px){.hero .wrap{grid-template-columns:minmax(0,1fr)}}
</style>
<section class="hero" id="accueil" data-sec>
 ${accueil.image ? `<img src="${attr(img(accueil.image, ''))}" alt="" width="2000" height="1333" fetchpriority="high">` : ''}
 <svg class="ginkgo" viewBox="0 0 200 240" aria-hidden="true" focusable="false"><defs><linearGradient id="gk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fd6cf"/><stop offset="1" stop-color="#2f9e9a"/></linearGradient></defs><path d="M100 172 C84 150 36 112 12 74 C22 42 58 24 90 26 C95 27 98 30 100 52 C102 30 105 27 110 26 C142 24 178 42 188 74 C164 112 116 150 100 172 Z" fill="url(#gk)" opacity=".92"/><g stroke="#e9fbf9" stroke-width=".9" opacity=".6" fill="none"><path d="M100 172 L20 74"/><path d="M100 172 L36 52"/><path d="M100 172 L58 36"/><path d="M100 172 L80 29"/><path d="M100 172 L96 50"/><path d="M100 172 L180 74"/><path d="M100 172 L164 52"/><path d="M100 172 L142 36"/><path d="M100 172 L120 29"/><path d="M100 172 L104 50"/></g><path d="M100 170 C101 195 98 215 90 236" stroke="#2f9e9a" stroke-width="3" fill="none" stroke-linecap="round"/></svg>
 <div class="wrap">
  <div>
   <hr class="rule">
   <h1>${esc(accueil.titre)}</h1>
   <p class="lead">${esc(accueil.texte)}</p>
   <div class="acts">
    <a class="btn primary" href="#contact">${esc(accueil.bouton)} <span class="ph-light ph-arrow-right" aria-hidden="true"></span></a>
    <a class="link tel" href="tel:${tel}"><span class="ph-light ph-phone" aria-hidden="true"></span>${esc(site.telephone)}</a>
   </div>
  </div>
  <aside class="where" aria-labelledby="whereT">
   <h2 id="whereT">${esc(accueil.lieux_titre)}</h2>
   <ul>
${(accueil.lieux || []).map(l => `    <li><b>${esc(l.nom)}</b><span>${esc(l.detail)}</span></li>`).join('\n')}
   </ul>
  </aside>
 </div>
</section>

<!-- VOTRE THÉRAPEUTE : portrait, texte à la première personne, frise des formations -->
<style>
.about{border-top:1px solid var(--line)}
.about .grid{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(40px,8vw,128px);align-items:start}
.photo{margin:0;aspect-ratio:4/5;background:var(--surface);display:grid;place-items:center;align-content:center;gap:10px;color:var(--mute);text-align:center;padding:24px}
.photo .ph-light{font-size:32px}
.photo figcaption{font-size:14px}
.photo.has-img{padding:0;display:block;overflow:hidden}
.photo.has-img img{width:100%;height:100%;object-fit:cover;display:block}
.about .intro{font-size:clamp(20px,1.9vw,24px);line-height:1.6;font-weight:400;margin:28px 0;max-width:32ch}
.rail{margin-top:clamp(72px,9vw,112px)}
.rail h3{margin-bottom:32px}
.line{position:relative;height:40px;margin:0 0 22px}
.line::before{content:"";position:absolute;left:0;right:0;top:30px;height:1px;background:var(--ink)}
.line span{position:absolute;top:0;transform:translateX(-50%);font-size:13px;font-variant-numeric:tabular-nums;color:var(--mute)}
.line span::after{content:"";position:absolute;left:50%;top:26px;width:9px;height:9px;margin-left:-4.5px;border-radius:50%;background:var(--bg);border:1px solid var(--ink)}
.line span.now::after{background:var(--accent);border-color:var(--accent)}
.forms{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(var(--n,5),minmax(0,1fr));gap:24px}
.forms b{display:block;font-weight:500;font-variant-numeric:tabular-nums;font-size:14px;color:var(--mute);margin-bottom:4px}
.forms span{font-size:15px;line-height:1.6;display:block}
@media(max-width:860px){.about .grid{grid-template-columns:minmax(0,1fr)}.photo{aspect-ratio:3/2;max-width:520px}.line{display:none}.forms{grid-template-columns:minmax(0,1fr);gap:0;border-left:1px solid var(--ink)}.forms li{padding:10px 0 16px 22px;position:relative}.forms li::before{content:"";position:absolute;left:-5px;top:17px;width:9px;height:9px;border-radius:50%;background:var(--bg);border:1px solid var(--ink)}.forms li:last-child::before{background:var(--accent);border-color:var(--accent)}}
</style>
<section class="band about" id="therapeute" data-sec>
 <div class="wrap">
  <div class="grid">
   ${therapeute.photo
    ? `<figure class="photo has-img"><img src="${attr(img(therapeute.photo, ''))}" alt="${attr(therapeute.photo_alt)}" loading="lazy"></figure>`
    : `<figure class="photo">
    <span class="ph-light ph-image" aria-hidden="true"></span>
    <figcaption>${esc(therapeute.photo_attente)}</figcaption>
   </figure>`}
   <div>
    <h2>${esc(therapeute.titre)}</h2>
    <p class="intro">${esc(therapeute.intro)}</p>
    ${paras(therapeute.texte)}
   </div>
  </div>
  <div class="rail">
   <h3>${esc(therapeute.formations_titre)}</h3>
   <div class="line" aria-hidden="true">
    ${frise(forms)}
   </div>
   <ol class="forms"${forms.length && forms.length !== 5 ? ` style="--n:${forms.length}"` : ''}>
${forms.map(f => `    <li><b>${esc(f.annee)}</b><span>${esc(f.intitule)}</span></li>`).join('\n')}
   </ol>
  </div>
 </div>
</section>

<!-- MES SERVICES : index typographique cliquable -->
<style>
.svc{background:var(--paper)}
.svc .head{margin-bottom:48px}
.svc .head p{margin:14px 0 0}
.svc .rows a::before{background:var(--bg)}
</style>
<section class="band svc" id="services" data-sec>
 <div class="wrap">
  <div class="head"><h2>${esc(services.titre)}</h2><p class="lead">${esc(services.texte)}</p></div>
  ${soinRows(soins, { root: '', prefix: 'soins/' })}
 </div>
</section>

<!-- INFORMATIONS : déroulé en verbes, questions -->
<style>
.flow{list-style:none;margin:48px 0 clamp(72px,9vw,120px);padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(20px,3vw,40px)}
.flow li{border-top:1px solid var(--ink);padding-top:22px}
.flow li:last-child{border-top-color:var(--accent)}
.flow h3{margin-bottom:10px}
.flow p{font-size:15px;color:var(--mute);margin:0;line-height:1.75}
.two{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(40px,8vw,128px)}
.faq{border-top:1px solid var(--line)}
.faq details{border-bottom:1px solid var(--line)}
.faq summary{list-style:none;cursor:pointer;padding:20px 40px 20px 0;font-weight:500;position:relative}
.faq summary::-webkit-details-marker{display:none}
.faq summary .ph-light{position:absolute;right:2px;top:25px;font-size:18px;color:var(--mute);transition:transform .25s var(--ease)}
.faq details[open] summary .ph-light{transform:rotate(45deg)}
.faq details p{color:var(--mute);font-size:16px;padding-bottom:8px}
.legal{margin:clamp(56px,7vw,88px) 0 0;font-size:14px;color:var(--mute);max-width:78ch}
@media(max-width:860px){.flow{grid-template-columns:minmax(0,1fr) minmax(0,1fr);row-gap:32px}.two{grid-template-columns:minmax(0,1fr)}}
@media(max-width:480px){.flow{grid-template-columns:minmax(0,1fr)}}
</style>
<section class="band" id="informations" data-sec>
 <div class="wrap">
  <h2>${esc(informations.titre)}</h2>
  <p class="lead" style="margin-top:14px">${esc(informations.texte)}</p>
  <ol class="flow">
${(informations.etapes || []).map(e => `   <li><h3>${esc(e.titre)}</h3><p>${esc(e.texte)}</p></li>`).join('\n')}
  </ol>
  <div class="two">
   <div>
    <h3>${esc(informations.faq_titre)}</h3>
    <p class="mute" style="margin-top:14px">${faqIntro}</p>
   </div>
   <div class="faq">
${(informations.faq || []).map(q => `    <details><summary>${esc(q.question)}<span class="ph-light ph-plus" aria-hidden="true"></span></summary><p>${esc(q.reponse)}</p></details>`).join('\n')}
   </div>
  </div>
  <p class="legal">${esc(informations.mention)}</p>
 </div>
</section>

<!-- TÉMOIGNAGES : lien vers la fiche Google ; carrousel si des avis sont ajoutés dans le CMS -->
<style>
.tem{background:var(--paper)}
.tem .head{display:flex;justify-content:space-between;align-items:end;gap:20px;flex-wrap:wrap;margin-bottom:40px}
.ctrl{display:flex;gap:10px}
.ctrl button{width:48px;height:48px;border-radius:2px;border:1px solid var(--ink);background:transparent;color:var(--ink);font-size:20px;cursor:pointer;display:grid;place-items:center}
.ctrl button:hover{background:var(--ink);color:var(--paper)}
.track{display:flex;gap:clamp(32px,5vw,72px);overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:12px;scrollbar-width:thin}
.quote{flex:0 0 min(440px,86%);scroll-snap-align:start;margin:0;border-top:1px solid var(--ink);padding-top:24px}
.quote p{font-size:19px;line-height:1.7}
.quote footer{font-size:14px;color:var(--mute)}
.quote footer b{color:var(--ink);font-weight:500}
.empty{max-width:60ch}
.empty h3{margin-bottom:14px}
</style>
<section class="band tem" id="temoignages" data-sec>
 <div class="wrap">
  <div class="head">
   <h2>${esc(temoignages.titre)}</h2>
   <div class="ctrl" id="temCtrl" hidden><button id="prev" aria-label="Témoignage précédent"><span class="ph-light ph-arrow-left" aria-hidden="true"></span></button><button id="next" aria-label="Témoignage suivant"><span class="ph-light ph-arrow-right" aria-hidden="true"></span></button></div>
  </div>
  <div class="track" id="track" tabindex="0" aria-label="Témoignages" hidden></div>
  <div class="empty" id="temEmpty">
   <h3>${esc(temoignages.accroche)}</h3>
   <p class="mute">${esc(temoignages.texte)}</p>
   ${temoignages.lien ? `<p><a class="btn primary" href="${attr(temoignages.lien)}" target="_blank" rel="noopener">${esc(temoignages.bouton)} <span class="ph-light ph-arrow-up-right" aria-hidden="true"></span></a></p>` : ''}
  </div>
 </div>
</section>

<!-- CONTACT : uniquement les moyens de me joindre -->
<style>
.contact{border-top:1px solid var(--line)}
.contact .lead{margin:14px 0 0}
.ways{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr);gap:clamp(32px,5vw,72px);margin-top:clamp(48px,6vw,72px);border-top:1px solid var(--ink);padding-top:32px}
.ways h3{font-size:14px;letter-spacing:.08em;color:var(--mute);font-weight:400;margin-bottom:14px}
.bigtel{display:block;font-size:clamp(28px,3vw,40px);font-weight:400;letter-spacing:.02em;text-decoration:none;margin-bottom:22px}
.ways .acts{display:flex;flex-wrap:wrap;gap:12px}
.ways p{font-size:16px;line-height:1.75;margin:0 0 14px}
@media(max-width:860px){.ways{grid-template-columns:minmax(0,1fr)}}
</style>
<section class="band contact" id="contact" data-sec>
 <div class="wrap">
  <h2>${esc(contact.titre)}</h2>
  <p class="lead">${esc(contact.texte)}</p>
  <div class="ways">
   <div>
    <h3>${esc(contact.telephone_titre)}</h3>
    ${telLink('bigtel tel')}
    <div class="acts">
     <a class="btn primary" href="tel:${tel}"><span class="ph-light ph-phone" aria-hidden="true"></span>Appeler</a>
     <a class="btn" href="sms:${tel}"><span class="ph-light ph-chat-text" aria-hidden="true"></span>Envoyer un SMS</a>
    </div>
   </div>
   <div>
    <h3>${esc(contact.lieux_titre)}</h3>
${(contact.lieux || []).map(l => `    <p><b style="font-weight:500">${esc(l.nom)}</b>${l.adresse ? `<br>${esc(l.adresse)}` : ''}${l.precision ? `<br><span class="mute">${esc(l.precision)}</span>` : ''}</p>`).join('\n')}
   </div>
   <div>
    <h3>${esc(contact.domicile_titre)}</h3>
    <p>${esc(contact.domicile_texte)}</p>
   </div>
  </div>
 </div>
</section>`;

  // Les avis saisis dans le CMS sont lus par main.js (carrousel affiché seulement s'il y en a).
  const json = JSON.stringify(avis.map(a => ({ texte: a.texte, nom: a.nom || '', soin: a.soin || '' }))).replace(/</g, '\\u003c');
  const scripts = `
<script>
window.TEMOIGNAGES = ${json};
</script>
`;

  return layout({
    site, soins, home: true,
    title: accueil.meta_titre, description: accueil.meta_description, search: accueil.meta_search,
    main, scripts,
  });
};
