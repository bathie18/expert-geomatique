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
    'Consultant SIG, données & ingénierie territoriale',
    'Expert en géointelligence décisionnelle',
    'Spécialiste de la cartographie opérationnelle',
    'Formateur SIG & géodonnées',
  ],
  pitch:
    "J'aide les collectivités, les services de secours, les entreprises et les organisations à transformer leurs données en décisions : bases de données géographiques, WebSIG, automatisation, analyse réseau, géomarketing, cartographie de crise et gouvernance de la donnée.",
  location: 'Dijon, France · Interventions en France et à l’international',
  values: ['Dynamisme', 'Rigueur', "Esprit d'équipe"],
  motto: 'Convaincre par la démonstration',
}

export const stats = [
  { value: 13, suffix: '+', label: "années d'expérience en géomatique et données" },
  { value: 10, suffix: '+', label: 'dont en qualité de chef SIG / administrateur des données' },
  { value: 3, suffix: '', label: 'pôles : technique, conseil, formation' },
  { value: 'FR · INT', suffix: '', label: 'missions en France et à l’international', raw: true },
]

export const about = {
  paragraphs: [
    "Diplômé en géomatique et ingénierie territoriale, j'ai exercé plus de treize ans comme ingénieur géomaticien et développeur territorial : services d'incendie et de secours, agence d'urbanisme, conseil départemental et institut de recherche.",
    "Plus de dix de ces années ont été consacrées à la fonction de chef SIG et d'administrateur des données en services départementaux d'incendie et de secours : cartographie de crise, inondations, accidentologie routière, sécurisation de manifestations publiques et d'événements d'envergure, gestion de données stratégiques.",
    "Aujourd'hui consultant indépendant, j'accompagne les acteurs publics et privés sur la gouvernance des données et les solutions géospatiales d'aide à la décision, en privilégiant les technologies open source. Je transmets également mon savoir-faire comme formateur SIG.",
  ],
  highlights: [
    'Administrateur SIG',
    'Formateur en SIG et géodonnées',
    'Ambassadeur du spatial (CNES)',
    'Entrepreneur et consultant expérimenté sur des missions en France et à l’international',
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
      'Bases de données géographiques',
      'Migration et déploiement de WebSIG',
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

// Domaines thématiques
export const themes = [
  { icon: 'map', title: 'Ingénierie territoriale', text: 'Diagnostics, aménagement, urbanisme, foncier, environnement, patrimoine et réseaux au service des collectivités.' },
  { icon: 'layers', title: 'Géomatique & géodonnées', text: 'Collecte, structuration, contrôle qualité et diffusion de données géographiques fiables.' },
  { icon: 'database', title: 'Données & gouvernance', text: 'Référentiels, qualité, catalogage, open data : faire de la donnée un actif maîtrisé et partagé.' },
  { icon: 'alert', title: 'Cartographie opérationnelle', text: 'Cartes d’intervention, couverture des secours, sécurité civile et gestion de crise.' },
  { icon: 'target', title: 'Géointelligence décisionnelle', text: 'Analyse des risques et des menaces, indicateurs et tableaux de bord pour décider vite et bien.' },
  { icon: 'store', title: 'Géomarketing', text: 'Zones de chalandise, potentiel de marché, implantation de points de vente ou d’équipements.' },
  {
    icon: 'route', title: 'Routage & analyse réseau',
    text: 'Graphes routiers (Valhalla, OSRM, pgRouting) et Network Analyst : itinéraires, matrices origine-destination, isochrones, couverture.',
  },
  { icon: 'pin', title: 'Géocodage direct & inverse', text: 'Fiabilisation des adresses et géocodage de masse : BAN / Addok, solutions éditeurs (Precisely) et open source.' },
]

// Prestations (Expert Géomatique Conseils)
export const services = [
  {
    icon: 'layers',
    title: 'Solutions SIG & data engineering',
    text: 'Structuration des données, modèles géospatiaux avancés, optimisation des pipelines et analyses spatiales de haute précision.',
    items: ['QGIS', 'ArcGIS', 'PostGIS', 'FME', 'Python'],
  },
  {
    icon: 'alert',
    title: 'Cartographie opérationnelle',
    text: 'Outils pour les SDIS, les collectivités, la gestion de crise, la sécurité civile, la mobilité et l’environnement : cartes intelligentes, tableaux de bord décisionnels, modèles d’accessibilité, isochrones et analyses de réseau.',
    items: ['Cartes d’intervention', 'Isochrones', 'Tableaux de bord'],
  },
  {
    icon: 'gear',
    title: 'Automatisation & méthodes',
    text: 'Développement de scripts, automatisation des workflows et normalisation des données pour gagner en efficacité, de façon mesurable.',
    items: ['ETL', 'PyQGIS', 'FME Form / Flow', 'Reporting'],
  },
  {
    icon: 'compass',
    title: 'Conseil & gestion de projet',
    text: 'Audit et diagnostic SIG, stratégie SIG, choix et intégration des outils, planification, suivi et pilotage de projets géomatiques.',
    items: ['Audit SIG', 'Stratégie', 'Pilotage'],
  },
]

// Catalogue détaillé des prestations, par catégorie
export const catalogue = [
  { group: 'Accompagnement stratégique', items: ['Audit & diagnostic SIG', 'Définition de la stratégie SIG', 'Choix et intégration des outils'] },
  { group: 'SIG & analyses spatiales', items: ['Géoréférencement', 'Création d’atlas', 'Routing et Network Analyst', 'Géomarketing', 'Géocodage'] },
  { group: 'Géodonnées', items: ['Collecte de données géospatiales', 'Structuration de données', 'Saisie & intégration de géodonnées', 'Contrôle qualité des géodonnées'] },
  { group: 'Automatisation', items: ['Optimisation des traitements avec FME Form', 'Optimisation des traitements avec FME Flow', 'Scripts Python / PyQGIS'] },
  { group: 'Portails cartographiques', items: ['Projet WebSIG open source', 'Optimisation d’un WebSIG Lizmap', 'Optimisation d’un WebSIG QWC'] },
  {
    group: 'Formations',
    items: ['Fondamentaux des SIG', 'Initiation aux SIG avec QGIS', 'Analyse spatiale avancée avec QGIS', 'Introduction aux WebSIG open source', 'Bases de données géospatiales'],
  },
]

export const method = [
  { step: 'Diagnostic', text: 'Évaluer la maturité géomatique, identifier les goulots d’étranglement et prioriser les actions à fort impact.' },
  { step: 'Proposition', text: 'Formaliser une feuille de route claire : solutions retenues, livrables, planning et budget.' },
  { step: 'Conception', text: 'Préparer les données, modéliser l’architecture SIG, concevoir scripts, pipelines, tableaux de bord et paramétrer les outils.' },
  { step: 'Transmission', text: 'Livrer, former les équipes, documenter et accompagner la mise en production pour une autonomie durable.' },
]

export const sectors = [
  { title: 'Sécurité civile & secours', text: 'Solutions géomatiques pour les services d’incendie et de secours et les acteurs de la sécurité civile.' },
  { title: 'Aménagement du territoire', text: 'Analyse géospatiale, planification urbaine et gestion des ressources.' },
  { title: 'Transports & mobilité', text: 'Optimisation des réseaux, modélisation de flux et études d’accessibilité.' },
]

// ─── Réalisations ───
export const projectsIntro =
  "De nombreux projets, en France et à l'international, ont été menés grâce à mon expertise dans les domaines de la data, des géodonnées, de leur gouvernance et de l'optimisation des performances."

export const projectCategories = ['Tous', 'Data & gouvernance', 'Géodonnées', 'Performance', 'Ingénierie territoriale', 'Formation']

export const projects = [
  {
    title: 'Déploiement de RemoCra, gestion des points d’eau incendie',
    category: 'Data & gouvernance',
    meta: 'SDIS de la Côte-d’Or · 2019',
    image: 'hydrant.webp', fit: 'contain',
    text: 'Reprise de l’historique des points d’eau incendie vers le modèle de données de l’éditeur, et synchronisation bidirectionnelle avec le système de gestion de l’alerte du CTA-CODIS (DECI).',
    tags: ['FME', 'Appariement', 'Interopérabilité'],
  },
  {
    title: 'Remplacement d’un WebSIG éditeur par une solution open source',
    category: 'Performance',
    meta: 'SDIS du Doubs · chef du service SIG',
    text: 'Solution éditeur trop coûteuse et inadaptée : rupture du marché, déploiement d’un portail cartographique open source sur serveur interne, gestion des droits, publication, maintien en condition opérationnelle et formation des utilisateurs.',
    tags: ['WebSIG open source', 'Réduction des coûts', 'Formation'],
  },
  {
    title: 'Migration d’une instance de bases de données',
    category: 'Performance',
    meta: 'SDIS de la Côte-d’Or · administrateur SIG',
    text: 'Montée de version de PostgreSQL en production sans impact pour les utilisateurs : analyse de compatibilité, conservation des schémas, rôles et privilèges, stratégie de sauvegarde pg_dump / pg_restore.',
    tags: ['PostgreSQL', 'FME', 'ArcGIS Server'],
  },
  {
    title: 'Automatisation de la génération des plans parcellaires',
    category: 'Performance',
    meta: 'Ingénieur SIG',
    text: 'Chaîne automatisée de production de plans : administration de la base, interopérabilité base de données / SIG, reporting Python avec génération des PDF.',
    tags: ['QGIS', 'FME', 'PostgreSQL', 'PyQGIS'],
  },
  {
    title: 'Accessibilité d’un service essentiel et isochrones',
    category: 'Géodonnées',
    meta: 'Analyse réseau',
    image: 'analyse-reseau.webp',
    text: 'Analyse géospatiale de l’accessibilité et visualisation des zones couvertes par un service essentiel : temps de parcours, isochrones, matrices origine-destination.',
    tags: ['Network Analyst', 'pgRouting', 'Isochrones'],
  },
  {
    title: 'Générateur automatique de cartes opérationnelles',
    category: 'Géodonnées',
    meta: 'Cartographie opérationnelle',
    image: 'sdis-poste-commandement.webp',
    text: 'Pipeline complet de traitement des données et génération automatique de cartes pour les interventions et la cartographie de crise.',
    tags: ['Automatisation', 'Atlas', 'Gestion de crise'],
  },
  {
    title: 'Base de données des infrastructures de télécommunications',
    category: 'Ingénierie territoriale',
    meta: 'Conseil départemental de l’Isère · 2011',
    text: 'Projet « Numérisère » : SIG départemental des réseaux télécoms, cartographie de la couverture pour résorber les zones blanches et préparer le réseau d’initiative publique très haut débit.',
    tags: ['Aménagement numérique', 'THD', 'Atlas de couverture'],
  },
  {
    title: 'SIG pour la production de biogaz par méthanisation agricole',
    category: 'Ingénierie territoriale',
    meta: 'Géomaticien · 2013',
    text: 'Mise en place systémique d’un SIG : modélisation des processus et études de zones d’implantation d’équipements.',
    tags: ['Énergie', 'Analyse multicritère', 'ModelBuilder'],
  },
  {
    title: 'Gouvernance des géodonnées et observatoires',
    category: 'Data & gouvernance',
    meta: 'Conseil',
    text: 'Référentiels partagés, règles de qualité et de mise à jour, indicateurs et tableaux de bord pour piloter l’action publique.',
    tags: ['Référentiels', 'Qualité', 'Dataviz'],
  },
  {
    title: 'Acculturation à la donnée pour élus et décideurs',
    category: 'Formation',
    meta: 'ARNia · Bourgogne-Franche-Comté',
    text: 'Formation pour comprendre, gouverner et valoriser la donnée publique dans les territoires.',
    tags: ['Gouvernance', 'Open data', 'Élus'],
  },
  {
    title: 'Formations SIG',
    category: 'Formation',
    meta: 'GRETA 89 · Université de Bourgogne',
    text: 'Formations aux SIG, à QGIS et à l’analyse spatiale, et interventions auprès des étudiants dans le cadre du GEOFORUM.',
    tags: ['QGIS', 'Analyse spatiale', 'Pédagogie'],
  },
]

// ─── Parcours ───
// Vérifiez les dates : elles reprennent celles de l'ancien site.
export const experiences = [
  {
    period: 'Aujourd’hui',
    title: 'Consultant SIG & géodonnées',
    org: 'Expert Géomatique Conseils (EGC)',
    text: 'Conseil, réalisation technique et formation auprès des collectivités, des entreprises et des organismes publics.',
  },
  {
    period: 'En parallèle',
    title: 'Formateur SIG',
    org: 'GRETA 89 · Université de Bourgogne (GEOFORUM)',
    text: 'Formations aux SIG, à l’analyse spatiale et à la donnée géographique.',
  },
  {
    period: 'À partir de 2019',
    title: 'Ingénieur géomaticien',
    org: 'SDIS de la Côte-d’Or (SDIS 21)',
    logo: 'sdis21.webp',
    text: 'Cartographie opérationnelle, déploiement de RemoCra, interopérabilité avec le système d’alerte, administration des données stratégiques.',
  },
  {
    period: '2018 – 2019',
    title: 'Chef du service SIG',
    org: 'SDIS du Doubs (SDIS 25)',
    logo: 'sdis25.webp',
    text: 'Pilotage du service SIG, remplacement du WebSIG éditeur par une solution open source, formation des utilisateurs.',
  },
  {
    period: '2015 – 2018',
    title: 'Administrateur SIG',
    org: 'SDIS de la Côte-d’Or (SDIS 21)',
    logo: 'sdis21.webp',
    text: 'Module SIG relié aux systèmes d’alerte et de gestion opérationnelle, bases de données, cartographie des projets structurants (SDACR…), OpenStreetMap, ETL, formation des opérateurs du CTA-CODIS et des agents DECI.',
  },
  {
    period: '2014',
    title: 'Géomaticien',
    org: 'Agence d’urbanisme de la région grenobloise',
    logo: 'aurg.webp',
    text: 'Bases de données territoriales et production cartographique pour l’aménagement et l’urbanisme.',
  },
  {
    period: '2013',
    title: 'Chargé de missions SIG',
    org: 'Irstea',
    logo: 'irstea.webp',
    text: 'SIG pour la méthanisation agricole : modélisation des processus et études d’implantation.',
  },
  {
    period: '2011 – 2012',
    title: 'Alternant en géomatique',
    org: 'Conseil départemental de l’Isère',
    logo: 'isere.webp',
    text: 'Aménagement numérique : base de données des infrastructures télécoms, atlas de couverture WiFi et ADSL.',
  },
]

export const education = [
  { title: 'Master Ingénierie du développement territorial', detail: 'Parcours Géomatique et analyses spatiales (GEOMAS)', place: 'Grenoble', logo: 'uga.webp' },
  { title: 'Master SIG et aménagement des territoires (SIGAT)', detail: '', place: 'Université Rennes 2 · Rennes', logo: 'rennes2.webp' },
  { title: 'Licence professionnelle', detail: 'Traitement de l’information géographique', place: 'IUT de Carcassonne', logo: 'iut-carcassonne.webp' },
  { title: 'Licence de géographie', detail: 'Université Gaston Berger', place: 'Saint-Louis, Sénégal', logo: 'ugb.webp' },
  { title: 'Ambassadeur du spatial', detail: 'Formation conférée par le CNES', place: 'Toulouse · 2023', logo: 'cnes.webp' },
]

export const skills = [
  {
    group: 'Analyse & cartographie',
    items: ['Cartographie et analyse spatiale', 'Création d’atlas', 'Géoréférencement', 'Diagnostic territorial', 'Géomarketing'],
  },
  {
    group: 'Réseaux & adresses',
    items: ['Valhalla', 'OSRM', 'pgRouting', 'Network Analyst', 'Isochrones & matrices OD', 'BAN / Addok', 'Géocodage direct & inverse'],
  },
  {
    group: 'Données & infrastructures',
    items: ['Administration et sécurisation de bases', 'ETL & automatisation', 'IDG / Open data', 'OpenStreetMap', 'WebSIG & outils mobiles'],
  },
  {
    group: 'Outils',
    items: ['QGIS / PyQGIS', 'PostgreSQL / PostGIS', 'ArcGIS', 'MapInfo · Spectrum Spatial Analyst', 'FME', 'Python', 'QWC2 · Lizmap'],
  },
  {
    group: 'Savoir-être',
    items: ['Gestion de projet', 'Formateur', 'Curiosité', 'Force de proposition', 'Autonomie', 'Persévérance'],
  },
]

// Structures pour lesquelles j'ai travaillé
export const trustedBy = [
  { name: 'SDIS de la Côte-d’Or', logo: 'sdis21.webp' },
  { name: 'SDIS du Doubs', logo: 'sdis25.webp' },
  { name: 'Département de l’Isère', logo: 'isere.webp' },
  { name: 'Irstea', logo: 'irstea.webp' },
  { name: 'Agence d’urbanisme de la région grenobloise', logo: 'aurg.webp' },
  { name: 'ARNia — Agence régionale du numérique et de l’intelligence artificielle', logo: 'arnia.webp' },
  { name: 'Département d’Eure-et-Loir', logo: 'cd28.webp' },
  { name: 'République du Sénégal', logo: 'senegal.webp' },
  { name: 'CEGIT', logo: 'cegit.webp' },
  { name: 'Geo.RM — Aménagement & information géographique', logo: 'georm.webp' },
  { name: 'ANAT — Agence nationale de l’aménagement du territoire (Sénégal)', logo: 'anat.webp' },
  { name: 'BNSP — Brigade nationale des sapeurs-pompiers (Sénégal)', logo: 'bnsp.webp' },
  { name: 'Police nationale du Sénégal', logo: 'police-senegal.webp' },
  { name: 'Gendarmerie nationale du Sénégal', logo: 'gendarmerie-senegal.webp' },
  { name: 'ASP — Agence d’assistance à la sécurité de proximité (Sénégal)', logo: 'asp-senegal.webp' },
  { name: 'Forces armées sénégalaises', logo: 'armees-senegal.webp' },
]

// Lieux affichés sur la carte interactive
export const places = [
  { name: 'Dijon', coords: [47.322, 5.041], text: 'Base · SDIS de la Côte-d’Or · formations' },
  { name: 'Besançon', coords: [47.238, 6.024], text: 'SDIS du Doubs' },
  { name: 'Auxerre', coords: [47.798, 3.567], text: 'Formations GRETA 89' },
  { name: 'Grenoble', coords: [45.188, 5.724], text: 'Agence d’urbanisme · Département de l’Isère · Master' },
  { name: 'Paris', coords: [48.857, 2.352], text: 'Forums et rencontres professionnelles' },
  { name: 'Toulouse', coords: [43.604, 1.444], text: 'CNES · Ambassadeurs du spatial' },
]

export const gallery = [
  { src: 'sdis-poste-commandement.webp', caption: 'Poste de commandement sapeurs-pompiers — cartographie opérationnelle' },
  { src: 'conference.webp', caption: 'Conférence — prise de parole sur la donnée et les territoires' },
  { src: 'croquis-intervention.webp', caption: 'Présentation du métier de géomaticien, croquée en direct' },
  { src: 'carrefour-eau.webp', caption: 'Carrefour des gestions durables de l’eau — 5ᵉ édition' },
  { src: 'msh-dijon-geobfc.webp', caption: 'Maison des sciences de l’homme de Dijon — pôle GEOBFC' },
  { src: 'openstreetmap.webp', caption: 'OpenStreetMap — cartographie participative' },
  { src: 'diplome-cnes.webp', caption: 'Diplôme des Ambassadeurs du spatial — CNES, 2023' },
  { src: 'bureau.webp', caption: 'Au quotidien : conception et administration de SIG' },
  { src: 'affiche-geointelligence.webp', caption: 'Géointelligence décisionnelle', position: 'top' },
]

// Coordonnées : laissez une valeur vide ('') pour masquer une ligne.
export const contact = {
  email: 'contact@expert-geomatique.fr', // reçoit aussi les messages du formulaire (via FormSubmit)
  // Clé d'accès Web3Forms (publique par conception) : https://web3forms.com
  web3formsKey: '11b7a00f-1a65-4003-87f0-311118c30906', // → contact@expert-geomatique.fr
  linkedin: 'https://www.linkedin.com/in/bathie-ndiaye-131549a4/',
  booking: 'https://cal.com/bn-kbrycg',
  area: 'Dijon · Bourgogne-Franche-Comté — missions en France et à l’international',
  photo: 'bathie-profil.webp',
}
