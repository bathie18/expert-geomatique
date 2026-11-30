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
  location: 'Dijon, France · Dakar, Sénégal',
  values: ['Dynamisme', 'Rigueur', "Esprit d'équipe"],
  motto: 'Convaincre par la démonstration',
}

export const stats = [
  { value: 10, suffix: '+', label: "années d'expérience en SIG" },
  { value: 10, suffix: '+', label: 'années à la tête du service SIG d’un SDIS' },
  { value: 3, suffix: '', label: 'pôles : technique, conseil, formation' },
  { value: 2022, suffix: '', label: 'cofondation du CEGIT', raw: true },
]

export const about = {
  paragraphs: [
    "Diplômé en géomatique et ingénierie territoriale, j'ai exercé plus de dix ans comme ingénieur géomaticien et développeur territorial : services d'incendie et de secours, agence d'urbanisme, conseil départemental et institut de recherche.",
    "J'ai notamment dirigé pendant plus de dix ans le service SIG de services départementaux d'incendie et de secours (SDIS) : cartographie de crise, inondations, accidentologie routière, sécurisation de manifestations publiques et d'événements d'envergure, gestion de données stratégiques.",
    "Aujourd'hui consultant indépendant, j'accompagne les acteurs publics et privés sur la gouvernance des données et les solutions géospatiales d'aide à la décision, en privilégiant les technologies open source. Je suis également formateur (GRETA 89, Université de Bourgogne Europe) et cofondateur du CEGIT, un centre d'expertise porté par des ingénieurs africains de la diaspora.",
  ],
  highlights: [
    'Chef de service SIG en SDIS pendant plus de 10 ans',
    'Cofondateur du CEGIT (Sénégal)',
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

// Catégories utilisées pour filtrer les projets
export const projectCategories = ['Tous', 'WebSIG', 'Observatoire', 'Décision', 'Formation']

export const projects = [
  {
    title: 'CegitMap',
    category: 'WebSIG',
    text: "Plateforme WebSIG du CEGIT basée sur QWC2 : thèmes cartographiques, emprise Sénégal et socle d'une suite de modules métiers.",
    tags: ['QWC2', 'QGIS Server', 'PostGIS'],
    link: 'https://demo-cmap.cegitgroup.com',
  },
  {
    title: 'Yoon Wu Wóor',
    category: 'Observatoire',
    text: 'Prototype d’observatoire de la sécurité routière au Sénégal, inspiré de l’ONISR : cartographie de l’accidentalité et indicateurs.',
    tags: ['Accidentologie', 'Dataviz', 'Open data'],
    link: 'https://github.com/bathie18/yoonwuwoor',
  },
  {
    title: 'Parlons de nos Territoires',
    category: 'Observatoire',
    text: 'Plateforme de valorisation des données territoriales du Sénégal, pour rendre la donnée accessible aux citoyens et aux élus.',
    tags: ['Données territoriales', 'Web', 'Sénégal'],
  },
  {
    title: 'Suite de modules métiers QWC',
    category: 'WebSIG',
    text: 'Modules thématiques pour le WebSIG : santé, patrimoine bâti, carte scolaire, environnement, cadastre, urbanisme.',
    tags: ['QWC2', 'Plugins', 'Open source'],
  },
  {
    title: 'CivicScope & PoliScope',
    category: 'Décision',
    text: 'Solutions cartocentrées pour suivre le cycle électoral, analyser les résultats et éclairer la stratégie territoriale.',
    tags: ['Géostatistique', 'Tableaux de bord'],
  },
  {
    title: 'C-Health',
    category: 'Décision',
    text: 'Plateforme cartocentrée de pilotage de l’offre de soins : couverture, accessibilité et équipements de santé.',
    tags: ['Santé', 'Accessibilité', 'Aide à la décision'],
  },
  {
    title: 'SenTerritoires',
    category: 'Observatoire',
    text: 'Socle de données territoriales du Sénégal sous QGIS, réutilisable par les communes pour leurs projets cartographiques.',
    tags: ['QGIS', 'Référentiels', 'Collectivités'],
  },
  {
    title: 'Acculturation à la donnée — élus et décideurs',
    category: 'Formation',
    text: 'Formation pour l’ARNia (Bourgogne-Franche-Comté) : comprendre, gouverner et valoriser la donnée publique.',
    tags: ['Gouvernance', 'Open data', 'Élus'],
  },
  {
    title: 'Cartographie opérationnelle en SDIS',
    category: 'Décision',
    text: 'Plus de dix ans de cartographie de crise : inondations, accidents de la route, manifestations publiques et grands événements.',
    tags: ['Gestion de crise', 'Secours', 'Atlas'],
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
    period: 'Depuis 2022',
    title: 'Cofondateur',
    org: 'CEGIT — Centre d’Expertise en Géomatique et Ingénierie Territoriale',
    text: 'Structure immatriculée au Sénégal, tournée vers le continent africain : plateformes cartographiques, API et accompagnement.',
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
  { name: 'Paris', coords: [48.857, 2.352], text: 'Forum économique de la diaspora sénégalaise (CEGIT)' },
  { name: 'Dakar', coords: [14.716, -17.467], text: 'CEGIT · plateformes cartographiques pour le Sénégal' },
  { name: 'Louga', coords: [15.619, -16.226], text: 'Données territoriales pour les communes' },
]

export const gallery = [
  { src: 'conference.webp', caption: 'Conférence — prise de parole sur la donnée et les territoires' },
  { position: 'top', src: 'forum-price.webp', caption: 'Forum économique PRICE, Mairie de Paris 15 — stand CEGIT' },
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
  website: 'https://cegitgroup.com',
}
