import { l } from './liens.ts';
/** [[id|mot]] devient un mot du dico, qui s'ouvre sans quitter la page. */
export const avecMots = (html: string) => html.replace(/\[\[([a-z0-9-]+)\|([^\]]+)\]\]/g, (_, id, mot) => `<a class="mot" href="${l(`dico/#${id}`)}" data-mot="${id}">${mot}</a>`);
/** Temps de lecture arrondi, à 200 mots par minute. */
export function duree(html: string) {
  const n = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return n < 150 ? `${Math.max(10, Math.round((n / 200) * 6) * 10)} s` : `${Math.round(n / 200)} min`;
}
