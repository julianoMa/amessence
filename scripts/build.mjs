#!/usr/bin/env node
// Construit le site dans out/ (export statique Next.js) et l'interface d'édition dans out/admin/.
// - Avec les identifiants Tina Cloud (NEXT_PUBLIC_TINA_CLIENT_ID et TINA_TOKEN), /admin est relié à Tina Cloud :
//   la cliente peut se connecter et modifier le site.
// - Sans eux (premier déploiement, test en local, GitHub Actions sans secrets), le site est construit à partir
//   des fichiers de content/ ; seul /admin ne fonctionnera pas en ligne.
import { spawnSync } from 'node:child_process';
import { rmSync } from 'node:fs';

// Next.js garde en cache les réponses de l'API de contenu entre deux builds (et Netlify conserve ce cache) :
// on le vide pour que chaque build reparte des contenus à jour.
rmSync('.next/cache/fetch-cache', { recursive: true, force: true });

const run = cmd => {
  console.log(`\n> ${cmd}`);
  const r = spawnSync(cmd, { stdio: 'inherit', shell: true });
  if (r.status !== 0) process.exit(r.status ?? 1);
};

if (process.argv.includes('--next')) {
  // Lancé par tinacms build --local, qui impose NODE_ENV=development : next build exige production.
  process.env.NODE_ENV = 'production';
  run('npx next build');
} else if (process.env.NEXT_PUBLIC_TINA_CLIENT_ID && process.env.TINA_TOKEN) {
  run('npx tinacms build --noTelemetry --no-client-build-cache');
  run('npx next build');
} else {
  console.warn('⚠ NEXT_PUBLIC_TINA_CLIENT_ID / TINA_TOKEN absents : construction locale, /admin ne sera pas relié à Tina Cloud.');
  run('npx tinacms build --local --skip-cloud-checks --noTelemetry --no-client-build-cache -c "node scripts/build.mjs --next"');
}
