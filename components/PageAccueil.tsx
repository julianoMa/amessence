'use client';
// Page d'accueil : useTina met l'aperçu à jour en direct pendant l'édition dans /admin.
import { useTina } from 'tinacms/dist/react';
import Site, { menuDepuis } from './Site';
import Blocs from './blocs';
import type { SoinResume } from '../lib/contenu';

type Q = { query: string; variables: any; data: any };

export default function PageAccueil(props: { page: Q; site: Q; soins: SoinResume[] }) {
  const { data } = useTina(props.page);
  const { data: reglages } = useTina(props.site);
  const site = reglages.reglages;
  const blocs = data.page.blocs;
  return (
    <Site site={site} soins={props.soins} menu={menuDepuis(blocs)} home>
      <Blocs blocs={blocs} ctx={{ site, soins: props.soins, home: true }} />
    </Site>
  );
}
