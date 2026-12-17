// ─────────────────────────────────────────────────────────────
//  Référencement : génère après le build une vraie page HTML par
//  adresse (sig-academie.html, etc.) avec son titre, sa
//  description, son URL canonique, un résumé lisible sans
//  JavaScript et des données structurées, puis le sitemap.xml.
//  Sans cela, GitHub Pages répond « 404 » aux robots sur ces pages.
// ─────────────────────────────────────────────────────────────
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { formations, academie } from '../src/data/academie.js'
import { services, themes, projects } from '../src/data/profile.js'
import { cae, legalSections, privacySections, cgv, cgvIntro, cloudflareToken } from '../src/data/legal.js'

const SITE = 'https://expert-geomatique.fr'
const DIST = 'dist'
const today = new Date().toISOString().slice(0, 10)
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const org = {
  '@type': 'ProfessionalService',
  '@id': `${SITE}/#egc`,
  name: 'Expert Géomatique Conseils',
  alternateName: 'EGC',
  description: 'Cabinet de conseil SIG, géodonnées et ingénierie territoriale : conception et administration de SIG, gouvernance des données, cartographie opérationnelle, géointelligence décisionnelle, analyse réseau, géomarketing et formation.',
  url: `${SITE}/`,
  logo: `${SITE}/images/logo-egc.webp`,
  image: `${SITE}/images/og-egc.png`,
  email: 'contact@expert-geomatique.fr',
  address: { '@type': 'PostalAddress', addressLocality: 'Dijon', addressRegion: 'Bourgogne-Franche-Comté', addressCountry: 'FR' },
  areaServed: ['France', 'Afrique'],
  knowsAbout: ['Système d’information géographique (SIG)', 'Géodonnées', 'Ingénierie territoriale', 'Gouvernance des données', 'Cartographie opérationnelle', 'Géointelligence', 'Géomarketing', 'Analyse réseau', 'Géocodage', 'QGIS', 'PostGIS', 'WebSIG'],
  founder: { '@id': `${SITE}/#bathie-ndiaye` },
  sameAs: ['https://www.linkedin.com/in/bathie-ndiaye-131549a4/'],
}
const person = {
  '@type': 'Person',
  '@id': `${SITE}/#bathie-ndiaye`,
  name: 'Bathie Ndiaye',
  jobTitle: 'Ingénieur géomaticien, consultant SIG, géodonnées et ingénierie territoriale',
  worksFor: { '@id': `${SITE}/#egc` },
  url: `${SITE}/`,
  sameAs: ['https://www.linkedin.com/in/bathie-ndiaye-131549a4/'],
}

const list = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`

const routes = [
  {
    path: '/',
    title: 'Expert Géomatique Conseils — Cabinet de conseil SIG, géodonnées et ingénierie territoriale',
    description: 'Expert Géomatique Conseils (Bathie Ndiaye) : cabinet de conseil SIG, géodonnées et ingénierie territoriale. Conception de SIG, gouvernance des données, cartographie opérationnelle, analyse réseau, géomarketing et formations SIG.',
    priority: '1.0',
    jsonld: [org, person],
    summary: `<h1>Expert Géomatique Conseils — Cabinet de conseil SIG, géodonnées et ingénierie territoriale</h1>
<p>Bathie Ndiaye, ingénieur géomaticien, accompagne les collectivités, les services de secours, les entreprises et les organisations pour transformer leurs données en décisions.</p>
<h2>Domaines d'expertise</h2>${list(themes.map((t) => `${t.title} : ${t.text}`))}
<h2>Prestations</h2>${list(services.map((s) => `${s.title} : ${s.text}`))}
<h2>Réalisations</h2>${list(projects.map((p) => `${p.title} — ${p.text}`))}
<p><a href="/demonstrateurs">Démonstrateurs</a> · <a href="/sig-academie">SIG Académie</a> · <a href="/parcours">Parcours</a> · Contact : contact@expert-geomatique.fr · <a href="/mentions-legales">Mentions légales</a> · <a href="/conditions-generales-de-vente">CGV</a></p>`,
  },
  {
    path: '/demonstrateurs',
    title: 'Démonstrateurs : géocodage BAN, itinéraires OSRM et isochrones Valhalla — Expert Géomatique Conseils',
    description: 'Testez en ligne le géocodage direct et inverse (BAN, Nominatim), le calcul d’itinéraire (OSRM) et les isochrones (Valhalla) : des briques d’analyse réseau et de géocodage déployées par Expert Géomatique Conseils.',
    priority: '0.8',
    jsonld: [{
      '@type': 'WebPage', name: 'Démonstrateurs géocodage et analyse réseau', url: `${SITE}/demonstrateurs`,
      about: ['Géocodage', 'Analyse réseau', 'Isochrones', 'Routage'], publisher: { '@id': `${SITE}/#egc` },
    }, org],
    summary: `<h1>Démonstrateurs : convaincre par la démonstration</h1>
<p>Trois briques testables en direct sur une carte interactive, avec des services publics et des données ouvertes.</p>
${list(['Géocodage direct et inverse : Base Adresse Nationale (Géoplateforme IGN) et Nominatim (OpenStreetMap)', 'Calcul d’itinéraire en voiture, à vélo et à pied avec OSRM', 'Isochrones (zones atteignables en 10, 20 et 30 minutes) avec Valhalla'])}
<p>Cas d’usage : couverture opérationnelle des secours, zones de chalandise, accessibilité des services publics, matrices origine-destination.</p>`,
  },
  {
    path: '/sig-academie',
    title: 'SIG Académie — Formations SIG, QGIS, PostGIS, FME et analyse réseau | Expert Géomatique Conseils',
    description: `Formations SIG pratiques : QGIS, analyse spatiale, bases de données PostGIS, WebSIG, FME, PyQGIS, routing et Network Analyst, géomarketing, géocodage, acculturation à la donnée. Intra ou inter, présentiel ou distanciel. Formations dispensées dans le cadre de la CAE Bourgogne, certifiée Qualiopi.`,
    priority: '0.9',
    jsonld: [{
      '@type': 'ItemList', name: 'SIG Académie — catalogue des formations', url: `${SITE}/sig-academie`,
      itemListElement: formations.map((f, i) => ({
        '@type': 'ListItem', position: i + 1,
        item: {
          '@type': 'Course', name: f.title, description: `${f.audience} Objectifs : ${f.objectives.join(' ; ')}.`,
          provider: { '@type': 'Organization', name: 'Expert Géomatique Conseils', url: `${SITE}/` },
          inLanguage: 'fr', educationalLevel: f.level, timeRequired: f.duration,
        },
      })),
    }],
    summary: `<h1>SIG Académie : se former aux SIG, à la donnée et à l’analyse spatiale</h1>
<p>${esc(academie.intro)}</p>
${formations.map((f) => `<h2>${esc(f.title)}</h2><p>Niveau : ${esc(f.level)} · Durée : ${esc(f.duration)}. ${esc(f.audience)}</p>${list(f.program)}`).join('\n')}`,
  },
  {
    path: '/parcours',
    title: 'Parcours de Bathie Ndiaye — Ingénieur géomaticien, chef SIG et administrateur des données',
    description: 'Plus de treize ans en géomatique : chef SIG et administrateur des données en SDIS, conseil départemental de l’Isère, agence d’urbanisme de Grenoble, Irstea ; formation en géomatique et ingénierie territoriale.',
    priority: '0.6',
    jsonld: [person],
    summary: `<h1>Parcours : plus de treize ans au service des territoires</h1>
<p>Services d’incendie et de secours, conseil départemental, agence d’urbanisme, institut de recherche : un parcours construit sur le terrain.</p>`,
  },
  {
    path: '/mentions-legales',
    title: 'Mentions légales et confidentialité — Expert Géomatique Conseils',
    description: `Mentions légales du site expert-geomatique.fr : éditeur (${cae.name}), hébergement, activité de formation, propriété intellectuelle et politique de confidentialité.`,
    priority: '0.3',
    jsonld: [{ '@type': 'WebPage', name: 'Mentions légales et confidentialité', url: `${SITE}/mentions-legales`, publisher: { '@id': `${SITE}/#egc` } }],
    summary: `<h1>Mentions légales et confidentialité</h1>
${[...legalSections, ...privacySections].map((x) => `<h2>${esc(x.title)}</h2>${x.paragraphs.map((t) => `<p>${esc(t)}</p>`).join('')}`).join('\n')}`,
  },
  {
    path: '/conditions-generales-de-vente',
    title: 'Conditions générales de vente — Expert Géomatique Conseils',
    description: 'Conditions générales de vente de la CAE Bourgogne applicables aux prestations de conseil, de réalisation et de formation d’Expert Géomatique Conseils.',
    priority: '0.3',
    jsonld: [{ '@type': 'WebPage', name: 'Conditions générales de vente', url: `${SITE}/conditions-generales-de-vente`, publisher: { '@id': `${SITE}/#egc` } }],
    summary: `<h1>Conditions générales de vente</h1><p>${esc(cgvIntro)}</p>
${cgv.map((x) => `<h2>${esc(x.title)}</h2><p>${esc(x.text)}</p>`).join('\n')}`,
  },
]

// Statistiques de visites sans cookie (Cloudflare Web Analytics), si un jeton est défini
const beacon = cloudflareToken
  ? `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='${JSON.stringify({ token: cloudflareToken, spa: true })}'></script>\n  `
  : ''
const template = readFileSync(join(DIST, 'index.html'), 'utf8').replace('</head>', `  ${beacon}</head>`)

for (const r of routes) {
  const url = `${SITE}${r.path === '/' ? '/' : r.path}`
  const ld = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': r.jsonld })}</script>`
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(r.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${esc(r.description)}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${esc(r.title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${esc(r.description)}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`)
    .replace('</head>', `    ${ld}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root"><div class="seo-fallback">${r.summary}</div></div>`)
  // /sig-academie → sig-academie.html : GitHub Pages le sert sans redirection
  writeFileSync(r.path === '/' ? join(DIST, 'index.html') : join(DIST, `${r.path.slice(1)}.html`), html)
}

// Page 404 : coquille sans contenu, non indexable
writeFileSync(join(DIST, '404.html'),
  template.replace('</head>', '    <meta name="robots" content="noindex" />\n  </head>'))

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${SITE}${r.path === '/' ? '/' : r.path}</loc><lastmod>${today}</lastmod><priority>${r.priority}</priority></url>`).join('\n')}
</urlset>
`
writeFileSync(join(DIST, 'sitemap.xml'), sitemap)
console.log(`SEO : ${routes.length} pages générées + sitemap.xml + 404.html`)
