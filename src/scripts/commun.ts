import { ecrire, lire } from './dossier.ts';

type Fiche = { t: string; e: string; y: string; u: string; p: string; c: string; o: boolean; g?: string; m?: string };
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
  const lignes: [string, string | undefined][] = [['Publié par', s.e], ['Type', s.y], ['Publié le', s.p], ['Consulté le', s.c], ['Passage', s.g], ['À savoir', s.m]];
  for (const [k, v] of lignes) if (v) dl.append(el('dt', k), el('dd', v));
  const lien = el('a', 'Ouvrir le document');
  lien.href = s.u; lien.target = '_blank'; lien.rel = 'noopener';
  a.append(el('h3', s.t), dl, el('p', s.o ? "Vérifié dans l'original" : "Repéré via un extrait, original à relire", s.o ? 'lecture ok' : 'lecture'), lien);
  return a;
}
document.addEventListener('click', (ev) => {
  const cible = ev.target as HTMLElement;
  if (ev.metaKey || ev.ctrlKey) return;
  const src = cible.closest<HTMLElement>('[data-src]'), mot = cible.closest<HTMLElement>('[data-mot]'), garder = cible.closest<HTMLButtonElement>('[data-garder]');
  if (src) {
    ev.preventDefault();
    titre.textContent = 'Remonte à la source';
    const c = src.dataset.claim;
    corps.replaceChildren(...(c ? [el('p', c, 'claim')] : []), ...src.dataset.src!.split(',').map((id) => fiche(donnees.sources[id]!)));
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
    if (ok) marquer(); else garder.textContent = 'Stockage bloqué par ton navigateur';
  } else if (cible === panneau || cible.closest('[data-fermer]')) panneau.close();
});
function marquer() {
  const ids = new Set(lire().map((n) => n.id));
  for (const b of document.querySelectorAll<HTMLButtonElement>('[data-garder]')) {
    const oui = ids.has(b.dataset.garder!);
    b.ariaPressed = String(oui); b.textContent = oui ? 'Dans ton dossier' : 'Garder';
  }
}
marquer();

const menu = document.querySelector<HTMLButtonElement>('.menu')!, nav = document.getElementById('nav')!;
menu.addEventListener('click', () => { menu.ariaExpanded = String(nav.classList.toggle('ouvert')); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('ouvert')) { nav.classList.remove('ouvert'); menu.ariaExpanded = 'false'; menu.focus(); } });
