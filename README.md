# Expert Géomatique Conseils — Bathie Ndiaye

Ingénieur Géomaticien · Consultant en SIG, données et ingénierie territoriale
Expert en géointelligence décisionnelle et cartographie opérationnelle.

🌐 **https://expert-geomatique.fr**

## Stack
- [Vite](https://vite.dev) + React 19
- [Leaflet](https://leafletjs.com) / react-leaflet (carte des terrains d'intervention, fond CARTO / OpenStreetMap)
- Thème clair / sombre, animations au défilement, filtres de projets, galerie avec visionneuse
- Déploiement automatique sur GitHub Pages via GitHub Actions

## Pages
- `/` : accueil (profils, expertises, prestations, réalisations, parcours, contact)
- `/demonstrateurs` : géocodage BAN (Géoplateforme IGN) / Nominatim, itinéraires OSRM, isochrones Valhalla
- `/sig-academie` : catalogue des formations (`src/data/academie.js`)
- `/parcours` : expériences et formation (accessible depuis la section Références)

Les démonstrateurs utilisent les serveurs publics (Géoplateforme IGN, OSMF, FOSSGIS) : usage raisonnable,
≈ 1 requête/s pour OSRM, Valhalla et Nominatim. Les URL sont centralisées dans `src/lib/geoApi.js`
pour basculer facilement vers vos propres instances.

## Référencement
Après chaque build, `scripts/seo.mjs` génère une page HTML par adresse (`sig-academie.html`, etc.) avec
titre, description, URL canonique, résumé lisible sans JavaScript et données structurées schema.org,
ainsi que `sitemap.xml`. Pour une nouvelle page, ajoutez-la dans ce script et dans `TITLES` (`src/App.jsx`).

## Mettre à jour le contenu
Tout le contenu (textes, projets, parcours, compétences, lieux de la carte, galerie, coordonnées)
se trouve dans **`src/data/profile.js`**. Les photos sont dans **`public/images/`** (format WebP).

Modifier un fichier directement sur GitHub (icône ✏️) puis valider : le site se redéploie en ~1 minute.

## Développement local
```bash
npm install
npm run dev      # http://localhost:5173/
npm run build    # génère dist/
```

## Mise en ligne
Settings → Pages → **Source : GitHub Actions**, domaine personnalisé `expert-geomatique.fr` (fichier `public/CNAME`).
DNS (OVH) : 4 enregistrements A vers 185.199.108-111.153 et CNAME `www` → `bathie18.github.io.`

## Pages légales et statistiques
- `/mentions-legales` (avec politique de confidentialité) et `/conditions-generales-de-vente` : contenu dans `src/data/legal.js` (informations CAE Bourgogne, CGV des factures).
- Bloc CAE Bourgogne / Qualiopi sur la SIG Académie (`public/images/logos/cae-qualiopi.webp`).
- Statistiques Cloudflare Web Analytics : renseigner `cloudflareToken` dans `src/data/legal.js` ; le script est alors ajouté à toutes les pages au build.
