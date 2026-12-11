// Blocs (sections) que la cliente peut ajouter, déplacer ou supprimer dans les pages.
// Chaque bloc a son rendu dans components/blocs/.
import type { Template, TinaField } from 'tinacms';
import { champsSection, textarea } from './champs';

const fond: TinaField = {
  type: 'string', name: 'fond', label: 'Couleur de fond',
  options: [
    { value: 'rose', label: 'Rose (fond du site)' },
    { value: 'clair', label: 'Rose très clair' },
    { value: 'soutenu', label: 'Rose soutenu' },
  ],
};

const paragraphes = 'Laissez une ligne vide entre deux paragraphes. Commencez une ligne par « ### » pour un intertitre.';

const libelle = (defaut: string) => (item: Record<string, any>) => ({
  label: item?.menu ? `${defaut} · ${item.menu}` : item?.titre ? `${defaut} · ${item.titre}` : defaut,
});

const accueil: Template = {
  name: 'accueil',
  label: 'Haut de page (photo, titre, lieux)',
  ui: {
    itemProps: libelle('Haut de page'),
    defaultItem: { titre: 'Titre', texte: "Texte d'accroche", bouton: 'Prendre rendez-vous', lieux_titre: 'Où me trouver', lieux: [] },
  },
  fields: [
    { type: 'string', name: 'titre', label: 'Grand titre' },
    { type: 'string', name: 'texte', label: "Texte d'accroche", ui: textarea },
    { type: 'string', name: 'bouton', label: 'Texte du bouton' },
    { type: 'image', name: 'image', label: 'Photo de fond', description: 'Photo large, en paysage (au moins 2000 px de large si possible).' },
    { type: 'string', name: 'lieux_titre', label: "Titre de l'encadré des lieux" },
    {
      type: 'object', name: 'lieux', label: 'Où me trouver', list: true,
      ui: { itemProps: i => ({ label: i?.nom || 'Lieu' }) },
      fields: [
        { type: 'string', name: 'nom', label: 'Lieu' },
        { type: 'string', name: 'detail', label: 'Précision', ui: textarea },
      ],
    },
    ...champsSection,
  ],
};

const therapeute: Template = {
  name: 'therapeute',
  label: 'Votre thérapeute (portrait, présentation, formations)',
  ui: { itemProps: libelle('Thérapeute'), defaultItem: { titre: 'Votre thérapeute', formations: [] } },
  fields: [
    { type: 'string', name: 'titre', label: 'Titre' },
    { type: 'image', name: 'photo', label: 'Portrait', description: "Portrait vertical (format 4:5). Tant qu'il est vide, un emplacement « photo à venir » s'affiche." },
    { type: 'string', name: 'photo_alt', label: 'Description du portrait (pour les malvoyants)' },
    { type: 'string', name: 'photo_attente', label: 'Texte affiché sans portrait' },
    { type: 'string', name: 'intro', label: "Phrase d'introduction (en grand)", ui: textarea },
    { type: 'string', name: 'texte', label: 'Présentation', ui: textarea, description: 'Laissez une ligne vide entre deux paragraphes.' },
    { type: 'string', name: 'formations_titre', label: 'Titre des formations' },
    {
      type: 'object', name: 'formations', label: 'Formations', list: true,
      description: "Dans l'ordre chronologique. La dernière année est mise en couleur sur la frise.",
      ui: { itemProps: i => ({ label: [i?.annee, i?.intitule].filter(Boolean).join(' · ') || 'Formation' }) },
      fields: [
        { type: 'string', name: 'annee', label: 'Année' },
        { type: 'string', name: 'intitule', label: 'Intitulé' },
      ],
    },
    ...champsSection,
  ],
};

const soins: Template = {
  name: 'soins',
  label: 'Liste des soins',
  ui: { itemProps: libelle('Liste des soins'), defaultItem: { titre: 'Mes services', texte: '' } },
  fields: [
    { type: 'string', name: 'titre', label: 'Titre' },
    { type: 'string', name: 'texte', label: 'Texte', ui: textarea, description: 'Les soins eux-mêmes se modifient dans « Pages de soin ».' },
    ...champsSection,
  ],
};

const informations: Template = {
  name: 'informations',
  label: 'Informations (déroulé, questions)',
  ui: { itemProps: libelle('Informations'), defaultItem: { titre: 'Informations', etapes: [], faq: [] } },
  fields: [
    { type: 'string', name: 'titre', label: 'Titre' },
    { type: 'string', name: 'texte', label: 'Sous-titre' },
    {
      type: 'object', name: 'etapes', label: "Déroulé d'une séance", list: true,
      ui: { itemProps: i => ({ label: i?.titre || 'Étape' }) },
      fields: [
        { type: 'string', name: 'titre', label: 'Étape' },
        { type: 'string', name: 'texte', label: 'Texte', ui: textarea },
      ],
    },
    { type: 'string', name: 'faq_titre', label: 'Titre des questions' },
    { type: 'string', name: 'faq_texte', label: 'Texte sous le titre des questions', ui: textarea, description: '{telephone} est remplacé par le numéro cliquable.' },
    {
      type: 'object', name: 'faq', label: 'Questions pratiques', list: true,
      ui: { itemProps: i => ({ label: i?.question || 'Question' }) },
      fields: [
        { type: 'string', name: 'question', label: 'Question' },
        { type: 'string', name: 'reponse', label: 'Réponse', ui: textarea },
      ],
    },
    { type: 'string', name: 'mention', label: 'Mention en bas de section', ui: textarea },
    ...champsSection,
  ],
};

const temoignages: Template = {
  name: 'temoignages',
  label: 'Témoignages',
  ui: { itemProps: libelle('Témoignages'), defaultItem: { titre: 'Témoignages', avis: [] } },
  fields: [
    { type: 'string', name: 'titre', label: 'Titre' },
    { type: 'string', name: 'accroche', label: 'Accroche (sans avis affichés)' },
    { type: 'string', name: 'texte', label: 'Texte (sans avis affichés)', ui: textarea },
    { type: 'string', name: 'bouton', label: 'Texte du bouton' },
    { type: 'string', name: 'lien', label: 'Lien vers la fiche Google' },
    {
      type: 'object', name: 'avis', label: 'Avis affichés sur le site', list: true,
      description: "Avec l'accord des personnes. Dès qu'un avis est ajouté, un carrousel remplace le lien Google.",
      ui: { itemProps: i => ({ label: i?.nom || 'Avis' }) },
      fields: [
        { type: 'string', name: 'texte', label: 'Avis', ui: textarea },
        { type: 'string', name: 'nom', label: 'Prénom' },
        { type: 'string', name: 'soin', label: 'Soin reçu' },
      ],
    },
    ...champsSection,
  ],
};

const contact: Template = {
  name: 'contact',
  label: 'Contact (téléphone, lieux, domicile)',
  ui: { itemProps: libelle('Contact'), defaultItem: { titre: 'Contact', menu: 'Contact', ancre: 'contact', lieux: [] } },
  fields: [
    { type: 'string', name: 'titre', label: 'Titre' },
    { type: 'string', name: 'texte', label: 'Texte', ui: textarea },
    { type: 'string', name: 'telephone_titre', label: 'Titre de la colonne téléphone', description: 'Le numéro lui-même se modifie dans « Réglages généraux ».' },
    { type: 'string', name: 'lieux_titre', label: 'Titre de la colonne lieux' },
    {
      type: 'object', name: 'lieux', label: 'Lieux', list: true,
      ui: { itemProps: i => ({ label: i?.nom || 'Lieu' }) },
      fields: [
        { type: 'string', name: 'nom', label: 'Lieu' },
        { type: 'string', name: 'adresse', label: 'Adresse' },
        { type: 'string', name: 'precision', label: 'Précision (en gris)' },
      ],
    },
    { type: 'string', name: 'domicile_titre', label: 'Titre de la colonne domicile' },
    { type: 'string', name: 'domicile_texte', label: 'Texte domicile', ui: textarea },
    ...champsSection,
  ],
};

const textePhoto: Template = {
  name: 'textePhoto',
  label: 'Texte et photo',
  ui: {
    itemProps: libelle('Texte et photo'),
    defaultItem: { titre: 'Nouveau titre', texte: 'Votre texte ici.', position: 'droite', fond: 'rose' },
  },
  fields: [
    { type: 'string', name: 'titre', label: 'Titre' },
    { type: 'string', name: 'texte', label: 'Texte', ui: textarea, description: paragraphes },
    { type: 'image', name: 'image', label: 'Photo' },
    { type: 'string', name: 'image_alt', label: 'Description de la photo (pour les malvoyants)' },
    {
      type: 'string', name: 'position', label: 'Place de la photo',
      options: [{ value: 'droite', label: 'À droite' }, { value: 'gauche', label: 'À gauche' }],
    },
    { type: 'string', name: 'bouton', label: 'Texte du bouton (facultatif)' },
    { type: 'string', name: 'lien', label: 'Lien du bouton', description: 'Ex. #contact, ou une adresse https://…' },
    fond,
    ...champsSection,
  ],
};

const galerie: Template = {
  name: 'galerie',
  label: 'Galerie de photos',
  ui: { itemProps: libelle('Galerie'), defaultItem: { titre: 'Galerie', images: [], fond: 'clair' } },
  fields: [
    { type: 'string', name: 'titre', label: 'Titre' },
    { type: 'string', name: 'texte', label: 'Texte (facultatif)', ui: textarea },
    {
      type: 'object', name: 'images', label: 'Photos', list: true,
      ui: { itemProps: i => ({ label: i?.legende || i?.alt || 'Photo' }) },
      fields: [
        { type: 'image', name: 'image', label: 'Photo' },
        { type: 'string', name: 'alt', label: 'Description (pour les malvoyants)' },
        { type: 'string', name: 'legende', label: 'Légende (facultatif)' },
      ],
    },
    fond,
    ...champsSection,
  ],
};

const texte: Template = {
  name: 'texte',
  label: 'Texte seul',
  ui: { itemProps: libelle('Texte'), defaultItem: { titre: 'Nouveau titre', texte: 'Votre texte ici.', fond: 'rose' } },
  fields: [
    { type: 'string', name: 'titre', label: 'Titre' },
    { type: 'string', name: 'intro', label: 'Phrase d\'introduction (en gris, facultatif)', ui: textarea },
    { type: 'string', name: 'texte', label: 'Texte', ui: textarea, description: paragraphes },
    fond,
    ...champsSection,
  ],
};

const appel: Template = {
  name: 'appel',
  label: 'Phrase et bouton',
  ui: {
    itemProps: libelle('Phrase et bouton'),
    defaultItem: { texte: 'Une question ? Je vous réponds par téléphone ou SMS.', bouton: 'Prendre rendez-vous', lien: '#contact', fond: 'rose' },
  },
  fields: [
    { type: 'string', name: 'texte', label: 'Phrase' },
    { type: 'string', name: 'bouton', label: 'Texte du bouton' },
    { type: 'string', name: 'lien', label: 'Lien du bouton', description: 'Ex. #contact, ou une adresse https://…' },
    fond,
    ...champsSection,
  ],
};

export const blocsAccueil: Template[] = [accueil, therapeute, soins, informations, temoignages, contact, textePhoto, galerie, texte, appel];
export const blocsSoin: Template[] = [textePhoto, galerie, texte, temoignages, appel];
