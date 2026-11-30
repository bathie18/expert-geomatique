import { useEffect, useMemo, useState } from 'react'
import {
  identity, stats, about, profiles, services, projects, projectCategories,
  experiences, skills, gallery, contact,
} from '../data/profile'
import { Icon, Reveal, Counter, SectionHead, asset } from './ui'
import InterventionMap from './InterventionMap'

/* ───────── En-tête ───────── */
const NAV = [
  ['apropos', 'À propos'], ['expertises', 'Expertises'], ['projets', 'Projets'],
  ['parcours', 'Parcours'], ['galerie', 'En images'], ['contact', 'Contact'],
]

export function Header({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
    }, { rootMargin: '-45% 0px -50% 0px' })
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">BN</span>
          <span className="brand-text">Bathie <strong>Ndiaye</strong></span>
        </a>
        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Navigation principale">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'is-active' : ''}
              onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-btn" onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <button className="icon-btn menu-btn" onClick={() => setOpen(!open)}
            aria-label="Menu" aria-expanded={open}>
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  )
}

/* ───────── Hero ───────── */
function RotatingRole() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % identity.roles.length), 2800)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="rotating" aria-live="polite">
      <span key={i} className="rotating-item">{identity.roles[i]}</span>
    </span>
  )
}

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="topo" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <Reveal as="p" className="eyebrow"><Icon name="pin" size={16} /> {identity.location}</Reveal>
          <Reveal as="h1" delay={80}>
            {identity.firstName} <span className="accent">{identity.lastName}</span>
          </Reveal>
          <Reveal as="p" className="hero-role" delay={160}><RotatingRole /></Reveal>
          <Reveal as="p" className="hero-pitch" delay={240}>{identity.pitch}</Reveal>
          <Reveal className="hero-cta" delay={320}>
            <a href="#projets" className="btn btn-primary">Voir mes réalisations <Icon name="arrow" size={18} /></a>
            <a href="#contact" className="btn btn-ghost">Me contacter</a>
          </Reveal>
          <Reveal as="ul" className="values" delay={400}>
            {identity.values.map((v) => <li key={v}><Icon name="check" size={16} />{v}</li>)}
          </Reveal>
        </div>
        <Reveal className="hero-visual" delay={200}>
          <div className="photo-frame">
            <img src={asset('portrait.webp')} alt="Bathie Ndiaye à son poste de travail" width="780" height="975" fetchpriority="high" />
          </div>
          <div className="floating-card card-a">
            <strong>SIG · WebSIG · IDG</strong><span>Conception & administration</span>
          </div>
          <div className="floating-card card-b">
            <strong>Géointelligence</strong><span>Cartographie de crise</span>
          </div>
        </Reveal>
      </div>
      <div className="container">
        <div className="stats">
          {stats.map((s, i) => (
            <Reveal key={s.label} className="stat" delay={i * 90}>
              <strong><Counter {...s} /></strong><span>{s.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────── À propos ───────── */
export function About() {
  return (
    <section className="section" id="apropos">
      <div className="container about-grid">
        <Reveal className="about-media">
          <img src={asset('conference.webp')} alt="Bathie Ndiaye en conférence" loading="lazy" />
          <blockquote>« {identity.motto} »</blockquote>
        </Reveal>
        <div>
          <SectionHead kicker="À propos" title="Faire parler la donnée géographique pour mieux décider" />
          {about.paragraphs.map((p, i) => <Reveal as="p" key={i} delay={i * 80} className="lead">{p}</Reveal>)}
          <Reveal as="ul" className="highlights" delay={200}>
            {about.highlights.map((h) => <li key={h}><Icon name="check" size={18} />{h}</li>)}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ───────── Expertises ───────── */
export function Expertise() {
  return (
    <section className="section section-alt" id="expertises">
      <div className="container">
        <SectionHead kicker="Expertises" title="Deux profils complémentaires"
          text="De la conception d'un SIG à son usage en situation de crise : une même exigence de fiabilité de la donnée." />
        <div className="profiles">
          {profiles.map((p, i) => (
            <Reveal key={p.id} className={`profile-card profile-${p.id}`} delay={i * 120}>
              <span className="chip">{p.tag}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <ul>{p.points.map((x) => <li key={x}><Icon name="check" size={16} />{x}</li>)}</ul>
            </Reveal>
          ))}
        </div>
        <h3 className="sub-title">Mes prestations</h3>
        <div className="services">
          {services.map((s, i) => (
            <Reveal key={s.title} className="service" delay={i * 100}>
              <div className="service-icon"><Icon name={s.icon} size={26} /></div>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
              <div className="tags">{s.items.map((t) => <span key={t}>{t}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────── Projets ───────── */
export function Projects() {
  const [cat, setCat] = useState('Tous')
  const list = useMemo(() => (cat === 'Tous' ? projects : projects.filter((p) => p.category === cat)), [cat])
  return (
    <section className="section" id="projets">
      <div className="container">
        <SectionHead kicker="Projets" title="Réalisations et solutions"
          text="Plateformes, observatoires, outils d'aide à la décision et formations : une sélection de travaux." />
        <div className="filters" role="tablist">
          {projectCategories.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c}
              className={cat === c ? 'is-active' : ''} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        <div className="projects">
          {list.map((p) => (
            <article key={p.title} className="project">
              <span className="project-cat">{p.category}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
              {p.link && (
                <a href={p.link} target="_blank" rel="noreferrer" className="project-link">
                  Découvrir <Icon name="arrow" size={16} />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────── Parcours & compétences ───────── */
export function Journey() {
  return (
    <section className="section section-alt" id="parcours">
      <div className="container journey-grid">
        <div>
          <SectionHead kicker="Parcours" title="Plus de dix ans au service des territoires" />
          <ol className="timeline">
            {experiences.map((e, i) => (
              <Reveal as="li" key={e.title} delay={i * 70}>
                <span className="t-period">{e.period}</span>
                <h3>{e.title}</h3>
                {e.org && <p className="t-org">{e.org}</p>}
                <p>{e.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
        <div>
          <SectionHead kicker="Compétences" title="Boîte à outils" />
          <div className="skills">
            {skills.map((g, i) => (
              <Reveal key={g.group} className="skill-group" delay={i * 80}>
                <h3>{g.group}</h3>
                <div className="tags">{g.items.map((t) => <span key={t}>{t}</span>)}</div>
              </Reveal>
            ))}
          </div>
          <Reveal className="map-card">
            <h3>Terrains d'intervention</h3>
            <InterventionMap />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ───────── Galerie ───────── */
export function Gallery() {
  const [idx, setIdx] = useState(null)
  useEffect(() => {
    if (idx === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setIdx(null)
      if (e.key === 'ArrowRight') setIdx((i) => (i + 1) % gallery.length)
      if (e.key === 'ArrowLeft') setIdx((i) => (i - 1 + gallery.length) % gallery.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [idx])
  return (
    <section className="section" id="galerie">
      <div className="container">
        <SectionHead kicker="En images" title="Sur le terrain, en salle, en conférence" />
        <div className="gallery">
          {gallery.map((g, i) => (
            <Reveal key={g.src} delay={i * 60}>
              <button className="g-item" onClick={() => setIdx(i)} aria-label={`Agrandir : ${g.caption}`}>
                <img src={asset(g.src)} alt={g.caption} loading="lazy" style={g.position ? { objectPosition: g.position } : undefined} />
                <span>{g.caption}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      {idx !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setIdx(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={asset(gallery[idx].src)} alt={gallery[idx].caption} />
            <figcaption>{gallery[idx].caption}</figcaption>
          </figure>
          <button className="icon-btn lb-close" aria-label="Fermer" onClick={() => setIdx(null)}><Icon name="close" /></button>
        </div>
      )}
    </section>
  )
}

/* ───────── Contact ───────── */
export function Contact() {
  const rows = [
    contact.email && { icon: 'mail', label: contact.email, href: `mailto:${contact.email}` },
    contact.phone && { icon: 'phone', label: contact.phone, href: `tel:${contact.phone.replace(/\s/g, '')}` },
    contact.linkedin && { icon: 'link', label: 'LinkedIn', href: contact.linkedin },
    contact.github && { icon: 'github', label: 'GitHub', href: contact.github },
    contact.website && { icon: 'globe', label: 'cegitgroup.com', href: contact.website },
  ].filter(Boolean)

  const [form, setForm] = useState({ name: '', subject: '', message: '' })
  const send = (e) => {
    e.preventDefault()
    const body = `${form.message}\n\n— ${form.name}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section className="section contact" id="contact">
      <div className="topo" aria-hidden="true" />
      <div className="container contact-grid">
        <div>
          <SectionHead kicker="Contact" title="Un projet SIG, une donnée à valoriser, une formation ?"
            text="Échangeons sur votre besoin : diagnostic, prototype démonstrateur ou accompagnement sur la durée." />
          <ul className="contact-list">
            {rows.map((r) => (
              <li key={r.label}>
                <a href={r.href} target={r.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                  <span className="c-icon"><Icon name={r.icon} /></span>{r.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        {contact.email && (
          <Reveal as="form" className="contact-form" onSubmit={send}>
            <label>Nom<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
            <label>Objet<input required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} /></label>
            <label>Message<textarea required rows="5" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></label>
            <button className="btn btn-primary" type="submit">Envoyer <Icon name="arrow" size={18} /></button>
          </Reveal>
        )}
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Bathie Ndiaye — {identity.title}, {identity.subtitle.toLowerCase()}</span>
        <a href="#top">Haut de page ↑</a>
      </div>
    </footer>
  )
}
