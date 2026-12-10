#!/usr/bin/env node
// Génère le site statique dans _site/ à partir de content/ (textes et photos) et templates/ (mise en page).
// Aucune dépendance : il suffit de Node 18 ou plus.  Usage : node build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import renderIndex from './templates/index.mjs';
import renderSoin from './templates/soin.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ROOT, '_site');
const read = f => {
  try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'content', f), 'utf8')); }
  catch (e) { throw new Error(`content/${f} : ${e.message}`); }
};
const slugify = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const data = Object.fromEntries(
  ['site', 'accueil', 'therapeute', 'services', 'informations', 'temoignages', 'contact'].map(k => [k, read(`${k}.json`)])
);

data.soins = fs.readdirSync(path.join(ROOT, 'content/soins'))
  .filter(f => f.endsWith('.json'))
  .map(f => ({ ...read(`soins/${f}`), slug: slugify(f.replace(/\.json$/, '')) }))
  .filter(s => s.titre && !s.masquer)
  .sort((a, b) => (a.ordre ?? 999) - (b.ordre ?? 999) || a.titre.localeCompare(b.titre, 'fr'));

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'soins'), { recursive: true });

// Fichiers fixes (CSS, JS) et médiathèque du CMS, copiés tels quels.
fs.cpSync(path.join(ROOT, 'static'), OUT, { recursive: true });
if (fs.existsSync(path.join(ROOT, 'media'))) fs.cpSync(path.join(ROOT, 'media'), path.join(OUT, 'media'), {
  recursive: true, filter: f => !path.basename(f).startsWith('.'),
});

fs.writeFileSync(path.join(OUT, 'index.html'), renderIndex(data));
for (const soin of data.soins) {
  fs.writeFileSync(path.join(OUT, 'soins', `${soin.slug}.html`), renderSoin({ ...data, soin }));
}
console.log(`Site généré dans _site/ : accueil + ${data.soins.length} pages de soin.`);
