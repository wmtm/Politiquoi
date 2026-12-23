import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as contenu from '../src/lib/contenu.ts';
import { sansSource, verifier } from '../src/lib/regles.ts';
import { chercher, termes } from '../src/scripts/chercher.ts';
import { hemicycle, interrogation } from '../src/lib/points.ts';

const copie = () => structuredClone({ ...contenu }) as typeof contenu;

test('le contenu livré respecte les règles', () => assert.deepEqual(verifier(contenu), []));
test('un brouillon ne peut pas partir en version publique', () => assert.ok(verifier(contenu, true).length > 0));
test('« publie » exige un relecteur et des originaux lus', () => {
  const c = copie(); c.themes[0]!.statut = 'publie';
  c.sources.find((s) => s.id === c.themes[0]!.faits[0]!.sources[0])!.lecture = 'extrait';
  const e = verifier(c).join('\n');
  assert.match(e, /sans relecteur/); assert.match(e, /pas été lue dans l'original/);
});
test('une source inconnue est refusée', () => {
  const c = copie(); c.themes[0]!.faits[0]!.sources = ['nexiste-pas'];
  assert.match(verifier(c).join(), /source inconnue/);
});
test('aucun parti ne peut être oublié', () => {
  const c = copie(); c.themes[0]!.positions.pop();
  assert.match(verifier(c).join(), /horizons × argent/);
});
test('la sélection suit les huit plus grands groupes', () => {
  const c = copie(); const g = (id: string) => c.hemicycle.groupes.find((x) => x.id === id)!;
  g('hor').sieges -= 20; g('gdr').sieges += 20;
  assert.match(verifier(c).join(), /huit plus grands/);
});
test('577 points dans chaque forme', () => {
  assert.equal(hemicycle().length, 577); assert.equal(interrogation().length, 577);
});
test('la recherche comprend les questions ordinaires', () => {
  const premier = (q: string) => chercher(q, contenu.recherche)[0]?.titre ?? '';
  assert.match(premier('Pourquoi l’électricité coûte cher ?'), /électricité/);
  assert.match(premier('eoliene'), /éolien/);
  assert.match(premier("Quelles sont les différences entre la gauche et la droite ?"), /différence/);
  assert.deepEqual(chercher('qui est ce que', contenu.recherche), []);
  assert.deepEqual(termes("C'est quoi le 49.3 ?"), ['49', '3']);
});
test('les textes d’exemple sont signalés et bloquent la version publique', () => {
  assert.deepEqual(sansSource(contenu), []);
  const c = copie(); c.profils.profils[0]!.sources = [];
  assert.equal(sansSource(c).length, 1);
  assert.match(verifier(c, true).join('\n'), /texte\(s\) d'exemple sans source/);
});
test('le débat donne une fiche à chacun des huit partis', () => {
  const c = copie(); c.debat.positions.pop();
  assert.match(verifier(c).join('\n'), /exactement une position pour/);
});
test('les nouveaux contenus sont soumis aux mêmes règles', () => {
  const c = copie(); c.lecon.statut = 'publie';
  assert.match(verifier(c).join('\n'), /lecon : « publie » sans relecteur/);
});
