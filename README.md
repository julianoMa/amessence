# Amessence Harmonie

Site vitrine en Next.js (export statique) avec TinaCMS pour l'édition visuelle.

- `content/` : tous les textes et les photos du site (JSON), modifiés depuis TinaCMS.
  - `pages/accueil.json` : la page d'accueil, sous forme de sections (blocs) que l'on peut ajouter, déplacer ou supprimer.
  - `soins/*.json` : une page par soin (`/soins/<nom-du-fichier>`).
  - `reglages/site.json` : nom, téléphone, pied de page, mentions.
- `public/media/` : photos envoyées depuis TinaCMS.
- `tina/` : configuration de TinaCMS (`config.ts`, et les blocs disponibles dans `blocs.ts`). `tina-lock.json` doit rester versionné.
- `app/`, `components/` : la mise en page. `styles/` : le CSS d'origine, plus `blocs.css` pour les nouveaux blocs.

## Commandes (Node 20+)

- `npm install` puis `npm run dev` : site sur http://localhost:3000 et édition locale sur http://localhost:3000/admin/index.html (les modifications sont écrites directement dans `content/`).
- `npm run build` : site complet dans `out/` (HTML statique, à publier tel quel). Avec `NEXT_PUBLIC_TINA_CLIENT_ID` et `TINA_TOKEN`, `/admin` est relié à Tina Cloud ; sans eux, le site est construit depuis les fichiers locaux.

## Édition par la cliente

Elle se rend sur `https://<site>/admin`, se connecte avec son e-mail (compte Tina Cloud), clique sur un texte ou une photo dans l'aperçu pour le modifier, ou ajoute une section avec le bouton « + » de « Sections de la page ». Chaque enregistrement crée un commit sur `master`, ce qui relance Netlify et l'envoi chez Yorkhost.

Blocs disponibles : haut de page, thérapeute, liste des soins, informations, témoignages, contact, texte et photo, galerie de photos, texte seul, phrase et bouton. Les pages de soin acceptent aussi des sections supplémentaires (texte et photo, galerie, texte seul, témoignages, phrase et bouton).

## Déploiement

- Netlify : voir `netlify.toml` (`npm run build`, dossier `out/`).
- Yorkhost : `.github/workflows/deploy-yorkhost.yml` envoie `out/` en SFTP à chaque push sur `master` (secrets à créer, voir l'en-tête du fichier). `public/.htaccess` donne à Apache les mêmes adresses sans `.html` que Netlify.

## Référencement (SEO)

- `/sitemap.xml` et `/robots.txt` sont générés à chaque build ; l'accueil et les pages de soin contiennent les données structurées schema.org (entreprise locale, soins, FAQ, fil d'Ariane), une adresse canonique et un aperçu de partage (Open Graph).
- Dans Tina, **Réglages généraux** : renseigner **Adresse du site** (ex. `https://www.mondomaine.fr`), sinon les liens absolus utilisent la variable `NEXT_PUBLIC_SITE_URL` ou l'adresse Netlify. Facultatif : image d'aperçu des partages, lien de la fiche Google, horaires.
- Après la mise en ligne : déclarer le site dans Google Search Console et y soumettre `https://<site>/sitemap.xml`.
