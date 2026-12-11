'use client';
// Squelette commun : menu, pied de page et petits comportements (menu mobile, section active, photos manquantes).
import { useEffect, useState, type ReactNode } from 'react';
import { tinaField } from 'tinacms/dist/react';
import { telHref } from '../lib/format';
import type { SoinResume } from '../lib/contenu';

export type Lien = { id: string; label: string; cta?: boolean };

/** Entrées du menu : les sections qui ont un nom dans le menu et une ancre. */
export const menuDepuis = (blocs: any[] | null | undefined): Lien[] =>
  (blocs || []).filter(b => b?.menu && b?.ancre).map(b => ({
    id: b.ancre, label: b.menu, cta: String(b.__typename || '').endsWith('Contact'),
  }));

type Props = { site: any; soins: SoinResume[]; menu: Lien[]; home: boolean; children: ReactNode };

export default function Site({ site, soins, menu, home, children }: Props) {
  const [open, setOpen] = useState(false);
  const [actif, setActif] = useState('');
  const [annee, setAnnee] = useState(() => new Date().getFullYear());
  const page = home ? '' : '/';
  const tel = telHref(site.telephone);
  const premier = menu[0]?.id;

  // Section active dans le menu (accueil).
  useEffect(() => {
    const secs = [...document.querySelectorAll<HTMLElement>('[data-sec]')];
    if (!home || !secs.length || !('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) setActif(e.target.id);
    }), { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, [home, menu.length]);

  // Photo indisponible : on la masque proprement, l'aplat rose reste.
  useEffect(() => {
    setAnnee(new Date().getFullYear());
    document.querySelectorAll('img').forEach(img => {
      const hide = () => img.classList.add('nf');
      if (img.complete && img.naturalWidth === 0) hide();
      img.addEventListener('error', hide);
    });
  }, []);

  const liens = menu.filter(l => !l.cta);
  const ctas = menu.filter(l => l.cta);

  return (
    <>
      <header className={open ? 'top open' : 'top'}>
        <div className="wrap">
          <a className="brand" href={home ? (premier ? `#${premier}` : '#') : '/'} data-tina-field={tinaField(site, 'nom')}>{site.nom}</a>
          <button className="burger" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            <span className={open ? 'ph-light ph-x' : 'ph-light ph-list'} aria-hidden="true"></span>
          </button>
          <ul className="nav" id="menu">
            {liens.map(l => (
              <li key={l.id}><a href={`${page}#${l.id}`} className={home && actif === l.id ? 'on' : undefined} onClick={() => setOpen(false)}>{l.label}</a></li>
            ))}
            {ctas.map(l => (
              <li key={l.id} className="cta"><a href={`${page}#${l.id}`} onClick={() => setOpen(false)}>{l.label}</a></li>
            ))}
          </ul>
        </div>
      </header>

      <main>{children}</main>

      <footer className="foot">
        <div className="wrap">
          <div><h3>{site.nom}</h3><p data-tina-field={tinaField(site, 'pied_description')}>{site.pied_description}</p></div>
          <div><h3>Soins</h3><ul>{soins.map(s => <li key={s.slug}><a href={`/soins/${s.slug}`}>{s.titre}</a></li>)}</ul></div>
          <div>
            <h3>Contact</h3>
            <ul data-tina-field={tinaField(site, 'pied_contact')}>
              <li><a className="tel" href={`tel:${tel}`} data-tina-field={tinaField(site, 'telephone')}>{site.telephone}</a></li>
              {(site.pied_contact || []).map((l: string, i: number) => <li key={i}>{l}</li>)}
            </ul>
          </div>
          <p className="fine">
            © <span id="yr">{annee}</span> {site.nom}. <span data-tina-field={tinaField(site, 'pied_mention')}>{site.pied_mention}</span>
            {home && site.credits_photos ? <><br /><span data-tina-field={tinaField(site, 'credits_photos')}>{site.credits_photos}</span></> : null}
          </p>
        </div>
      </footer>
    </>
  );
}
