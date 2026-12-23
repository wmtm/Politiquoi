export const l = (chemin = '') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + chemin;

const mois = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
/** « 2026-12-10 » → « 10 décembre 2026 ». Accepte aussi une année ou un mois seul. */
export function dateFr(d: string | null) {
  if (!d) return 'date à confirmer';
  const [a, m, j] = d.split('-').map(Number);
  return [j && (j === 1 ? '1er' : j), m && mois[m - 1], a].filter(Boolean).join(' ');
}

export const TYPES = {
  fait: { nom: 'Fait', aide: 'Vérifiable, daté, sourcé.' },
  position: { nom: 'Position', aide: "Ce qu'un parti défend officiellement." },
  opinion: { nom: 'Opinion', aide: "Le jugement de quelqu'un, attribué." },
  analyse: { nom: 'Analyse', aide: 'Un raisonnement construit à partir de données.' },
  hypothese: { nom: 'Hypothèse', aide: 'Un scénario : « et si… ».' },
  incertitude: { nom: 'Incertitude', aide: "Ce qu'on ne sait pas encore." },
} as const;
export type TypeInfo = keyof typeof TYPES;

export const TYPES_SOURCE: Record<string, string> = {
  institution: 'Document institutionnel', parti: 'Parti ou campagne', vote: 'Vote parlementaire', statistique: 'Statistique publique',
  academique: 'Recherche universitaire', recherche: 'Étude prospective', association: 'Association ou société savante', presse: 'Presse',
  editorial: 'Éditorial', entreprise: 'Entreprise', encyclopedie: 'Encyclopédie collaborative',
};
export const ORIGINES: Record<string, string> = {
  parti: 'Document du parti', groupe: 'Groupe parlementaire', campagne: 'Document de campagne du candidat', travail: 'Document de travail, non définitif', elu: "Propos d'un élu", presse: 'Rapporté par la presse',
};
export const INDICES = { chiffre: 'Objectif chiffré', calendrier: 'Calendrier', financement: 'Financement' } as const;
