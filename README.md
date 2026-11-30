# Portfolio — Bathie Ndiaye

Ingénieur Géomaticien · Consultant en SIG, données et ingénierie territoriale
Expert en géointelligence décisionnelle et cartographie opérationnelle.

🌐 **https://bathie18.github.io/portfolio/**

## Stack
- [Vite](https://vite.dev) + React 19
- [Leaflet](https://leafletjs.com) / react-leaflet (carte des terrains d'intervention, fond CARTO / OpenStreetMap)
- Thème clair / sombre, animations au défilement, filtres de projets, galerie avec visionneuse
- Déploiement automatique sur GitHub Pages via GitHub Actions

## Mettre à jour le contenu
Tout le contenu (textes, projets, parcours, compétences, lieux de la carte, galerie, coordonnées)
se trouve dans **`src/data/profile.js`**. Les photos sont dans **`public/images/`** (format WebP).

Modifier un fichier directement sur GitHub (icône ✏️) puis valider : le site se redéploie en ~1 minute.

## Développement local
```bash
npm install
npm run dev      # http://localhost:5173/portfolio/
npm run build    # génère dist/
```

## Première mise en ligne
Settings → Pages → **Source : GitHub Actions**.
