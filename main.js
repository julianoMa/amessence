{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* Menu mobile */
const top = $('.top'), burger = $('.burger');
if (burger) {
  const set = open => {
    top.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    burger.querySelector('span').className = 'ph-light ' + (open ? 'ph-x' : 'ph-list');
  };
  burger.addEventListener('click', () => set(!top.classList.contains('open')));
  $$('.nav a').forEach(a => a.addEventListener('click', () => set(false)));
}

/* Section active dans le menu */
const secs = $$('[data-sec]');
if (secs.length && 'IntersectionObserver' in window) {
  const links = new Map($$('.nav a').map(a => [a.getAttribute('href').replace(/^.*#/, ''), a]));
  const secObs = new IntersectionObserver(es => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.classList.remove('on'));
      const a = links.get(e.target.id);
      if (a && e.target.id !== 'contact') a.classList.add('on');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach(s => secObs.observe(s));
}

/* Témoignages : affichés seulement s'il y en a de vrais */
const list = Array.isArray(window.TEMOIGNAGES) ? window.TEMOIGNAGES : [];
const track = $('#track');
if (track && list.length) {
  track.innerHTML = list.map(t => `<blockquote class="quote"><p>« ${esc(t.texte)} »</p><footer><b>${esc(t.nom)}</b>${t.soin ? ', ' + esc(t.soin) : ''}</footer></blockquote>`).join('');
  track.hidden = false; $('#temCtrl').hidden = false; $('#temEmpty').hidden = true;
  const step = dir => { const c = track.querySelector('.quote'); track.scrollBy({ left: dir * (c.offsetWidth + 48), behavior: 'smooth' }); };
  $('#prev').addEventListener('click', () => step(-1));
  $('#next').addEventListener('click', () => step(1));
  track.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });
}

/* Photo indisponible : on la masque proprement, l'aplat rose reste */
$$('img').forEach(img => {
  const hide = () => img.classList.add('nf');
  if (img.complete && img.naturalWidth === 0) hide();
  img.addEventListener('error', hide);
});

const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();
}
