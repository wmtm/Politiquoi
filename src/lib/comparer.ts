import { hemicycle, partis } from './contenu.ts';
export const sieges = (groupe: string) => hemicycle.groupes.find((g) => g.id === groupe)!.sieges;
// Les majorités se calculent sur les sièges pourvus : les vacants ne comptent pas.
const pourvus = hemicycle.total - sieges('vacant');
export const SEUIL = Math.floor(pourvus / 2) + 1;
export const parti = (id: string) => partis.find((p) => p.id === id)!;
