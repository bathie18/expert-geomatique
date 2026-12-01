import { Link } from 'react-router-dom'
import { Hero, About, Expertise, Projects, Journey, Gallery, Contact } from '../components/Sections'
import { Icon, Reveal, SectionHead } from '../components/ui'

function Showcase() {
  return (
    <section className="section section-alt" id="demonstrations">
      <div className="container">
        <SectionHead kicker="Convaincre par la démonstration" title="Décrire les compétences… et les montrer"
          text="Testez en direct quelques savoir-faire, puis découvrez les formations de la SIG Académie." />
        <div className="showcase">
          <Reveal>
            <Link to="/demonstrateurs" className="showcase-card demo">
              <span className="showcase-icon"><Icon name="route" size={28} /></span>
              <h3>Démonstrateurs</h3>
              <p>Géocodage direct et inverse (BAN, Nominatim), calcul d'itinéraires (OSRM) et isochrones (Valhalla), sur une carte interactive.</p>
              <span className="showcase-link">Essayer les démonstrateurs <Icon name="arrow" size={18} /></span>
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <Link to="/sig-academie" className="showcase-card academy">
              <span className="showcase-icon"><Icon name="graduation" size={28} /></span>
              <h3>SIG Académie</h3>
              <p>Des formations concrètes, du premier pas sous QGIS à l'automatisation, aux bases de données spatiales et à l'analyse réseau.</p>
              <span className="showcase-link">Voir les formations <Icon name="arrow" size={18} /></span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Expertise />
      <Projects />
      <Showcase />
      <Journey />
      <Gallery />
      <Contact />
    </>
  )
}
