// « Mon dossier » vit uniquement dans le navigateur. Rien n'est envoyé.
export type Note = { id: string; texte: string; sources: string[]; note: string };
const CLE = 'politiquoi.dossier';
export function lire(): Note[] {
  try { const v = JSON.parse(localStorage.getItem(CLE) ?? '[]'); return Array.isArray(v) ? v : []; } catch { return []; }
}
export function ecrire(n: Note[]): boolean {
  try { localStorage.setItem(CLE, JSON.stringify(n)); return true; } catch { return false; }
}
