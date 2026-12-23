import { ecrire, lire } from './dossier.ts';

type Fiche = { t: string; e: string; y: string; u: string; p: string; c: string; o: boolean; g?: string; m?: string; q?: string };
const donnees: { sources: Record<string, Fiche>; mots: Record<string, { t: string; d: string; x: string }> } = JSON.parse(document.getElementById('donnees')!.textContent!);
const racine = document.documentElement.dataset.racine!;
const panneau = document.getElementById('panneau') as HTMLDialogElement, titre = document.getElementById('panneau-titre')!, corps = panneau.querySelector('[data-corps]')!;

function el<K extends keyof HTMLElementTagNameMap>(tag: K, texte = '', classe = '') {
  const e = document.createElement(tag);
  if (texte) e.textContent = texte;
  if (classe) e.className = classe;
  return e;
}
function fiche(s: Fiche) {
  const a = el('article', '', 'fiche'), dl = el('dl');
  const lignes: [string, string | undefined][] = [['Qui parle ?', s.e], ['Type', s.y], ['Publié le', s.p], ['Consulté le', s.c], ['Passage', s.g], ['Ce que cette source ne permet pas de dire', s.m]];
  for (const [k, v] of lignes) if (v) dl.append(el('dt', k), el('dd', v));
  const lien = el('a', 'Ouvrir le document');
  lien.href = s.u; lien.target = '_blank'; lien.rel = 'noopener';
  a.append(el('h3', s.t), ...(s.q ? [el('p', `« ${s.q} »`, 'claim')] : []), dl, el('p', s.o ? "Vérifié dans l'original" : "Repéré via un extrait, original à relire", s.o ? 'lecture ok' : 'lecture'), lien);
  return a;
}
document.addEventListener('click', (ev) => {
  const cible = ev.target as HTMLElement;
  if (ev.metaKey || ev.ctrlKey) return;
  const src = cible.closest<HTMLElement>('[data-src]'), mot = cible.closest<HTMLElement>('[data-mot]'), garder = cible.closest<HTMLButtonElement>('[data-garder]');
  if (src) {
    ev.preventDefault();
    titre.textContent = 'Remonte à la source';
    const methode = el('a', 'Une source ne suffit pas toujours. Comment on juge ?'); methode.href = `${racine}methode/`;
    const c = src.dataset.claim;
    corps.replaceChildren(...(c ? [el('p', c, 'claim')] : []), ...src.dataset.src!.split(',').map((id) => fiche(donnees.sources[id]!)), el('p', 'Relecture humaine : pas encore faite.', 'petit doux'), methode);
    panneau.showModal(); panneau.scrollTop = 0;
  } else if (mot) {
    const d = donnees.mots[mot.dataset.mot!];
    if (!d) return;
    ev.preventDefault();
    titre.textContent = d.t;
    const plus = el('a', 'Voir dans le dico'); plus.href = `${racine}dico/#${mot.dataset.mot}`;
    const p = el('p', d.d, 'intro'); p.style.marginTop = '18px';
    corps.replaceChildren(p, el('p', d.x, 'claim'), el('p'), plus);
    panneau.showModal();
  } else if (garder) {
    const id = garder.dataset.garder!, tout = lire(), deja = tout.some((n) => n.id === id);
    const ok = ecrire(deja ? tout.filter((n) => n.id !== id) : [...tout, { id, texte: garder.dataset.texte!, sources: garder.dataset.sources!.split(',').filter(Boolean), note: '' }]);
    if (ok) { marquer(); if (!deja) dire('Un déclic de plus !'); } else garder.textContent = 'Stockage bloqué par ton navigateur';
  } else if (cible === panneau || cible.closest('[data-fermer]')) panneau.close();
});
function marquer() {
  const ids = new Set(lire().map((n) => n.id));
  for (const b of document.querySelectorAll<HTMLButtonElement>('[data-garder]')) {
    const oui = ids.has(b.dataset.garder!);
    b.ariaPressed = String(oui); b.textContent = oui ? '💡 Gardé' : '💡 Garder';
  }
}
marquer();

function dire(texte: string) {
  const z = document.getElementById('dit')!;
  z.textContent = texte;
  setTimeout(() => { z.textContent = ''; }, 2600);
}

// Outils et réglages de lecture. Les réglages restent dans le navigateur.
type Reglages = { taille: number; calme: boolean };
const CLE = 'politiquoi.lecture';
function reglages(): Reglages {
  try { return { taille: 1, calme: false, ...JSON.parse(localStorage.getItem(CLE) ?? '{}') }; } catch { return { taille: 1, calme: false }; }
}
function appliquer(r: Reglages) {
  document.documentElement.style.setProperty('--z', String(r.taille));
  document.documentElement.classList.toggle('calme', r.calme);
  for (const b of panneau.querySelectorAll<HTMLButtonElement>('[data-taille]')) b.ariaPressed = String(Number(b.dataset.taille) === r.taille);
  for (const b of panneau.querySelectorAll<HTMLButtonElement>('[data-calme]')) b.ariaPressed = String(r.calme);
}
document.getElementById('bouton-outils')!.addEventListener('click', () => {
  titre.textContent = 'Mes outils';
  corps.replaceChildren((document.getElementById('outils') as HTMLTemplateElement).content.cloneNode(true));
  appliquer(reglages());
  panneau.showModal(); panneau.scrollTop = 0;
});
panneau.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-taille], [data-calme]');
  if (!b) return;
  const r = reglages();
  if (b.dataset.taille) r.taille = Number(b.dataset.taille); else r.calme = !r.calme;
  try { localStorage.setItem(CLE, JSON.stringify(r)); } catch { /* réglage valable sur cette page seulement */ }
  appliquer(r);
});
