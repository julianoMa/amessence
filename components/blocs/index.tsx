'use client';
// Rendu de chaque bloc (section) ajouté dans TinaCMS. Le balisage reprend celui de la maquette d'origine ;
// les attributs data-tina-field permettent de cliquer sur un texte ou une photo dans l'aperçu pour le modifier.
import { useRef, type ReactNode } from 'react';
import { tinaField } from 'tinacms/dist/react';
import { img, lien, paras, telHref } from '../../lib/format';
import type { SoinResume } from '../../lib/contenu';

export type Ctx = { site: any; soins: SoinResume[]; home: boolean };
type B = Record<string, any>;
const f = (b: B, name?: string) => tinaField(b as any, name as any);
const fondCls = (b: B) => (b.fond === 'clair' ? ' fond-clair' : b.fond === 'soutenu' ? ' fond-soutenu' : '');
const secProps = (b: B) => ({ 'data-tina-field': f(b), ...(b.ancre ? { id: b.ancre, 'data-sec': '' } : {}) });

/** Liste de vignettes cliquables vers les pages de soin (accueil et « Les autres soins »). */
export const SoinRows = ({ list }: { list: SoinResume[] }) => (
  <ul className="rows">
    {list.map(s => (
      <li key={s.slug}>
        <a href={`/soins/${s.slug}`}>
          <span className="thumb">
            <span className={`ph-light ph-${s.icone}`} aria-hidden="true"></span>
            {s.photo ? <img src={img(s.photo, 480)} alt={s.photo_alt} width={480} height={360} loading="lazy" /> : null}
          </span>
          <h3>{s.titre}</h3>
          <p className="mute">{s.resume}</p>
          <span className="ph-light ph-arrow-right go" aria-hidden="true"></span>
        </a>
      </li>
    ))}
  </ul>
);

const TelLink = ({ cls, site }: { cls: string; site: any }) => (
  <a className={cls} href={`tel:${telHref(site.telephone)}`}>{site.telephone}</a>
);

/* ---------- Sections d'origine ---------- */

const Ginkgo = () => (
  <svg className="ginkgo" viewBox="0 0 200 240" aria-hidden="true" focusable="false"><defs><linearGradient id="gk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7fd6cf" /><stop offset="1" stopColor="#2f9e9a" /></linearGradient></defs><path d="M100 172 C84 150 36 112 12 74 C22 42 58 24 90 26 C95 27 98 30 100 52 C102 30 105 27 110 26 C142 24 178 42 188 74 C164 112 116 150 100 172 Z" fill="url(#gk)" opacity=".92" /><g stroke="#e9fbf9" strokeWidth=".9" opacity=".6" fill="none"><path d="M100 172 L20 74" /><path d="M100 172 L36 52" /><path d="M100 172 L58 36" /><path d="M100 172 L80 29" /><path d="M100 172 L96 50" /><path d="M100 172 L180 74" /><path d="M100 172 L164 52" /><path d="M100 172 L142 36" /><path d="M100 172 L120 29" /><path d="M100 172 L104 50" /></g><path d="M100 170 C101 195 98 215 90 236" stroke="#2f9e9a" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>
);

function Accueil({ b, ctx }: { b: B; ctx: Ctx }) {
  return (
    <section className="hero" {...secProps(b)}>
      {b.image ? <img src={img(b.image)} alt="" width={2000} height={1333} fetchPriority="high" data-tina-field={f(b, 'image')} /> : null}
      <Ginkgo />
      <div className="wrap">
        <div>
          <hr className="rule" />
          <h1 data-tina-field={f(b, 'titre')}>{b.titre}</h1>
          <p className="lead" data-tina-field={f(b, 'texte')}>{b.texte}</p>
          <div className="acts">
            <a className="btn primary" href={lien('#contact', ctx.home)} data-tina-field={f(b, 'bouton')}>{b.bouton} <span className="ph-light ph-arrow-right" aria-hidden="true"></span></a>
            <a className="link tel" href={`tel:${telHref(ctx.site.telephone)}`}><span className="ph-light ph-phone" aria-hidden="true"></span>{ctx.site.telephone}</a>
          </div>
        </div>
        <aside className="where" aria-labelledby={`${b.ancre || 'accueil'}-lieux`}>
          <h2 id={`${b.ancre || 'accueil'}-lieux`} data-tina-field={f(b, 'lieux_titre')}>{b.lieux_titre}</h2>
          <ul>
            {(b.lieux || []).map((l: B, i: number) => (
              <li key={i} data-tina-field={f(l)}><b>{l.nom}</b><span>{l.detail}</span></li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

/** Frise des formations : position de chaque année entre 7 % et 89 % (comme la maquette). */
const frise = (list: B[]) => {
  const years = [...new Set(list.map(x => String(x?.annee ?? '').trim()).filter(Boolean))];
  const nums = years.map(y => parseInt(y, 10)).filter(n => !isNaN(n));
  const min = Math.min(...nums), max = Math.max(...nums);
  return years.map((y, i) => {
    const n = parseInt(y, 10);
    const left = isNaN(n) || max === min ? 7 + (years.length > 1 ? i / (years.length - 1) : 0) * 82 : 7 + (n - min) / (max - min) * 82;
    return <span key={y} className={i === years.length - 1 ? 'now' : undefined} style={{ left: `${Math.round(left)}%` }}>{y}</span>;
  });
};

function Therapeute({ b }: { b: B }) {
  const forms: B[] = (b.formations || []).filter(Boolean);
  return (
    <section className="band about" {...secProps(b)}>
      <div className="wrap">
        <div className="grid">
          {b.photo
            ? <figure className="photo has-img" data-tina-field={f(b, 'photo')}><img src={img(b.photo)} alt={b.photo_alt || ''} loading="lazy" /></figure>
            : <figure className="photo" data-tina-field={f(b, 'photo')}>
              <span className="ph-light ph-image" aria-hidden="true"></span>
              <figcaption>{b.photo_attente}</figcaption>
            </figure>}
          <div>
            <h2 data-tina-field={f(b, 'titre')}>{b.titre}</h2>
            <p className="intro" data-tina-field={f(b, 'intro')}>{b.intro}</p>
            {paras(b.texte, f(b, 'texte'))}
          </div>
        </div>
        <div className="rail">
          <h3 data-tina-field={f(b, 'formations_titre')}>{b.formations_titre}</h3>
          <div className="line" aria-hidden="true">{frise(forms)}</div>
          <ol className="forms" style={forms.length && forms.length !== 5 ? ({ '--n': forms.length } as any) : undefined}>
            {forms.map((x, i) => <li key={i} data-tina-field={f(x)}><b>{x.annee}</b><span>{x.intitule}</span></li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Soins({ b, ctx }: { b: B; ctx: Ctx }) {
  return (
    <section className="band svc" {...secProps(b)}>
      <div className="wrap">
        <div className="head"><h2 data-tina-field={f(b, 'titre')}>{b.titre}</h2><p className="lead" data-tina-field={f(b, 'texte')}>{b.texte}</p></div>
        <SoinRows list={ctx.soins} />
      </div>
    </section>
  );
}

function Informations({ b, ctx }: { b: B; ctx: Ctx }) {
  const intro: ReactNode[] = String(b.faq_texte ?? '').split('{telephone}')
    .flatMap((part, i) => (i ? [<TelLink key={i} cls="tel" site={ctx.site} />, part] : [part]));
  return (
    <section className="band" {...secProps(b)}>
      <div className="wrap">
        <h2 data-tina-field={f(b, 'titre')}>{b.titre}</h2>
        <p className="lead" style={{ marginTop: 14 }} data-tina-field={f(b, 'texte')}>{b.texte}</p>
        <ol className="flow">
          {(b.etapes || []).map((e: B, i: number) => <li key={i} data-tina-field={f(e)}><h3>{e.titre}</h3><p>{e.texte}</p></li>)}
        </ol>
        <div className="two">
          <div>
            <h3 data-tina-field={f(b, 'faq_titre')}>{b.faq_titre}</h3>
            <p className="mute" style={{ marginTop: 14 }} data-tina-field={f(b, 'faq_texte')}>{intro}</p>
          </div>
          <div className="faq">
            {(b.faq || []).map((q: B, i: number) => (
              <details key={i} data-tina-field={f(q)}><summary>{q.question}<span className="ph-light ph-plus" aria-hidden="true"></span></summary><p>{q.reponse}</p></details>
            ))}
          </div>
        </div>
        {b.mention ? <p className="legal" data-tina-field={f(b, 'mention')}>{b.mention}</p> : null}
      </div>
    </section>
  );
}

function Temoignages({ b }: { b: B }) {
  const track = useRef<HTMLDivElement>(null);
  const avis: B[] = (b.avis || []).filter((a: B) => a && a.texte);
  const step = (dir: number) => {
    const c = track.current?.querySelector<HTMLElement>('.quote');
    if (c) track.current!.scrollBy({ left: dir * (c.offsetWidth + 48), behavior: 'smooth' });
  };
  return (
    <section className="band tem" {...secProps(b)}>
      <div className="wrap">
        <div className="head">
          <h2 data-tina-field={f(b, 'titre')}>{b.titre}</h2>
          <div className="ctrl" hidden={!avis.length}>
            <button aria-label="Témoignage précédent" onClick={() => step(-1)}><span className="ph-light ph-arrow-left" aria-hidden="true"></span></button>
            <button aria-label="Témoignage suivant" onClick={() => step(1)}><span className="ph-light ph-arrow-right" aria-hidden="true"></span></button>
          </div>
        </div>
        <div className="track" ref={track} tabIndex={0} aria-label="Témoignages" hidden={!avis.length}
          onKeyDown={e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); }}>
          {avis.map((t, i) => (
            <blockquote className="quote" key={i} data-tina-field={f(t)}><p>« {t.texte} »</p><footer><b>{t.nom}</b>{t.soin ? `, ${t.soin}` : ''}</footer></blockquote>
          ))}
        </div>
        <div className="empty" hidden={!!avis.length}>
          <h3 data-tina-field={f(b, 'accroche')}>{b.accroche}</h3>
          <p className="mute" data-tina-field={f(b, 'texte')}>{b.texte}</p>
          {b.lien ? <p><a className="btn primary" href={b.lien} target="_blank" rel="noopener" data-tina-field={f(b, 'bouton')}>{b.bouton} <span className="ph-light ph-arrow-up-right" aria-hidden="true"></span></a></p> : null}
        </div>
      </div>
    </section>
  );
}

function Contact({ b, ctx }: { b: B; ctx: Ctx }) {
  const tel = telHref(ctx.site.telephone);
  return (
    <section className="band contact" {...secProps(b)}>
      <div className="wrap">
        <h2 data-tina-field={f(b, 'titre')}>{b.titre}</h2>
        <p className="lead" data-tina-field={f(b, 'texte')}>{b.texte}</p>
        <div className="ways">
          <div>
            <h3 data-tina-field={f(b, 'telephone_titre')}>{b.telephone_titre}</h3>
            <TelLink cls="bigtel tel" site={ctx.site} />
            <div className="acts">
              <a className="btn primary" href={`tel:${tel}`}><span className="ph-light ph-phone" aria-hidden="true"></span>Appeler</a>
              <a className="btn" href={`sms:${tel}`}><span className="ph-light ph-chat-text" aria-hidden="true"></span>Envoyer un SMS</a>
            </div>
          </div>
          <div>
            <h3 data-tina-field={f(b, 'lieux_titre')}>{b.lieux_titre}</h3>
            {(b.lieux || []).map((l: B, i: number) => (
              <p key={i} data-tina-field={f(l)}><b style={{ fontWeight: 500 }}>{l.nom}</b>{l.adresse ? <><br />{l.adresse}</> : null}{l.precision ? <><br /><span className="mute">{l.precision}</span></> : null}</p>
            ))}
          </div>
          <div>
            <h3 data-tina-field={f(b, 'domicile_titre')}>{b.domicile_titre}</h3>
            <p data-tina-field={f(b, 'domicile_texte')}>{b.domicile_texte}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Nouveaux blocs ---------- */

function TextePhoto({ b, ctx }: { b: B; ctx: Ctx }) {
  return (
    <section className={`band bloc-tp${b.position === 'gauche' ? ' photo-gauche' : ''}${fondCls(b)}`} {...secProps(b)}>
      <div className="wrap">
        <div>
          {b.titre ? <h2 data-tina-field={f(b, 'titre')}>{b.titre}</h2> : null}
          <div className="bloc-texte">{paras(b.texte, f(b, 'texte'))}</div>
          {b.bouton ? <a className="btn primary" href={lien(b.lien, ctx.home)} data-tina-field={f(b, 'bouton')}>{b.bouton} <span className="ph-light ph-arrow-right" aria-hidden="true"></span></a> : null}
        </div>
        <figure className={b.image ? 'bloc-photo' : 'bloc-photo vide'} data-tina-field={f(b, 'image')}>
          {b.image ? <img src={img(b.image, 1200)} alt={b.image_alt || ''} loading="lazy" /> : <span className="ph-light ph-image" aria-hidden="true"></span>}
        </figure>
      </div>
    </section>
  );
}

function Galerie({ b }: { b: B }) {
  const images: B[] = (b.images || []).filter(Boolean);
  return (
    <section className={`band bloc-galerie${fondCls(b)}`} {...secProps(b)}>
      <div className="wrap">
        {b.titre ? <h2 data-tina-field={f(b, 'titre')}>{b.titre}</h2> : null}
        {b.texte ? <p className="lead" data-tina-field={f(b, 'texte')}>{b.texte}</p> : null}
        <ul className="galerie" data-tina-field={f(b, 'images')}>
          {images.map((x, i) => (
            <li key={i} data-tina-field={f(x)}>
              <figure>
                {x.image ? <img src={img(x.image, 900)} alt={x.alt || ''} loading="lazy" /> : <span className="ph-light ph-image" aria-hidden="true"></span>}
                {x.legende ? <figcaption>{x.legende}</figcaption> : null}
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Texte({ b }: { b: B }) {
  return (
    <section className={`band bloc-seul${fondCls(b)}`} {...secProps(b)}>
      <div className="wrap">
        {b.titre ? <h2 data-tina-field={f(b, 'titre')}>{b.titre}</h2> : null}
        <div className="bloc-texte">
          {b.intro ? <p className="lead" data-tina-field={f(b, 'intro')}>{b.intro}</p> : null}
          {paras(b.texte, f(b, 'texte'))}
        </div>
      </div>
    </section>
  );
}

function Appel({ b, ctx }: { b: B; ctx: Ctx }) {
  return (
    <section className={`bloc-appel${fondCls(b)}`} {...secProps(b)}>
      <div className="wrap">
        <div className="cta-end">
          <p data-tina-field={f(b, 'texte')}>{b.texte}</p>
          {b.bouton ? <a className="btn primary" href={lien(b.lien, ctx.home)} data-tina-field={f(b, 'bouton')}>{b.bouton} <span className="ph-light ph-arrow-right" aria-hidden="true"></span></a> : null}
        </div>
      </div>
    </section>
  );
}

const RENDUS: Record<string, (p: { b: B; ctx: Ctx }) => ReactNode> = {
  Accueil, Therapeute, Soins, Informations, Temoignages, Contact, TextePhoto, Galerie, Texte, Appel,
};

/** Affiche une liste de blocs, quel que soit le type de page (accueil ou soin). */
export default function Blocs({ blocs, ctx }: { blocs: B[] | null | undefined; ctx: Ctx }) {
  return (
    <>
      {(blocs || []).map((b, i) => {
        if (!b) return null;
        const type = String(b.__typename || '').replace(/^(Page|Soin)Blocs/, '');
        const Rendu = RENDUS[type.charAt(0).toUpperCase() + type.slice(1)];
        return Rendu ? <Rendu key={i} b={b} ctx={ctx} /> : null;
      })}
    </>
  );
}
