// ─────────────────────────────────────────────────────────────
//  Contenu du portfolio — modifiez ce fichier pour mettre à jour
//  le site : chaque push sur la branche main redéploie le site.
// ─────────────────────────────────────────────────────────────

export const identity = {
  firstName: 'Bathie',
  lastName: 'NDIAYE',
  title: 'Ingénieur Géomaticien',
  subtitle: 'Consultant en SIG, données et ingénierie territoriale',
  roles: [
    'Ingénieur Géomaticien',
    'Consultant SIG & géodonnées',
    'Expert en géointelligence décisionnelle',
    'Spécialiste de la cartographie opérationnelle',
    'Formateur SIG',
  ],
  pitch:
    "J'aide les collectivités, les services de secours et les organisations à transformer leurs données géographiques en décisions : bases de données spatiales, WebSIG, observatoires, cartographie de crise et gouvernance de la donnée.",
  location: 'Dijon, France · Interventions en France et à l’international',
  values: ['Dynamisme', 'Rigueur', "Esprit d'équipe"],
  motto: 'Convaincre par la démonstration',
}

export const stats = [
  { value: 10, suffix: '+', label: "années d'expérience en SIG" },
  { value: 10, suffix: '+', label: 'années à la tête du service SIG d’un SDIS' },
  { value: 3, suffix: '', label: 'pôles : technique, conseil, formation' },
  { value: 'FR · INT', suffix: '', label: 'missions en France et à l’international', raw: true },
]

export const about = {
  paragraphs: [
    "Diplômé en géomatique et ingénierie territoriale, j'ai exercé plus de dix ans comme ingénieur géomaticien et développeur territorial : services d'incendie et de secours, agence d'urbanisme, conseil départemental et institut de recherche.",
    "J'ai notamment dirigé pendant plus de dix ans le service SIG de services départementaux d'incendie et de secours (SDIS) : cartographie de crise, inondations, accidentologie routière, sécurisation de manifestations publiques et d'événements d'envergure, gestion de données stratégiques.",
    "Aujourd'hui consultant indépendant, j'accompagne les acteurs publics et privés sur la gouvernance des données et les solutions géospatiales d'aide à la décision, en privilégiant les technologies open source. Je suis également formateur SIG au GRETA 89 et à l'Université de Bourgogne Europe.",
  ],
  highlights: [
    'Chef de service SIG en SDIS pendant plus de 10 ans',
    'Missions en France et à l’international',
    'Formateur GRETA 89 et UBE',
    'Ambassadeur de l’espace (CNES)',
  ],
}

// Deux profils complémentaires
export const profiles = [
  {
    id: 'sig',
    tag: 'Profil 1',
    title: 'Consultant SIG, données & ingénierie territoriale',
    text: "Concevoir, administrer et faire évoluer des systèmes d'information géographique robustes, au service des politiques territoriales.",
    points: [
      'Architecture et administration de SIG',
      'Bases de données géographiques (PostGIS)',
      'Migration et déploiement de WebSIG (QWC2, Lizmap)',
      'Observatoires territoriaux et open data',
      'Infrastructures de données géographiques (IDG)',
    ],
  },
  {
    id: 'geoint',
    tag: 'Profil 2',
    title: 'Expert en géointelligence décisionnelle & cartographie opérationnelle',
    text: 'Décoder les données, analyser les menaces, prendre une longueur d’avance : anticiper la crise et rendre les territoires résilients face aux risques.',
    points: [
      'Cartographie de crise et d’aide à l’engagement',
      'Analyse des risques et de l’accidentologie',
      'Sécurisation de grands événements',
      'Tableaux de bord et aide à la décision',
      'Jumeaux numériques territoriaux',
    ],
  },
]

export const services = [
  {
    icon: 'layers',
    title: 'Technique',
    text: 'Conception et administration de SIG, bases de données géographiques, automatisation des traitements (ETL, PyQGIS), migration vers le WebSIG.',
    items: ['SIG & bases spatiales', 'ETL & automatisation', 'WebSIG & API', 'Géocodage & adressage'],
  },
  {
    icon: 'compass',
    title: 'Conseil',
    text: 'Gouvernance des géodonnées, schémas directeurs SIG, observatoires territoriaux, jumeaux numériques et stratégie open data.',
    items: ['Gouvernance de la donnée', 'Observatoires', 'Jumeaux numériques', 'Diagnostic territorial'],
  },
  {
    icon: 'graduation',
    title: 'Formation',
    text: 'Formations sur mesure, du grand public aux experts : QGIS, MapInfo, analyse spatiale, acculturation à la donnée pour élus et décideurs.',
    items: ['QGIS & écosystème libre', 'MapInfo / Precisely', 'Analyse spatiale', 'Acculturation à la donnée'],
  },
]

// Réalisations par domaine d'expertise (filtrables)
export const projectsIntro =
  "De nombreux projets, en France et à l'international, ont été menés grâce à mon expertise dans les domaines de la data, des géodonnées, de leur gouvernance et de l'optimisation des performances."

export const projectCategories = ['Tous', 'Data & gouvernance', 'Géodonnées', 'Performance', 'Formation']

export const projects = [
  {
    title: 'Gouvernance des géodonnées',
    category: 'Data & gouvernance',
    text: 'Structuration des données, référentiels partagés, règles de qualité et de mise à jour : faire de la donnée géographique un actif fiable et maîtrisé.',
    tags: ['Référentiels', 'Qualité', 'Catalogage'],
  },
  {
    title: 'Observatoires et tableaux de bord',
    category: 'Data & gouvernance',
    text: "Indicateurs territoriaux, cartographie thématique et tableaux de bord pour suivre l'action publique et éclairer la décision.",
    tags: ['Indicateurs', 'Dataviz', 'Aide à la décision'],
  },
  {
    title: 'Cartographie opérationnelle et de crise',
    category: 'Géodonnées',
    text: 'Plus de dix ans en SDIS : inondations, accidents de la route, manifestations publiques et grands événements, cartographie d’aide au commandement.',
    tags: ['Gestion de crise', 'Secours', 'Atlas'],
  },
  {
    title: 'Bases de données et infrastructures géographiques',
    category: 'Géodonnées',
    text: 'Conception et administration de bases spatiales, diffusion des données via des services standardisés et des infrastructures de données géographiques.',
    tags: ['PostGIS', 'Flux OGC', 'IDG'],
  },
  {
    title: 'Géocodage et adressage',
    category: 'Géodonnées',
    text: 'Fiabilisation des adresses et géocodage de fichiers métiers, avec des solutions éditeurs comme open source.',
    tags: ['Adresses', 'Precisely', 'Open source'],
  },
  {
    title: 'Migration et déploiement de WebSIG',
    category: 'Performance',
    text: 'Passage du SIG bureautique au web : applications cartographiques accessibles aux équipes métiers et aux décideurs.',
    tags: ['QWC2', 'Lizmap', 'QGIS Server'],
  },
  {
    title: 'Automatisation et optimisation des traitements',
    category: 'Performance',
    text: 'Chaînes ETL et scripts automatisés pour fiabiliser les mises à jour, réduire les tâches manuelles et accélérer la production.',
    tags: ['ETL', 'PyQGIS', 'FME'],
  },
  {
    title: 'Acculturation à la donnée — élus et décideurs',
    category: 'Formation',
    text: 'Formation pour l’ARNia (Bourgogne-Franche-Comté) : comprendre, gouverner et valoriser la donnée publique.',
    tags: ['Gouvernance', 'Open data', 'Élus'],
  },
  {
    title: 'Formations SIG',
    category: 'Formation',
    text: 'Formations aux SIG et à l’analyse spatiale au GRETA 89 et à l’Université de Bourgogne Europe.',
    tags: ['QGIS', 'MapInfo', 'Analyse spatiale'],
  },
]

export const experiences = [
  {
    period: 'Aujourd’hui',
    title: 'Consultant SIG & géodonnées',
    org: 'Expert Géomatique Conseils (EGC) — CAE Bourgogne',
    text: 'Missions de conseil, de réalisation technique et de formation auprès de collectivités, d’entreprises et d’organismes publics.',
  },
  {
    period: 'En parallèle',
    title: 'Formateur SIG',
    org: 'GRETA 89 · Université de Bourgogne Europe',
    text: 'Formations aux SIG, à l’analyse spatiale et à la donnée géographique.',
  },
  {
    period: '10+ ans',
    title: 'Chef de service SIG',
    org: 'Services départementaux d’incendie et de secours (SDIS)',
    text: 'Cartographie opérationnelle et de crise, gestion des données stratégiques, aide à la décision pour le commandement.',
  },
  {
    period: 'Auparavant',
    title: 'Ingénieur géomaticien',
    org: 'Agence d’urbanisme · Conseil départemental · Institut de recherche',
    text: 'Bases de données territoriales, diagnostics, atlas et analyses spatiales.',
  },
  {
    period: 'Formation',
    title: 'Diplôme en géomatique et ingénierie territoriale',
    org: '',
    text: 'Géomatique, aménagement et développement des territoires.',
  },
]

export const skills = [
  {
    group: 'Analyse & cartographie',
    items: ['Cartographie et analyse spatiale', 'Création d’atlas', 'Géoréférencement', 'Diagnostic territorial', 'Géocodage & adressage'],
  },
  {
    group: 'Données & infrastructures',
    items: ['Administration de bases géospatiales', 'Automatisation ETL', 'IDG / Open Data', 'OpenStreetMap', 'API géographiques'],
  },
  {
    group: 'Outils',
    items: ['QGIS / PyQGIS', 'PostgreSQL / PostGIS', 'MapInfo & Spectrum Spatial Analyst', 'ArcGIS', 'QWC2 · Lizmap', 'FME'],
  },
  {
    group: 'Transmission',
    items: ['Formateur SIG', 'Ambassadeur de l’espace (CNES)', 'Conférences & ateliers', 'Accompagnement au changement'],
  },
]

// Lieux affichés sur la carte interactive
export const places = [
  { name: 'Dijon', coords: [47.322, 5.041], text: 'Base en France · formations UBE · missions en Bourgogne-Franche-Comté' },
  { name: 'Auxerre', coords: [47.798, 3.567], text: 'Formations GRETA 89' },
  { name: 'Besançon', coords: [47.238, 6.024], text: 'Conférences et interventions' },
  { name: 'Paris', coords: [48.857, 2.352], text: 'Forums et rencontres professionnelles' },
]

export const gallery = [
  { src: 'conference.webp', caption: 'Conférence — prise de parole sur la donnée et les territoires' },
  { src: 'carrefour-eau.webp', caption: 'Carrefour des gestions durables de l’eau — 5ᵉ édition' },
  { src: 'bureau.webp', caption: 'Au quotidien : conception et administration de SIG' },
  { src: 'terrain-defense.webp', caption: 'Cartographie opérationnelle sur le terrain' },
  { src: 'affiche-geointelligence.webp', caption: 'Géointelligence décisionnelle', position: 'top' },
]

// Coordonnées : laissez une valeur vide ('') pour masquer une ligne.
export const contact = {
  email: '', // TODO : votre adresse e-mail
  phone: '', // TODO : votre numéro
  linkedin: '', // TODO : URL de votre profil LinkedIn
  github: 'https://github.com/bathie18',
}
