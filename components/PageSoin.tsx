'use client';
// Page de détail d'un soin (/soins/<slug>).
import { tinaField, useTina } from 'tinacms/dist/react';
import Site, { menuDepuis } from './Site';
import Blocs, { SoinRows } from './blocs';
import { img, paras, telHref } from '../lib/format';
import type { SoinResume } from '../lib/contenu';

type Q = { query: string; variables: any; data: any };

export default function PageSoin(props: { doc: Q; site: Q; soins: SoinResume[]; slug: string; menu: any[] }) {
  const { data } = useTina(props.doc);
  const { data: reglages } = useTina(props.site);
  const site = reglages.reglages;
  const s = data.soin;
  const tel = telHref(site.telephone);
  const autres = props.soins.filter(o => o.slug !== props.slug);
  const f = (name?: string, obj: any = s) => tinaField(obj, name as any);

  return (
    <Site site={site} soins={props.soins} menu={menuDepuis(props.menu)} home={false}>
      <section className="s-hero">
        <div className="wrap">
          <div>
            <a className="crumb" href="/#services"><span className="ph-light ph-arrow-left" aria-hidden="true"></span>Tous les soins</a>
            <h1 data-tina-field={f('titre')}><span className={`ph-light ph-${s.icone || ''}`} aria-hidden="true"></span>{s.titre}</h1>
            <p className="lead" data-tina-field={f('texte')}>{s.texte}</p>
            <div className="acts">
              <a className="btn primary" href="/#contact">Prendre rendez-vous <span className="ph-light ph-arrow-right" aria-hidden="true"></span></a>
              <a className="link tel" href={`tel:${tel}`}><span className="ph-light ph-phone" aria-hidden="true"></span>{site.telephone}</a>
            </div>
          </div>
          <dl className="facts" data-tina-field={f('fiche')}>
            {(s.fiche || []).filter(Boolean).map((x: any, i: number) => (
              <div key={i} data-tina-field={f(undefined, x)}><dt>{x.label}</dt><dd>{x.valeur}</dd></div>
            ))}
          </dl>
        </div>
      </section>
      {s.photo ? (
        <figure className="s-photo" data-tina-field={f('photo')}>
          <img src={img(s.photo, 2000)} alt={s.photo_alt || ''} width={2000} height={1000} />
          {s.photo_legende ? <figcaption data-tina-field={f('photo_legende')}>{s.photo_legende}</figcaption> : null}
        </figure>
      ) : null}
      <div className="band body">
        <div className="wrap">
          <nav className="toc" aria-label="Sur cette page"><a href="#quoi">Ce que c&apos;est</a><a href="#seance">La séance</a><a href="#bienfaits">Ce que l&apos;on peut en attendre</a><a href="#precautions">Précautions</a></nav>
          <article>
            <section id="quoi"><h2>Ce que c&apos;est</h2>{paras(s.presentation, f('presentation'))}</section>
            <section id="seance"><h2>La séance</h2><ol className="seq" data-tina-field={f('seance')}>{(s.seance || []).filter(Boolean).map((e: any, i: number) => <li key={i} data-tina-field={f(undefined, e)}><b>{e.titre}</b><span>{e.texte}</span></li>)}</ol></section>
            <section id="bienfaits"><h2>Ce que l&apos;on peut en attendre</h2><ul className="gains" data-tina-field={f('bienfaits')}>{(s.bienfaits || []).map((b: string, i: number) => <li key={i}><span className="ph-light ph-check" aria-hidden="true"></span><span>{b}</span></li>)}</ul></section>
            <section id="precautions"><h2>Précautions</h2><div className="care">{paras(s.precautions, f('precautions'))}<p data-tina-field={tinaField(site, 'soins_mention')}>{site.soins_mention}</p></div></section>
          </article>
        </div>
      </div>
      <Blocs blocs={s.blocs} ctx={{ site, soins: props.soins, home: false }} />
      <section className="band more">
        <div className="wrap">
          <h2 data-tina-field={tinaField(site, 'soins_autres_titre')}>{site.soins_autres_titre}</h2>
          <SoinRows list={autres} />
          <div className="cta-end"><p data-tina-field={tinaField(site, 'soins_question')}>{site.soins_question}</p><a className="btn primary" href="/#contact">Prendre rendez-vous <span className="ph-light ph-arrow-right" aria-hidden="true"></span></a></div>
        </div>
      </section>
    </Site>
  );
}
