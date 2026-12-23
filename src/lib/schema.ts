import { z } from 'zod';

const jour = z.union([z.string(), z.date()]).transform((d) => (d instanceof Date ? d.toISOString().slice(0, 10) : d));
const refs = z.array(z.string()).min(1, 'au moins une source');
const refsLibres = z.array(z.string()).default([]);
const editorial = { statut: z.enum(['brouillon', 'a_relire', 'publie']), relecteur: z.object({ nom: z.string(), date: jour }).nullable() };

export const Source = z.object({
  id: z.string(), titre: z.string(), editeur: z.string(),
  type: z.enum(['institution', 'parti', 'vote', 'statistique', 'academique', 'recherche', 'association', 'presse', 'editorial', 'entreprise', 'encyclopedie']),
  url: z.url(), publie_le: jour.nullable(), consulte_le: jour,
  lecture: z.enum(['original', 'extrait']), page: z.string().optional(), limites: z.string().optional(),
}).strict();

export const Parti = z.object({ id: z.string(), nom: z.string(), sigle: z.string(), couleur: z.string(), groupe: z.string(), lien: z.string() }).strict();

export const Groupes = z.object({
  date: jour, sources: refs, total: z.number(), limites: z.string(),
  groupes: z.array(z.object({ id: z.string(), nom: z.string(), court: z.string(), sieges: z.number().int().positive(), couleur: z.string(), horsGroupe: z.boolean().default(false) }).strict()),
});

export const Sujet = z.object({ id: z.string(), nom: z.string(), icone: z.string(), teinte: z.string(), pret: z.boolean(), prochain: z.boolean().default(false) }).strict();

export const Position = z.discriminatedUnion('etat', [
  z.object({ parti: z.string(), question: z.string(), etat: z.literal('aucune') }).strict(),
  z.object({
    parti: z.string(), question: z.string(), etat: z.enum(['intention', 'mesure']),
    origine: z.enum(['parti', 'groupe', 'campagne', 'travail', 'elu', 'presse']),
    resume: z.string().max(80), detail: z.string(),
    indices: z.array(z.enum(['chiffre', 'calendrier', 'financement'])),
    variations: z.string().optional(), sources: refs,
    historique: z.array(z.object({ date: jour, resume: z.string(), sources: refs })).optional(),
  }).strict(),
]);

const Argument = z.object({ qui: z.string(), texte: z.string(), sources: refs }).strict();
const Affirmation = z.object({ texte: z.string(), sources: refs }).strict();
const Part = z.object({ nom: z.string(), part: z.number(), couleur: z.string() }).strict();

export const Theme = z.object({
  id: z.string(), titre: z.string(), ...editorial, modifie_le: jour,
  dix_secondes: z.string(), dix_secondes_sources: refs,
  pourquoi: z.array(z.object({ titre: z.string(), texte: z.string() })),
  mix: z.object({
    titre: z.string(), total: z.number(), unite: z.string(), annee: z.number(), perimetre: z.string(), sources: refs, limites: z.string(),
    filieres: z.array(z.object({ id: z.string(), nom: z.string(), valeur: z.number(), couleur: z.string(), calcule: z.boolean().default(false) }).strict()),
    final: z.object({ titre: z.string(), annee: z.number(), perimetre: z.string(), sources: refs, parts: z.array(Part) }),
  }),
  faits: z.array(z.object({ id: z.string(), chiffre: z.string(), titre: z.string(), texte: z.string(), sources: refs }).strict()),
  frise: z.array(z.object({ date: z.string(), titre: z.string(), texte: z.string(), sources: refs }).strict()),
  questions: z.array(z.object({ id: z.string(), court: z.string(), question: z.string() }).strict()),
  positions: z.array(Position),
  commun: z.object({ sources: refs, gauche: z.object({ titre: z.string(), seuls: z.array(z.string()) }), droite: z.object({ titre: z.string(), seuls: z.array(z.string()) }), deux: z.array(z.string()), note: z.string() }),
  debats: z.array(z.object({
    id: z.string(), titre: z.string(), objectif: z.string(), pour: z.array(Argument).min(1), contre: z.array(Argument).min(1),
    etabli: z.array(Affirmation), incertain: z.array(z.string()).min(1), conditions: z.array(z.string()),
  }).strict()),
  ailleurs: z.object({ pays: z.string(), quand: z.string(), fait: z.string(), chiffres: z.array(z.object({ nom: z.string(), part: z.number(), sources: refs })), texte: z.string(), sources: refs, prudence: z.string(), conteste: z.string(), conteste_sources: refs }),
  qui_decide: z.array(z.object({ titre: z.string(), texte: z.string(), sources: refs })),
  idees_recues: z.array(z.object({ dit: z.string(), reponse: z.string(), sources: refs })),
  bonnes_questions: z.array(z.string()), termes: z.array(z.string()),
}).strict();

export const Terme = z.object({ id: z.string(), mot: z.string(), def: z.string(), exemple: z.string(), theme: z.string() }).strict();
export const Actu = z.object({
  id: z.string(), date: jour, titre: z.string(), ...editorial, resume: z.string(), sources: refs, passe: z.string(), pourquoi: z.string(), concerne: z.string(),
  debat: z.string(), confirme: z.array(z.string()), incertain: z.array(z.string()), suite: z.string(), theme: z.string(),
}).strict();
export const Manche = z.object({ phrase: z.string(), type: z.enum(['fait', 'position', 'opinion', 'analyse', 'hypothese', 'incertitude']), explication: z.string(), sources: refsLibres }).strict();
export const Entree = z.object({ titre: z.string(), vers: z.string(), mots: z.string() }).strict();
export const Correction = z.object({ date: jour, type: z.enum(['creation', 'mise-a-jour', 'correction']), texte: z.string() }).strict();
