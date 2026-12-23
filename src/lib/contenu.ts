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
