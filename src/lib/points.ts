// Les 577 points : une seule matière, plusieurs formes. Repère commun 1000 × 560.
export type P = { x: number; y: number };
export const L = 1000, H = 560;

/** 577 sièges en arcs, triés de gauche à droite pour que chaque groupe forme une part. */
export function hemicycle(n = 577, rangs = 13): P[] {
  const r0 = 190, r1 = 485, rayons = Array.from({ length: rangs }, (_, i) => r0 + ((r1 - r0) * i) / (rangs - 1));
  const somme = rayons.reduce((a, b) => a + b, 0);
  const parRang = rayons.map((r) => Math.round((n * r) / somme));
  parRang[rangs - 1]! += n - parRang.reduce((a, b) => a + b, 0);
  return rayons
    .flatMap((r, i) => Array.from({ length: parRang[i]! }, (_, k) => ({ t: k / (parRang[i]! - 1), r })))
    .sort((a, b) => a.t - b.t || a.r - b.r)
    .map(({ t, r }) => ({ x: L / 2 - r * Math.cos(Math.PI * t), y: 525 - r * Math.sin(Math.PI * t) }));
}

/** Le point d'interrogation de la marque, rempli d'exactement n points. */
export function interrogation(n = 577, cx = L / 2): P[] {
  const trace: P[] = [];
  for (let a = -200; a <= 62; a += 3) trace.push({ x: cx + 128 * Math.cos((a * Math.PI) / 180), y: 178 + 128 * Math.sin((a * Math.PI) / 180) });
  for (let t = 0; t <= 1; t += 0.05) trace.push({ x: cx + 60 - 60 * Math.sin((t * Math.PI) / 2), y: 291 + 92 * t });
  const boule = { x: cx, y: 498 }, dist = (p: P) => Math.min(...trace.map((q) => Math.hypot(p.x - q.x, p.y - q.y))) / 46;
  const dedans = (pas: number) => {
    const pts: (P & { d: number })[] = [];
    for (let j = 0, y = 0; y < H; j++, y += pas * 0.866)
      for (let x = cx - 200 + (j % 2 ? pas / 2 : 0); x < cx + 200; x += pas) {
        const d = Math.min(dist({ x, y }), Math.hypot(x - boule.x, y - boule.y) / 52);
        if (d <= 1) pts.push({ x, y, d });
      }
    return pts;
  };
  let pas = 24;
  while (dedans(pas).length < n) pas -= 0.05;
  return dedans(pas).sort((a, b) => a.d - b.d).slice(0, n).sort((a, b) => a.x - b.x || a.y - b.y).map(({ x, y }) => ({ x, y }));
}
