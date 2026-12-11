import type { TinaField } from 'tinacms';
// Champs réutilisés par plusieurs collections et blocs.
export const textarea = { component: 'textarea' } as const;

export const icones = [
  { value: 'drop', label: 'Goutte' },
  { value: 'smiley-blank', label: 'Visage' },
  { value: 'waveform', label: 'Onde' },
  { value: 'flower-lotus', label: 'Lotus' },
  { value: 'flower', label: 'Fleur' },
  { value: 'leaf', label: 'Feuille' },
  { value: 'hand-heart', label: 'Main et cœur' },
  { value: 'heart', label: 'Cœur' },
  { value: 'sparkle', label: 'Étincelle' },
  { value: 'sun', label: 'Soleil' },
  { value: 'moon', label: 'Lune' },
];

/** Champs présents dans toutes les sections : nom dans le menu et ancre (#…). */
export const champsSection: TinaField[] = [
  {
    type: 'string', name: 'menu', label: 'Nom dans le menu',
    description: 'Laissez vide pour ne pas afficher cette section dans le menu du haut.',
  },
  {
    type: 'string', name: 'ancre', label: 'Ancre (adresse de la section)',
    description: 'Un mot sans espace ni accent, ex. « ateliers ». La section sera accessible par #ateliers.',
  },
];
