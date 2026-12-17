import { useEffect, useState, lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Header, Footer } from './components/Sections'
import Home from './pages/Home'

const Demos = lazy(() => import('./pages/Demos'))
const Academie = lazy(() => import('./pages/Academie'))
const Parcours = lazy(() => import('./pages/Parcours'))
const MentionsLegales = lazy(() => import('./pages/Legal').then((m) => ({ default: m.MentionsLegales })))
const CGV = lazy(() => import('./pages/Legal').then((m) => ({ default: m.CGV })))

const initialTheme = () => {
  try {
    const saved = localStorage.getItem('theme')
    if (saved) return saved
  } catch { /* stockage indisponible */ }
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

/** Remonte en haut de page ou défile jusqu'à l'ancre à chaque navigation */
const TITLES = {
  '/': 'Expert Géomatique Conseils — Cabinet de conseil SIG, géodonnées et ingénierie territoriale',
  '/demonstrateurs': 'Démonstrateurs : géocodage BAN, itinéraires OSRM et isochrones Valhalla — Expert Géomatique Conseils',
  '/sig-academie': 'SIG Académie — Formations SIG, QGIS, PostGIS, FME et analyse réseau | Expert Géomatique Conseils',
  '/parcours': 'Parcours de Bathie Ndiaye — Ingénieur géomaticien, chef SIG et administrateur des données',
  '/mentions-legales': 'Mentions légales et confidentialité — Expert Géomatique Conseils',
  '/conditions-generales-de-vente': 'Conditions générales de vente — Expert Géomatique Conseils',
}

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => { document.title = TITLES[pathname] ?? TITLES['/'] }, [pathname])
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return }
    let tries = 0
    const tick = () => {
      const el = document.getElementById(hash.slice(1))
      if (el) el.scrollIntoView({ behavior: 'smooth' })
      else if (tries++ < 20) setTimeout(tick, 50)
    }
    tick()
  }, [pathname, hash])
  return null
}

export default function App() {
  const [theme, setTheme] = useState(initialTheme)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch { /* ignore */ }
  }, [theme])

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <ScrollManager />
      <a href="#contenu" className="skip">Aller au contenu</a>
      <Header theme={theme} toggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <main id="contenu">
        <Suspense fallback={<div className="page-loading" />}>
          <Routes>
            <Route path="/demonstrateurs" element={<Demos />} />
            <Route path="/sig-academie" element={<Academie />} />
            <Route path="/parcours" element={<Parcours />} />
            <Route path="/mentions-legales" element={<MentionsLegales />} />
            <Route path="/conditions-generales-de-vente" element={<CGV />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
