// Copie dist/ vers apercu/ avec des liens relatifs, pour l'ouvrir hors d'un serveur à la racine.
import { cpSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';

const resume = '<meta name="claude:search" content="PolitiQuoi ? est un site en français, encore en brouillon, qui explique la politique aux débutants : leçon gauche et droite, débat sur le SMIC avec iceberg, simulateur de prix, calendrier, comparateur de huit partis. Aplats doux crème, lavande et miel, personnages illustrés.">';
rmSync('apercu', { recursive: true, force: true });
cpSync('dist', 'apercu', { recursive: true });
rmSync('apercu/404.html', { force: true });
for (const f of readdirSync('apercu', { recursive: true, encoding: 'utf8' })) {
  const p = join('apercu', f);
  if (f.endsWith('.html')) {
    const r = (relative(dirname(p), 'apercu') || '.') + '/';
    const page = (c: string) => c.replace(/^([^?#]*\/|)(?=[?#]|$)/, '$1index.html');
    writeFileSync(p, readFileSync(p, 'utf8')
      .replace(/(href|src)="\/([^"/][^"]*|)"/g, (_, a, c) => `${a}="${r}${/\.\w+$/.test(c) ? c : page(c)}"`)
      .replace('</title>', `</title>${f === 'index.html' ? resume : ''}`)
      .replace('data-racine="/"', `data-racine="${r}"`)
      .replace(/"vers":"([^"]*)"/g, (_, c) => `"vers":"${page(c)}"`));
  } else if (f.endsWith('.js')) writeFileSync(p, readFileSync(p, 'utf8').replaceAll('dico/#', 'dico/index.html#'));
  else if (f.endsWith('.css')) writeFileSync(p, readFileSync(p, 'utf8').replaceAll('url(/fichiers/', 'url(./'));
}
