import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon, Reveal, asset } from '../components/ui'
import { academie, formations, levels } from '../data/academie'
import { contact } from '../data/profile'

function FormationCard({ f }) {
  const [open, setOpen] = useState(false)
  const devis = `/?sujet=${encodeURIComponent(`Formation : ${f.title}`)}#contact`
  return (
    <article className={`formation ${open ? 'is-open' : ''}`}>
      <div className="formation-top">
        <span className={`level level-${f.level.toLowerCase()}`}>{f.level}</span>
        <span className="duration"><Icon name="calendar" size={15} /> {f.duration}</span>
      </div>
      <h3>{f.title}</h3>
      <p className="formation-audience">{f.audience}</p>
      <div className="tags">{f.tools.map((t) => <span key={t}>{t}</span>)}</div>
      {open && (
        <div className="formation-details">
          <h4>Objectifs</h4>
          <ul>{f.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
          <h4>Programme</h4>
          <ol>{f.program.map((o) => <li key={o}>{o}</li>)}</ol>
          <h4>Prérequis</h4>
          <p>{f.prerequisites}</p>
        </div>
      )}
      <div className="formation-actions">
        <button className="linklike" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? 'Masquer le programme' : 'Voir le programme'}
        </button>
        {f.demo && <Link className="linklike" to={`/demonstrateurs#${f.demo}`}>Voir la démo</Link>}
        <Link className="btn btn-primary small" to={devis}>Demander un devis</Link>
      </div>
    </article>
  )
}

export default function Academie() {
  const [level, setLevel] = useState('Tous')
  const list = useMemo(() => (level === 'Tous' ? formations : formations.filter((f) => f.level === level)), [level])
  return (
    <section className="page">
      <div className="topo" aria-hidden="true" />
      <div className="container">
        <Reveal className="page-head">
          <span className="kicker">SIG Académie</span>
          <h1>Se former aux SIG, à la donnée et à l'analyse spatiale</h1>
          <p>{academie.intro}</p>
        </Reveal>

        <div className="formats">
          {academie.formats.map((x, i) => (
            <Reveal key={x.title} className="format" delay={i * 70}>
              <span className="theme-icon"><Icon name={x.icon} size={20} /></span>
              <div><strong>{x.title}</strong><p>{x.text}</p></div>
            </Reveal>
          ))}
        </div>

        <Reveal className="qualiopi">
          <div className="qualiopi-logo">
            <img src={asset('logos/cae-qualiopi.webp')} alt="CAE Bourgogne — certifiée Qualiopi, processus certifié, République française, au titre des actions de formation et des bilans de compétences" width="763" height="260" loading="lazy" />
          </div>
          <div>
            <strong>SIG Académie d’Expert Géomatique Conseils</strong>
            <p>La SIG Académie d’EGC propose des formations spécialisées en SIG, cartographie, gestion des données, automatisation des traitements et management territorial, dispensées dans le cadre de la CAE Bourgogne, coopérative d’entrepreneurs-salariés certifiée Qualiopi au titre des actions de formation.</p>
          </div>
        </Reveal>

        <div className="filters academy-filters" role="tablist" aria-label="Filtrer par niveau">
          {levels.map((l) => (
            <button key={l} role="tab" aria-selected={level === l} className={level === l ? 'is-active' : ''}
              onClick={() => setLevel(l)}>{l}</button>
          ))}
          <span className="filters-count">{list.length} formation{list.length > 1 ? 's' : ''}</span>
        </div>

        <div className="formations">
          {list.map((f) => <FormationCard key={f.id} f={f} />)}
        </div>

        <div className="demo-cta">
          <div>
            <h3>Une formation sur mesure ?</h3>
            <p>{academie.references} Chaque programme peut être adapté à votre métier, à vos outils et à vos propres données.</p>
          </div>
          <div className="cta-buttons">
            <Link className="btn btn-primary" to="/?sujet=Formation%20sur%20mesure#contact">Écrire <Icon name="arrow" size={18} /></Link>
            <a className="btn btn-ghost" href={contact.booking} target="_blank" rel="noreferrer"><Icon name="calendar" size={18} /> Prendre rendez-vous</a>
          </div>
        </div>
      </div>
    </section>
  )
}
