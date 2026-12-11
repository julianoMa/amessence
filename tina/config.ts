// Configuration de TinaCMS : ce que la cliente peut modifier, et comment.
// Elle se connecte sur /admin (compte Tina Cloud par e-mail), clique sur un texte ou une photo
// dans l'aperçu pour le modifier, et ajoute des sections à partir des blocs définis dans tina/blocs.ts.
import { defineConfig } from 'tinacms';
import { blocsAccueil, blocsSoin } from './blocs';
import { icones } from './champs';

// Branche où Tina enregistre les modifications : Netlify fournit HEAD, GitHub Actions GITHUB_REF_NAME.
const branch = process.env.TINA_BRANCH || process.env.NEXT_PUBLIC_TINA_BRANCH || process.env.HEAD || process.env.GITHUB_REF_NAME || 'master';

const textarea = { component: 'textarea' } as const;

export default defineConfig({
  branch,
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID || null,
  token: process.env.TINA_TOKEN || null,

  build: { outputFolder: 'admin', publicFolder: 'public' },
  media: { tina: { mediaRoot: 'media', publicFolder: 'public' } },

  schema: {
    collections: [
      {
        name: 'page',
        label: "Page d'accueil",
        path: 'content/pages',
        format: 'json',
        ui: {
          router: () => '/',
          allowedActions: { create: false, delete: false },
        },
        fields: [
          {
            type: 'object',
            name: 'blocs',
            label: 'Sections de la page',
            description: "Ajoutez, déplacez ou supprimez des sections. Le menu du haut reprend les sections qui ont un « Nom dans le menu ».",
            list: true,
            templates: blocsAccueil,
          },
          { type: 'string', name: 'meta_titre', label: "Titre de l'onglet et de Google" },
          { type: 'string', name: 'meta_description', label: 'Description pour Google', ui: textarea },
          { type: 'string', name: 'meta_search', label: 'Description interne', ui: { component: 'hidden' } },
        ],
      },
      {
        name: 'soin',
        label: 'Pages de soin',
        path: 'content/soins',
        format: 'json',
        ui: {
          router: ({ document }) => `/soins/${document._sys.filename}`,
          filename: {
            // Le nom du fichier (et donc l'adresse de la page) vient du nom du soin.
            slugify: values => String(values?.titre || '')
              .normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
              .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
          },
        },
        defaultItem: () => ({ icone: 'flower', fiche: [], seance: [], bienfaits: [] }),
        fields: [
          { type: 'string', name: 'titre', label: 'Nom du soin', isTitle: true, required: true },
          { type: 'number', name: 'ordre', label: "Ordre d'affichage", description: '1 = en premier.' },
          { type: 'string', name: 'icone', label: 'Icône', options: icones },
          { type: 'string', name: 'resume', label: "Résumé (vignette de l'accueil)", ui: textarea },
          { type: 'string', name: 'texte', label: "Texte d'introduction de la page", ui: textarea },
          {
            type: 'object', name: 'fiche', label: 'Fiche pratique', list: true,
            ui: { itemProps: i => ({ label: i?.label ? `${i.label} : ${i.valeur || ''}` : 'Ligne' }) },
            fields: [
              { type: 'string', name: 'label', label: 'Intitulé' },
              { type: 'string', name: 'valeur', label: 'Valeur' },
            ],
          },
          { type: 'image', name: 'photo', label: 'Photo', description: "Photo en paysage, utilisée en grand sur la page et en vignette sur l'accueil." },
          { type: 'string', name: 'photo_alt', label: 'Description de la photo (pour les malvoyants)' },
          { type: 'string', name: 'photo_legende', label: 'Crédit photo' },
          {
            type: 'string', name: 'presentation', label: "Ce que c'est", ui: textarea,
            description: 'Laissez une ligne vide entre deux paragraphes. Commencez une ligne par « ### » pour un intertitre.',
          },
          {
            type: 'object', name: 'seance', label: 'La séance', list: true,
            ui: { itemProps: i => ({ label: i?.titre || 'Étape' }) },
            fields: [
              { type: 'string', name: 'titre', label: 'Étape' },
              { type: 'string', name: 'texte', label: 'Texte', ui: textarea },
            ],
          },
          { type: 'string', name: 'bienfaits', label: "Ce que l'on peut en attendre", list: true },
          {
            type: 'string', name: 'precautions', label: 'Précautions', ui: textarea,
            description: 'La mention « pratiques de bien-être » est ajoutée automatiquement (Réglages généraux).',
          },
          {
            type: 'object', name: 'blocs', label: 'Sections supplémentaires', list: true,
            description: 'Facultatif : sections ajoutées avant « Les autres soins ».',
            templates: blocsSoin,
          },
          { type: 'string', name: 'meta_description', label: 'Description pour Google', ui: textarea },
          { type: 'boolean', name: 'masquer', label: 'Masquer ce soin du site' },
          { type: 'string', name: 'meta_search', label: 'Description interne', ui: { component: 'hidden' } },
        ],
      },
      {
        name: 'reglages',
        label: 'Réglages généraux',
        path: 'content/reglages',
        format: 'json',
        ui: {
          router: () => '/',
          allowedActions: { create: false, delete: false },
        },
        fields: [
          { type: 'string', name: 'nom', label: 'Nom du cabinet', required: true },
          {
            type: 'string', name: 'telephone', label: 'Téléphone', required: true,
            description: "Format 07 69 03 66 88. Mis à jour partout sur le site (liens d'appel et SMS compris).",
          },
          { type: 'string', name: 'pied_description', label: 'Présentation (pied de page)', ui: textarea },
          { type: 'string', name: 'pied_contact', label: 'Lieux (pied de page)', list: true },
          { type: 'string', name: 'pied_mention', label: 'Mention (pied de page)' },
          { type: 'string', name: 'credits_photos', label: "Crédits photos (pied de l'accueil)" },
          { type: 'string', name: 'soins_mention', label: 'Mention bien-être (pages de soin)', ui: textarea },
          { type: 'string', name: 'soins_autres_titre', label: 'Titre « Les autres soins »' },
          { type: 'string', name: 'soins_question', label: 'Phrase avant le dernier bouton (pages de soin)' },
          {
            type: 'string', name: 'url_site', label: 'Adresse du site',
            description: 'Adresse complète du site en ligne, par exemple https://www.amessence-harmonie.fr. Sert à Google (plan du site, adresses canoniques) et aux aperçus de partage.',
          },
          {
            type: 'image', name: 'image_partage', label: "Image d'aperçu des partages",
            description: "Image affichée quand on partage le site sur Facebook, WhatsApp ou par SMS (idéalement 1200 x 630). Sans image, la photo d'accueil est utilisée.",
          },
          {
            type: 'string', name: 'fiche_google', label: 'Lien de la fiche Google',
            description: "Lien de la fiche d'établissement Google (Maps). Indique à Google que le site et la fiche sont la même entreprise.",
          },
          {
            type: 'object', name: 'horaires', label: "Horaires d'ouverture", list: true,
            description: 'Facultatif. Affichés par Google dans les résultats de recherche.',
            ui: { itemProps: (h: any) => ({ label: [h?.jours?.join(', '), h?.ouverture && `${h.ouverture}-${h.fermeture}`].filter(Boolean).join(' ') || 'Créneau' }) },
            fields: [
              {
                type: 'string', name: 'jours', label: 'Jours', list: true,
                options: [
                  { value: 'Monday', label: 'Lundi' }, { value: 'Tuesday', label: 'Mardi' },
                  { value: 'Wednesday', label: 'Mercredi' }, { value: 'Thursday', label: 'Jeudi' },
                  { value: 'Friday', label: 'Vendredi' }, { value: 'Saturday', label: 'Samedi' },
                  { value: 'Sunday', label: 'Dimanche' },
                ],
              },
              { type: 'string', name: 'ouverture', label: 'Ouverture (ex. 09:00)' },
              { type: 'string', name: 'fermeture', label: 'Fermeture (ex. 18:00)' },
            ],
          },
        ],
      },
    ],
  },
});
