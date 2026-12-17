import { Link } from 'react-router-dom'
import { Reveal, asset } from '../components/ui'
import { legalSections, privacySections, cgv, cgvIntro } from '../data/legal'

const Block = ({ s }) => (
  <div className="legal-block">
    <h2>{s.title}</h2>
    {(s.paragraphs ?? [s.text]).map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
  </div>
)

export function MentionsLegales() {
  return (
    <section className="page legal">
      <div className="container">
        <Reveal className="page-head">
          <span className="kicker">Informations légales</span>
          <h1>Mentions légales et confidentialité</h1>
          <p>Qui édite ce site, comment vos données sont traitées et quels sont vos droits.</p>
        </Reveal>
        <div className="legal-body">
          {legalSections.map((s) => <Block key={s.title} s={s} />)}
          <div className="legal-logo">
            <img src={asset('logos/cae-qualiopi.webp')} alt="CAE Bourgogne, coopérative d’entrepreneurs-salariés — certifiée Qualiopi, processus certifié, République française, au titre des actions de formation et des bilans de compétences" width="763" height="260" loading="lazy" />
          </div>
          <h2 id="confidentialite" className="legal-part">Politique de confidentialité</h2>
          {privacySections.map((s) => <Block key={s.title} s={s} />)}
          <p className="legal-foot">Conditions applicables aux prestations : <Link to="/conditions-generales-de-vente">conditions générales de vente</Link>.</p>
        </div>
      </div>
    </section>
  )
}

export function CGV() {
  return (
    <section className="page legal">
      <div className="container">
        <Reveal className="page-head">
          <span className="kicker">Informations légales</span>
          <h1>Conditions générales de vente</h1>
          <p>{cgvIntro}</p>
        </Reveal>
        <div className="legal-body">
          {cgv.map((s) => <Block key={s.title} s={s} />)}
          <p className="legal-foot">Voir aussi les <Link to="/mentions-legales">mentions légales et la politique de confidentialité</Link>.</p>
        </div>
      </div>
    </section>
  )
}
