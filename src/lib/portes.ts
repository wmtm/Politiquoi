// Les cinq entrées du site. L'ordre et les noms se changent ici.
export const PORTES = [
  { id: 'comprendre', nom: 'Comprendre', court: 'Comprendre', teinte: 'f-jaune', dessin: 'zero', trace: 'M12 6.5C9 4.5 5.5 4.3 3 5v13.5c2.5-.7 6-.5 9 1.5 3-2 6.5-2.2 9-1.5V5c-2.5-.7-6-.5-9 1.5zM12 6.5V20' },
  { id: 'actu', nom: "L'actu", court: "L'actu", teinte: 'f-bleu', dessin: 'neuf', trace: 'M13 3 5 14h6l-1 7 8-11h-6z' },
  { id: 'partis', nom: 'Les partis', court: 'Partis', teinte: 'f-peche', dessin: 'compare', trace: 'M3 10 12 4l9 6M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18' },
  { id: 'debats', nom: 'Les débats', court: 'Débats', teinte: 'f-lavande', dessin: 'debat', trace: 'M4 5h16v11H11l-5 4v-4H4zM10 9c0-2.5 4-2.5 4 0 0 1.5-2 1.5-2 3' },
  { id: 'voter', nom: 'Avant de voter', court: 'Voter', teinte: 'f-menthe', dessin: 'gens', trace: 'M5 11h14v9H5zM9 11V4h6v7M11 7h2' },
] as const;
export type PorteId = (typeof PORTES)[number]['id'];
