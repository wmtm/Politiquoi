import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { z } from 'zod';
import * as S from './schema.ts';

const racine = join(process.cwd(), 'content');
function lire<T extends z.ZodType>(fichier: string, schema: T): z.infer<T> {
  const r = schema.safeParse(parse(readFileSync(join(racine, fichier), 'utf8')));
  if (!r.success) throw new Error(`content/${fichier}\n${z.prettifyError(r.error)}`);
  return r.data;
}

export const sources = lire('sources.yaml', z.array(S.Source));
export const partis = lire('partis.yaml', z.array(S.Parti));
export const hemicycle = lire('groupes.yaml', S.Groupes);
export const fiches = lire('fiches.yaml', S.Fiches);
export const personnes = lire('personnes.yaml', S.Personnes);
export const chiffres = lire('chiffres.yaml', S.Chiffres);
export const annonces = lire('positions.yaml', S.Positions);
export const sujets = lire('sujets.yaml', z.array(S.Sujet));
export const dico = lire('dico.yaml', z.array(S.Terme));
export const actus = lire('actu.yaml', z.array(S.Actu));
export const manches = lire('jeu-fait-opinion.yaml', z.array(S.Manche));
export const recherche = lire('recherche.yaml', z.array(S.Entree));
export const corrections = lire('corrections.yaml', z.array(S.Correction));
export const themes = readdirSync(join(racine, 'themes')).filter((f) => f.endsWith('.yaml')).map((f) => lire(`themes/${f}`, S.Theme));

export type Theme = (typeof themes)[number];
export type Position = Theme['positions'][number];
export type SourceT = (typeof sources)[number];
export const lecon = lire('lecon.yaml', S.Lecon);
export const debat = lire('debat-smic.yaml', S.Debat);
export const profils = lire('profils.yaml', S.Profils);
export const calendrier = lire('dates.yaml', S.Dates);
export const declics = lire('declics.yaml', S.Declics);
export const vraiFaux = lire('vrai-faux.yaml', S.VraiFaux);

// APERCU=1 construit aussi les textes qui attendent une première lecture.
const tout = process.env.APERCU === '1';
const dossier = <T extends z.ZodType<{ id: string; public: boolean }>>(nom: string, schema: T) => readdirSync(join(racine, nom)).filter((f) => f.endsWith('.yaml')).map((f) => lire(`${nom}/${f}`, schema));
export const tousDossiers = dossier('dossiers', S.Dossier) as z.infer<typeof S.Dossier>[];
export const toutesInitiatives = dossier('initiatives', S.Initiative) as z.infer<typeof S.Initiative>[];
const ordre = ['retraite-60', 'medias', 'logement-jeunes', 'acces-aux-soins', 'territoires-zero-chomeur', '1001mots', 'repair-cafe', 'solidarites-nouvelles-logement', 'energie-partagee', 'siel-bleu'];
const rang = (a: { id: string }, b: { id: string }) => ordre.indexOf(a.id) - ordre.indexOf(b.id);
export const dossiers = tousDossiers.filter((d) => d.public || tout).sort(rang);
export const initiatives = toutesInitiatives.filter((d) => d.public || tout).sort(rang);
export const problemes = lire('problemes.yaml', S.Problemes);
export const participation = lire('participation.yaml', S.Participation);
export const exercices = lire('exercices.yaml', S.Exercices);
