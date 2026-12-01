import { Link } from 'react-router-dom'
import { Reveal } from '../components/ui'
import { Timeline, Education } from '../components/Sections'

export default function Parcours() {
  return (
    <section className="page">
      <div className="topo" aria-hidden="true" />
      <div className="container">
        <Reveal className="page-head">
          <span className="kicker">Parcours</span>
          <h1>Plus de treize ans au service des territoires</h1>
          <p>Services d'incendie et de secours, conseil départemental, agence d'urbanisme, institut de recherche : un parcours construit sur le terrain, au plus près des décideurs et des équipes opérationnelles.</p>
        </Reveal>
        <div className="parcours-grid">
          <div>
            <h2 className="sub-title small first">Expériences</h2>
            <Timeline />
          </div>
          <div>
            <h2 className="sub-title small first">Formation</h2>
            <Education />
            <div className="demo-cta compact">
              <div>
                <h3>Travaillons ensemble</h3>
                <p>Un projet SIG, une donnée à valoriser, une formation ?</p>
              </div>
              <Link className="btn btn-primary" to="/#contact">Me contacter</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
