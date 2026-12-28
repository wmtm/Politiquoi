// Les règles éditoriales que la machine peut vérifier. Elles bloquent la construction du site.
import type * as C from './contenu.ts';

type Contenu = Pick<typeof C, 'sources' | 'partis' | 'fiches' | 'personnes' | 'chiffres' | 'annonces' | 'hemicycle' | 'sujets' | 'dico' | 'actus' | 'manches' | 'themes' | 'lecon' | 'debat' | 'profils' | 'calendrier' | 'declics' | 'vraiFaux' | 'tousDossiers' | 'toutesInitiatives' | 'problemes' | 'participation'>;

function refsDans(v: unknown, chemin = ''): { chemin: string; id: string }[] {
  if (Array.isArray(v)) return v.flatMap((x, i) => refsDans(x, `${chemin}[${i}]`));
  if (v && typeof v === 'object')
    return Object.entries(v).flatMap(([k, x]) =>
      /sources$/.test(k) && Array.isArray(x) ? x.map((id) => ({ chemin: `${chemin}.${k}`, id: String(id) })) : refsDans(x, `${chemin}.${k}`));
  return [];
}

export function sansSource(c: Pick<Contenu, 'debat' | 'profils' | 'declics'>): string[] {
  return [
    ...c.debat.iceberg.filter((x) => !x.sources.length).map((x) => `iceberg « ${x.titre} »`),
    ...c.debat.chemins.flatMap((x) => x.etapes.filter((y) => !y.sources.length).map((y) => `papillon « ${y.titre} »`)),
    ...c.debat.arguments.filter((x) => !x.sources.length).map((x) => `argument « ${x.titre} »`),
    ...c.profils.profils.filter((x) => !x.sources.length).map((x) => `profil ${x.role}`),
    ...c.declics.declics.filter((x) => !x.sources.length && !x.calcul).map((x) => `déclic ${x.id}`),
  ];
}

export function verifier(c: Contenu, pub = false): string[] {
  const e: string[] = [];
  const parId = new Map(c.sources.map((s) => [s.id, s]));
  if (parId.size !== c.sources.length) e.push('sources : identifiant en double');

  const zones = { groupes: c.hemicycle, actu: c.actus, jeu: c.manches, themes: c.themes, fiches: c.fiches, personnes: c.personnes, chiffres: c.chiffres, annonces: c.annonces, lecon: c.lecon, debat: c.debat, profils: c.profils, dates: c.calendrier, declics: c.declics, vraiFaux: c.vraiFaux, dossiers: c.tousDossiers, initiatives: c.toutesInitiatives, problemes: c.problemes, participation: c.participation };
  for (const [nom, zone] of Object.entries(zones))
    for (const r of refsDans(zone, nom)) if (!parId.has(r.id)) e.push(`${r.chemin} : source inconnue « ${r.id} »`);

  const sieges = c.hemicycle.groupes.reduce((n, g) => n + g.sieges, 0);
  if (sieges !== c.hemicycle.total) e.push(`groupes : ${sieges} sièges au lieu de ${c.hemicycle.total}`);

  if (c.fiches.fiches.map((f) => f.parti).sort().join() !== c.partis.map((p) => p.id).sort().join()) e.push('fiches : il faut exactement une fiche par parti');

  // Règle de sélection : les huit plus grands groupes, ni plus ni moins.
  const huit = c.hemicycle.groupes.filter((g) => !g.horsGroupe).sort((a, b) => b.sieges - a.sieges).slice(0, 8).map((g) => g.id).sort();
  if (huit.join() !== c.partis.map((p) => p.groupe).sort().join()) e.push('partis : la sélection ne correspond plus aux huit plus grands groupes');

  // Égalité de traitement sur le débat : une fiche par parti, ni plus ni moins.
  for (const p of c.partis) if (c.debat.positions.filter((x) => x.parti === p.id).length !== 1) e.push(`debat : il faut exactement une position pour ${p.id}`);
  if (c.debat.positions.length !== c.partis.length) e.push('debat : une position ne correspond à aucun parti suivi');
  for (const s of c.annonces.sujets) for (const p of c.partis) if (c.annonces.positions.filter((x) => x.parti === p.id && x.sujet === s.id).length !== 1) e.push(`positions : il faut exactement une entrée ${s.id} pour ${p.id}`);
  if (c.annonces.positions.length !== c.partis.length * c.annonces.sujets.length) e.push('positions : entrée orpheline');

  // Les liens entre débats et initiatives doivent mener quelque part.
  for (const d of c.tousDossiers) for (const i of d.initiatives) if (!c.toutesInitiatives.some((x) => x.id === i)) e.push(`${d.id} : initiative inconnue « ${i} »`);
  for (const i of c.toutesInitiatives) {
    for (const d of i.debats) if (!c.tousDossiers.some((x) => x.id === d)) e.push(`${i.id} : débat inconnu « ${d} »`);
    for (const x of i.liens) if (!parId.has(x.source)) e.push(`${i.id} : source inconnue « ${x.source} »`);
  }
  for (const d of c.tousDossiers) for (const p of d.parties) if (p.type === 'partis' && !c.annonces.sujets.some((x) => x.id === p.sujet)) e.push(`${d.id} : sujet inconnu « ${p.sujet} »`);

  for (const p of c.problemes) {
    if (p.dossier && !c.tousDossiers.some((x) => x.id === p.dossier)) e.push(`${p.id} : débat inconnu « ${p.dossier} »`);
    if (p.sujet && !c.annonces.sujets.some((x) => x.id === p.sujet)) e.push(`${p.id} : sujet inconnu « ${p.sujet} »`);
    for (const i of p.initiatives) if (!c.toutesInitiatives.some((x) => x.id === i)) e.push(`${p.id} : initiative inconnue « ${i} »`);
  }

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

  // Les textes d'exemple (sans source) sont signalés à l'écran et ne partent jamais en public.
  const exemples = sansSource(c);
  if (exemples.length && pub) e.push(`${exemples.length} texte(s) d'exemple sans source : ${exemples.join(', ')}`);

  const blocs = [['lecon', c.lecon], ['debat', c.debat], ['profils', c.profils], ['dates', c.calendrier], ['declics', c.declics], ['vrai-faux', c.vraiFaux]] as const;
  for (const x of [...c.themes, ...c.actus, ...c.tousDossiers, ...c.toutesInitiatives, ...blocs.map(([id, b]) => ({ ...b, id }))]) {
    if (x.statut === 'publie') {
      if (!x.relecteur) e.push(`${x.id} : « publie » sans relecteur`);
      for (const r of refsDans(x, x.id)) if (parId.get(r.id)?.lecture !== 'original') e.push(`${r.chemin} : « ${r.id} » n'a pas été lue dans l'original`);
    } else if (pub) e.push(`${x.id} : statut « ${x.statut} », impossible à mettre en ligne`);
  }
  return [...new Set(e)];
}
