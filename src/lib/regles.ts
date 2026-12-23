// Les règles éditoriales que la machine peut vérifier. Elles bloquent la construction du site.
import type * as C from './contenu.ts';

type Contenu = Pick<typeof C, 'sources' | 'partis' | 'hemicycle' | 'sujets' | 'dico' | 'actus' | 'manches' | 'themes'>;

function refsDans(v: unknown, chemin = ''): { chemin: string; id: string }[] {
  if (Array.isArray(v)) return v.flatMap((x, i) => refsDans(x, `${chemin}[${i}]`));
  if (v && typeof v === 'object')
    return Object.entries(v).flatMap(([k, x]) =>
      /sources$/.test(k) && Array.isArray(x) ? x.map((id) => ({ chemin: `${chemin}.${k}`, id: String(id) })) : refsDans(x, `${chemin}.${k}`));
  return [];
}

export function verifier(c: Contenu, pub = false): string[] {
  const e: string[] = [];
  const parId = new Map(c.sources.map((s) => [s.id, s]));
  if (parId.size !== c.sources.length) e.push('sources : identifiant en double');

  const zones = { groupes: c.hemicycle, actu: c.actus, jeu: c.manches, themes: c.themes };
  for (const [nom, zone] of Object.entries(zones))
    for (const r of refsDans(zone, nom)) if (!parId.has(r.id)) e.push(`${r.chemin} : source inconnue « ${r.id} »`);

  const sieges = c.hemicycle.groupes.reduce((n, g) => n + g.sieges, 0);
  if (sieges !== c.hemicycle.total) e.push(`groupes : ${sieges} sièges au lieu de ${c.hemicycle.total}`);

  // Règle de sélection : les huit plus grands groupes, ni plus ni moins.
  const huit = c.hemicycle.groupes.filter((g) => !g.horsGroupe).sort((a, b) => b.sieges - a.sieges).slice(0, 8).map((g) => g.id).sort();
  if (huit.join() !== c.partis.map((p) => p.groupe).sort().join()) e.push('partis : la sélection ne correspond plus aux huit plus grands groupes');

  const mots = new Set(c.dico.map((t) => t.id));
  for (const t of c.themes) {
    // Égalité de traitement : une réponse par parti et par question, même quand on n'a rien trouvé.
    for (const p of c.partis) for (const q of t.questions) {
      const n = t.positions.filter((x) => x.parti === p.id && x.question === q.id).length;
      if (n !== 1) e.push(`${t.id} : ${p.id} × ${q.id} a ${n} position(s), il en faut une`);
    }
    if (t.positions.length !== c.partis.length * t.questions.length) e.push(`${t.id} : position orpheline`);
    const places = [...t.commun.gauche.seuls, ...t.commun.droite.seuls, ...t.commun.deux].sort().join();
    if (places !== c.partis.map((p) => p.id).sort().join()) e.push(`${t.id} : le terrain commun doit placer chaque parti une seule fois`);
    const mix = t.mix.filieres.reduce((n, f) => n + f.valeur, 0);
    if (Math.abs(mix - t.mix.total) > 0.1) e.push(`${t.id} : les filières font ${mix.toFixed(1)}, pas ${t.mix.total}`);
    const parts = t.mix.final.parts.reduce((n, f) => n + f.part, 0);
    if (Math.abs(parts - 100) > 1) e.push(`${t.id} : les parts font ${parts} %`);
    for (const m of t.termes) if (!mots.has(m)) e.push(`${t.id} : mot absent du dico « ${m} »`);
  }

  for (const x of [...c.themes, ...c.actus]) {
    if (x.statut === 'publie') {
      if (!x.relecteur) e.push(`${x.id} : « publie » sans relecteur`);
      for (const r of refsDans(x, x.id)) if (parId.get(r.id)?.lecture !== 'original') e.push(`${r.chemin} : « ${r.id} » n'a pas été lue dans l'original`);
    } else if (pub) e.push(`${x.id} : statut « ${x.statut} », impossible à mettre en ligne`);
  }
  return [...new Set(e)];
}
