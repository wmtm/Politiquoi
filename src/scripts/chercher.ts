// Recherche locale : sans accents, tolérante aux petits mots et aux fautes d'une lettre.
export type Entree = { titre: string; vers: string; mots: string };
const vides = new Set("le la les l un une des de du d a au aux et ou en on y qui que quoi quel quelle quelles quels est sont c ce ca ces pour dans sur se s il elle ils elles je tu nous vous mon ma mes parle autant veut comment pourquoi changer difference differences entre t n ne pas".split(' '));
export const normaliser = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, ' ').trim();
export const termes = (s: string) => normaliser(s).split(' ').filter((m) => m && !vides.has(m));

function uneFaute(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = a.length - 1, k = b.length - 1;
  while (i < a.length && a[i] === b[i]) i++;
  while (j >= i && k >= i && a[j] === b[k]) { j--; k--; }
  return j - i < 1 && k - i < 1;
}
function note(q: string, m: string) {
  if (q === m) return 4;
  if (q.length > 2 && m.startsWith(q)) return 3;
  if (m.length > 4 && q.startsWith(m)) return 2;
  return q.length > 4 && uneFaute(q, m) ? 2 : 0;
}
export function chercher<T extends Entree>(question: string, index: T[]): T[] {
  const qs = termes(question);
  if (!qs.length) return [];
  return index
    .map((e) => { const ms = termes(`${e.titre} ${e.mots}`); return { e, n: qs.reduce((s, q) => s + Math.max(0, ...ms.map((m) => note(q, m))), 0) }; })
    .filter((x) => x.n > 0).sort((a, b) => b.n - a.n).slice(0, 8).map((x) => x.e);
}
