// Les cinq entrées du site. L'ordre et les noms se changent ici.
export const PORTES = [
  { id: 'decouvre', nom: 'Je découvre', court: 'Découvre', teinte: 'f-jaune', dessin: 'zero', trace: 'M12 6.5C9 4.5 5.5 4.3 3 5v13.5c2.5-.7 6-.5 9 1.5 3-2 6.5-2.2 9-1.5V5c-2.5-.7-6-.5-9 1.5zM12 6.5V20' },
  { id: 'informe', nom: "Je m'informe", court: 'Informe', teinte: 'f-bleu', dessin: 'neuf', trace: 'M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z' },
  { id: 'questionne', nom: 'Je me questionne', court: 'Questionne', teinte: 'f-lavande', dessin: 'debat', trace: 'M4 5h16v11H11l-5 4v-4H4zM10 9c0-2.5 4-2.5 4 0 0 1.5-2 1.5-2 3' },
  { id: 'compare', nom: 'Je compare', court: 'Compare', teinte: 'f-peche', dessin: 'compare', trace: 'M8.5 5a5.5 5.5 0 1 0 0 14M15.5 5a5.5 5.5 0 1 1 0 14M12 3v18' },
  { id: 'joue', nom: 'Je joue', court: 'Joue', teinte: 'f-rose', dessin: 'de', trace: 'M5 5h14v14H5zM9 9h.01M15 15h.01M15 9h.01M9 15h.01' },
] as const;
export type PorteId = (typeof PORTES)[number]['id'];
