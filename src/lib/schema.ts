import { z } from 'zod';

const jour = z.union([z.string(), z.date()]).transform((d) => (d instanceof Date ? d.toISOString().slice(0, 10) : d));
const refs = z.array(z.string()).min(1, 'au moins une source');
const refsLibres = z.array(z.string()).default([]);
const editorial = { statut: z.enum(['brouillon', 'a_relire', 'publie']), relecteur: z.object({ nom: z.string(), date: jour }).nullable() };

export const Source = z.object({
  id: z.string(), titre: z.string(), editeur: z.string(),
  type: z.enum(['institution', 'parti', 'vote', 'statistique', 'academique', 'recherche', 'association', 'presse', 'editorial', 'entreprise', 'encyclopedie']),
  url: z.url(), publie_le: jour.nullable(), consulte_le: jour,
  lecture: z.enum(['original', 'extrait']), page: z.string().optional(), limites: z.string().optional(), citation: z.string().optional(),
}).strict();

export const Parti = z.object({ id: z.string(), nom: z.string(), sigle: z.string(), couleur: z.string(), groupe: z.string(), lien: z.string() }).strict();

export const Groupes = z.object({
  date: jour, sources: refs, total: z.number(), limites: z.string(),
  groupes: z.array(z.object({ id: z.string(), nom: z.string(), court: z.string(), sieges: z.number().int().positive(), couleur: z.string(), horsGroupe: z.boolean().default(false) }).strict()),
});

export const Fiches = z.object({ ...editorial, verifie_le: jour, fiches: z.array(z.object({
  parti: z.string(), fondation: z.string(), fondateur: z.string().nullable(), anciens_noms: z.string().nullable(), site: z.url().nullable(),
  chronologie: z.array(z.object({ date: z.string(), texte: z.string(), sources: refs }).strict()).min(1), positionnement: z.string(), idees: z.string(), origine: z.string(), identite_sources: refs,
  direction: z.object({ nom: z.string(), role: z.string() }).strict(), president_groupe: z.string(), candidat: z.string().nullable(), figures_sources: refs,
  suivi: z.array(z.object({ sujet: z.string(), etape: z.enum(['propose', 'vote', 'adopte', 'applique']), texte: z.string(), sources: refs }).strict()).default([]),
  vote_simplification: z.object({ pour: z.number().int(), contre: z.number().int(), abstention: z.number().int() }).strict(), vote_sources: refs,
}).strict()) }).strict();

export const Personnes = z.object({ ...editorial, verifie_le: jour, personnes: z.array(z.object({ id: z.string(), nom: z.string(), parti: z.string(), roles: z.array(z.string()).min(1), sources: refs }).strict()) }).strict();
export const Chiffres = z.object({ ...editorial, verifie_le: jour, chiffres: z.array(z.object({ id: z.string(), valeur: z.string(), nom: z.string(), periode: z.string(), mesure: z.string(), compte: z.string(), limite: z.string(), sources: refs }).strict()) }).strict();

const base = { parti: z.string(), sujet: z.string() };
export const Positions = z.object({ ...editorial, verifie_le: jour, sujets: z.array(z.object({ id: z.string(), court: z.string(), question: z.string() }).strict()), positions: z.array(z.discriminatedUnion('etat', [
  z.object({ ...base, etat: z.literal('aucune'), detail: z.string(), sources: refs.optional() }).strict(),
  z.object({ ...base, etat: z.literal('position'), origine: z.enum(['parti', 'groupe', 'campagne', 'travail', 'elu', 'presse']), date: z.string(), resume: z.string(), detail: z.string(), objectif: z.string().optional(), calendrier: z.string().optional(), financement: z.string().optional(), sources: refs }).strict(),
])) }).strict();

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
  id: z.string(), date: jour, titre: z.string(), question: z.string(), dessin: z.string(), ...editorial, resume: z.string(), sources: refs, passe: z.string(), pourquoi: z.string(), concerne: z.string(),
  debat: z.string(), confirme: z.array(z.string()), incertain: z.array(z.string()), suite: z.string(), theme: z.string().optional(),
}).strict();
export const Manche = z.object({ phrase: z.string(), type: z.enum(['fait', 'position', 'opinion', 'analyse', 'hypothese', 'incertitude']), explication: z.string(), sources: refsLibres }).strict();
export const Entree = z.object({ titre: z.string(), vers: z.string(), mots: z.string() }).strict();
export const Correction = z.object({ date: jour, type: z.enum(['creation', 'mise-a-jour', 'correction']), texte: z.string() }).strict();

const teinte = z.enum(['lavande', 'menthe', 'peche', 'jaune', 'rose', 'bleu']).or(z.enum(['lav', 'sauge', 'abri', 'miel', 'brume']));
const look = z.object({ peau: z.string(), haut: z.string(), tif: z.string(), coupe: z.enum(['court', 'long', 'chignon', 'boucles', 'voile', 'chauve']).default('court'), rire: z.number().optional() }).strict();

export const Lecon = z.object({
  id: z.string(), ...editorial, essentiel: z.string(), comprendre: z.string(), comprendre_sources: refs, creuser: z.string(), creuser_sources: refs, autrement: z.array(z.string()).min(1),
  axes: z.array(z.object({ nom: z.string(), choix: z.tuple([z.string(), z.string()]) }).strict()),
  personnages: z.array(z.object({ nom: z.string(), positions: z.array(z.number()), look, phrase: z.string() }).strict()),
  questions: z.array(z.object({ question: z.string(), reponses: z.array(z.string()), bonne: z.number(), explication: z.string() }).strict()),
}).strict();
const PrisePosition = z.discriminatedUnion('etat', [
  z.object({ parti: z.string(), etat: z.literal('aucune'), detail: z.string() }).strict(),
  z.object({ parti: z.string(), etat: z.literal('position'), origine: z.enum(['parti', 'groupe', 'campagne', 'travail', 'elu', 'presse']), resume: z.string().max(80), detail: z.string(), variations: z.string().optional(), sources: refs }).strict(),
]);
export const Debat = z.object({
  positions_contexte: z.string(), positions_contexte_sources: refs, positions: z.array(PrisePosition),
  id: z.string(), titre: z.string(), ...editorial, maj: jour,
  iceberg: z.array(z.object({ titre: z.string(), type: z.string(), texte: z.string(), appui: z.string().optional(), sources: refsLibres }).strict()),
  chemins: z.array(z.object({ nom: z.string(), teinte, etapes: z.array(z.object({ titre: z.string(), nature: z.enum(['calcul', 'observe', 'etude', 'avis', 'hypothese']), pourquoi: z.string(), change: z.string(), appui: z.string(), sources: refsLibres }).strict()) }).strict()).length(4),
  arguments: z.array(z.object({ titre: z.string(), teinte, idee: z.string(), appui: z.string(), reponse: z.string(), sources: refsLibres }).strict()),
}).strict();
export const Profils = z.object({ ...editorial, profils: z.array(z.object({ role: z.string(), nom: z.string(), look, direct: z.string(), ensuite: z.string(), depend: z.string(), appui: z.string(), sources: refsLibres }).strict()) }).strict();
export const Dates = z.object({ ...editorial, dates: z.array(z.object({ date: jour, titre: z.string(), confirmee: z.boolean(), passe: z.string(), enjeu: z.string(), sources: refs }).strict()) }).strict();
export const Declics = z.object({ ...editorial, declics: z.array(z.object({ id: z.string(), etiquette: z.string(), titre: z.string(), texte: z.string(), nuance: z.string(), sources: refsLibres, dessin: z.string(), teinte, calcul: z.boolean() }).strict()) }).strict();
export const VraiFaux = z.object({ ...editorial, manches: z.array(z.object({ phrase: z.string(), reponse: z.enum(['Vrai', 'Faux', 'Ça dépend']), explication: z.string(), sources: refs }).strict()) }).strict();

// Dossiers de débat et fiches d'initiatives : une suite de « parties » réutilisables.
export const CLASSES = { fait: 'Fait vérifié', statistique: 'Statistique officielle', etude: 'Résultat d’une étude', position: 'Position documentée', opinion: 'Opinion attribuée', declare: 'Résultat déclaré', evalue: 'Impact évalué indépendamment', mecanisme: 'Mécanisme possible', hypothese: 'Hypothèse', contraste: 'Résultats contrastés', question: 'Question ouverte' } as const;
const classe = z.enum(Object.keys(CLASSES) as [keyof typeof CLASSES, ...(keyof typeof CLASSES)[]]);
const tete = { id: z.string(), titre: z.string(), court: z.string().optional(), fond: z.string().default('') };
const Partie = z.discriminatedUnion('type', [
  z.object({ ...tete, type: z.literal('texte'), replie: z.boolean().default(false), blocs: z.array(z.object({ titre: z.string(), texte: z.array(z.string()).min(1), sources: refs, classe: classe.optional() }).strict()).min(1) }).strict(),
  z.object({ ...tete, type: z.literal('chiffres'), chiffres: z.array(z.object({ valeur: z.string(), quoi: z.string(), pourquoi: z.string(), meta: z.string(), sources: refs, classe }).strict()).min(3).max(6) }).strict(),
  z.object({ ...tete, type: z.literal('frise'), etapes: z.array(z.object({ date: z.string(), texte: z.string(), sources: refs }).strict()).min(1) }).strict(),
  z.object({ ...tete, type: z.literal('etapes'), etapes: z.array(z.object({ titre: z.string(), texte: z.string(), sources: refs }).strict()).min(1) }).strict(),
  z.object({ ...tete, type: z.literal('arguments'), camps: z.tuple([z.string(), z.string()]), arguments: z.array(z.object({ camp: z.union([z.literal(0), z.literal(1)]), titre: z.string(), nature: z.string(), raison: z.string(), preuve: z.string(), limite: z.string(), contre: z.string(), sources: refs }).strict()).min(2) }).strict(),
  z.object({ ...tete, type: z.literal('personnes'), personnes: z.array(z.object({ qui: z.string(), situation: z.string(), change: z.string(), sources: refs }).strict()).min(1) }).strict(),
  z.object({ ...tete, type: z.literal('partis'), sujet: z.string() }).strict(),
  z.object({ ...tete, type: z.literal('simulateur-retraite'), sources: refs, annees: z.array(z.object({ annee: z.number(), age: z.string(), pension: z.string(), prelevement: z.string() }).strict()).min(1), repere: z.object({ cotisants: z.number(), pension: z.number() }).strict() }).strict(),
  z.object({ ...tete, type: z.literal('image-cotisants'), avant: z.object({ annee: z.string(), valeur: z.number() }).strict(), apres: z.object({ annee: z.string(), valeur: z.number() }).strict(), note: z.string(), sources: refs }).strict(),
  z.object({ ...tete, type: z.literal('carte-medias'), intro: z.string(), groupes: z.array(z.object({ id: z.string(), nom: z.string(), famille: z.string(), lien: z.string(), medias: z.array(z.object({ nom: z.string(), genre: z.string() }).strict()).min(1), au: z.string(), sources: refs }).strict()).min(1) }).strict(),
  z.object({ ...tete, type: z.literal('resultats'), resultats: z.array(z.object({ classe, valeur: z.string(), quoi: z.string(), sources: refs }).strict()).min(1) }).strict(),
]);
export type PartieT = z.infer<typeof Partie>;
// public : false = le texte reste hors du site en ligne tant qu'il n'a pas été lu.
const fiche = { id: z.string(), titre: z.string(), ...editorial, maj: jour, public: z.boolean(), parties: z.array(Partie).min(1) };
export const Dossier = z.object({ ...fiche, question: z.string(), initiatives: z.array(z.string()), pont: z.string(), accueil: z.object({ valeur: z.string(), quoi: z.string(), mecanisme: z.string(), argument: z.string(), apero: z.string(), sources: refs }).strict() }).strict();
export const Initiative = z.object({ ...fiche, accroche: z.string(), domaine: z.string(), portee: z.string(), dessin: z.string(), debats: z.array(z.string()), climat: z.boolean().default(false), accueil: z.object({ histoire: z.string(), valeur: z.string(), quoi: z.string(), sources: refs }).strict(), liens: z.array(z.object({ nom: z.string(), source: z.string() }).strict()).min(1) }).strict();

const avecSources = z.object({ texte: z.string(), sources: refs, classe: classe.optional() }).strict();
export const Problemes = z.array(z.object({ id: z.string(), titre: z.string(), accroche: z.string(), dossier: z.string().nullable(), sujet: z.string().nullable(), lien: z.string().optional(), chiffres: z.array(avecSources).min(1), politiques: z.array(avecSources), initiatives: z.array(z.string()).min(1), restent: z.array(avecSources).min(1) }).strict());
// Une forme de participation sans source reste affichée comme « cadre à documenter » : elle n'affirme rien de juridique.
export const Participation = z.array(z.object({ id: z.string(), nom: z.string(), quoi: z.string(), comment: z.string(), limite: z.string(), sources: z.array(z.string()) }).strict());
export const Exercices = z.array(z.object({ texte: z.string(), reponse: z.enum(['info', 'commentaire', 'editorial', 'publicite']), pourquoi: z.string() }).strict());
