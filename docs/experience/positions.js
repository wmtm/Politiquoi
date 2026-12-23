// Copie des positions déjà présentes dans content/ (question « réacteurs »). Pas encore relues dans les originaux.
const POSITIONS=[
 {
  "nom": "Rassemblement national",
  "couleur": "#22408a",
  "resume": "Oui, à grande échelle.",
  "detail": "Relancer le nucléaire avec de nouveaux réacteurs et rouvrir Fessenheim. Un communiqué parle de cinq paires d'EPR2 par quinquennat.",
  "src": [
   {
    "t": "Politique énergétique d'Emmanuel Macron (communiqué)",
    "e": "Rassemblement national",
    "u": "https://rassemblementnational.fr/communiques/politique-energetique-demmanuel-macron",
    "p": "",
    "l": "extrait"
   },
   {
    "t": "Communiqué de presse du groupe Rassemblement National (projet de loi énergie-climat)",
    "e": "Rassemblement national",
    "u": "https://rassemblementnational.fr/communiques/communique-de-presse-du-groupe-rassemblement-national-3",
    "p": "",
    "l": "extrait"
   }
  ]
 },
 {
  "nom": "Renaissance",
  "couleur": "#c98a00",
  "resume": "Oui, 14 EPR2.",
  "detail": "Le plan « Messmer II » vise 14 EPR2 et un rythme d'un réacteur construit par an.",
  "src": [
   {
    "t": "Réduire notre dépendance énergétique (plan Messmer II)",
    "e": "Campagne de Gabriel Attal, Renaissance",
    "u": "https://attalpresident.fr/programme/mesures/plan-messmer-2",
    "p": "",
    "l": "extrait"
   }
  ]
 },
 {
  "nom": "La France insoumise",
  "couleur": "#b3261e",
  "resume": "Non, arrêter le programme EPR2.",
  "detail": "Ne pas prolonger les centrales au-delà de 60 ans et planifier la sortie du nucléaire.",
  "src": [
   {
    "t": "Chapitre 3 : les grands chantiers de la bifurcation écologique",
    "e": "Campagne de Jean-Luc Mélenchon, La France insoumise",
    "u": "https://melenchon2027.fr/programme/livre/pour-une-bifurcation-ecologique-et-sociale/chapitre3/",
    "p": "",
    "l": "extrait"
   }
  ]
 },
 {
  "nom": "Parti socialiste",
  "couleur": "#d6336c",
  "resume": "Six, pour renouveler le parc.",
  "detail": "Le parti accepte les six premiers EPR2 comme renouvellement. Il juge que l'annonce de huit autres relève « davantage de l'affichage politique ».",
  "src": [
   {
    "t": "PPE : un point de départ, pas un point d'arrivée (communiqué)",
    "e": "Parti socialiste",
    "u": "https://parti-socialiste.fr/communiques-de-presse/programmation-pluriannuelle-de-lenergie-un-point-de-depart-pas-un-point-darrivee/",
    "p": "",
    "l": "extrait"
   },
   {
    "t": "Projet du Parti socialiste, base transmise aux fédérations",
    "e": "Parti socialiste (fédération du Finistère)",
    "u": "https://www.ps29.org/wp-content/uploads/2026/04/PROJET_PS_V21avril-2.pdf",
    "p": "2026-04-21",
    "l": "extrait"
   }
  ]
 },
 {
  "nom": "Les Républicains",
  "couleur": "#1c74b8",
  "resume": "Oui, rebâtir un parc.",
  "detail": "Prolonger les réacteurs actuels jusqu'à 80 ans si la sûreté le permet, avec une production visée d'environ 400 TWh par an.",
  "src": [
   {
    "t": "Rebâtir un parc nucléaire et stopper le financement des renouvelables, notre plan pour l'énergie",
    "e": "Les Républicains",
    "u": "https://republicains.fr/actualites/2025/07/02/rebatir-un-parc-nucleaire-et-stopper-le-financement-des-renouvelables-notre-plan-pour-lenergie/",
    "p": "2025-07-02",
    "l": "extrait"
   },
   {
    "t": "Produire plus (livret de propositions)",
    "e": "Les Républicains",
    "u": "https://republicains.fr/wp-content/uploads/2026/02/LR_Produire_Plus_LIVRET.pdf",
    "p": "2026-02",
    "l": "extrait"
   }
  ]
 },
 {
  "nom": "Les Écologistes",
  "couleur": "#2b7a3d",
  "resume": "Non, arrêter EPR2 et petits réacteurs.",
  "detail": "Étaler la fermeture des centrales vieillissantes sur une vingtaine d'années, en étudiant la prolongation de certaines sous condition stricte de sûreté.",
  "src": [
   {
    "t": "Pour une prospérité écologique, le nouveau programme des Écologistes",
    "e": "Les Écologistes",
    "u": "https://lesecologistes.fr/document/3N4JsAEmq6vsx42IITGNZa/vdef-programme-1.pdf",
    "p": "",
    "l": "extrait"
   }
  ]
 },
 {
  "nom": "MoDem",
  "couleur": "#c2570c",
  "resume": "Soutien au nucléaire, sans nombre trouvé.",
  "detail": "Le parti juge le soutien au nucléaire indispensable. Nous n'avons pas trouvé de nombre de réacteurs.",
  "src": [
   {
    "t": "Vers une transition écologique solidaire",
    "e": "Mouvement démocrate",
    "u": "https://www.mouvementdemocrate.fr/vers-une-transition-ecologique-solidaire-7925",
    "p": "",
    "l": "extrait"
   }
  ]
 },
 {
  "nom": "Horizons",
  "couleur": "#0b7285",
  "resume": "Oui, 14 au total.",
  "detail": "Huit réacteurs en plus des six déjà prévus, annoncés par son candidat.",
  "src": [
   {
    "t": "Que proposent les candidats à la présidentielle sur le nucléaire ?",
    "e": "Franceinfo",
    "u": "https://www.franceinfo.fr/environnement/energie/nucleaire/construire-de-nouveaux-reacteurs-prolonger-la-duree-de-vie-des-centrales-que-proposent-les-candidats-a-la-presidentielle-sur-le-nucleaire_8318088.html",
    "p": "",
    "l": "extrait"
   },
   {
    "t": "Programme d'Édouard Philippe pour 2027, thème par thème",
    "e": "Repère 2027",
    "u": "https://repere2027.fr/programmes/edouard-philippe/",
    "p": "",
    "l": "extrait"
   }
  ]
 }
];
