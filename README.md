# Amessence Harmonie

Site vitrine statique, sans dépendance.

- `content/` : tous les textes et les photos du site (JSON), modifiables dans [Pages CMS](https://app.pagescms.org) grâce à `.pages.yml`.
- `media/` : photos envoyées depuis Pages CMS.
- `templates/` : la mise en page (HTML), `static/` : CSS et JS copiés tels quels.
- `node build.mjs` (Node 18+) génère le site dans `_site/`.

Déploiement : Netlify (voir `netlify.toml`) et Yorkhost via `.github/workflows/deploy-yorkhost.yml` à chaque push sur `master`.
