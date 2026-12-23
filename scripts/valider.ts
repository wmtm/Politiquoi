import * as contenu from '../src/lib/contenu.ts';
import { verifier } from '../src/lib/regles.ts';

const pub = process.argv.includes('--public');
const erreurs = verifier(contenu, pub);
if (erreurs.length) {
  console.error(`${erreurs.length} problème(s) dans le contenu :\n- ${erreurs.join('\n- ')}`);
  process.exit(1);
}
const aLire = contenu.sources.filter((s) => s.lecture === 'extrait').length;
console.log(`Contenu valide. ${contenu.sources.length} sources, dont ${aLire} à relire dans l'original.`);
