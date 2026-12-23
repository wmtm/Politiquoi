// Copie dist/ vers apercu/ avec des liens relatifs, pour l'ouvrir hors d'un serveur à la racine.
import { cpSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';

rmSync('apercu', { recursive: true, force: true });
cpSync('dist', 'apercu', { recursive: true });
for (const f of readdirSync('apercu', { recursive: true, encoding: 'utf8' })) {
  const p = join('apercu', f);
  if (f.endsWith('.html')) {
    const r = (relative(dirname(p), 'apercu') || '.') + '/';
    const page = (c: string) => c.replace(/^([^?#]*\/|)(?=[?#]|$)/, '$1index.html');
    writeFileSync(p, readFileSync(p, 'utf8')
      .replace(/(href|src)="\/([^"/][^"]*|)"/g, (_, a, c) => `${a}="${r}${/\.\w+$/.test(c) ? c : page(c)}"`)
      .replace('data-racine="/"', `data-racine="${r}" data-index`));
  } else if (f.endsWith('.css')) writeFileSync(p, readFileSync(p, 'utf8').replaceAll('url(/_astro/', 'url(./'));
}
