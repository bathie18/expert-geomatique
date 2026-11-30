import { useEffect, useState } from 'react'
import { Header, Hero, About, Expertise, Projects, Journey, Gallery, Contact, Footer } from './components/Sections'

const initialTheme = () => {
  try {
    const saved = localStorage.getItem('theme')
    if (saved) return saved
  } catch { /* stockage indisponible */ }
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

export default function App() {
  const [theme, setTheme] = useState(initialTheme)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch { /* ignore */ }
  }, [theme])

  return (
    <>
      <a href="#apropos" className="skip">Aller au contenu</a>
      <Header theme={theme} toggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Projects />
        <Journey />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
