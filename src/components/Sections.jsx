import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import {
  identity, stats, about, profiles, themes, services, catalogue, method, sectors,
  projects, projectCategories, projectsIntro, experiences, education, skills,
  trustedBy, gallery, contact,
} from '../data/profile'
import { Icon, Reveal, Counter, SectionHead, asset } from './ui'
import InterventionMap from './InterventionMap'

/* ───────── En-tête ───────── */
const NAV = [
  { id: 'apropos', label: 'À propos' },
  { id: 'expertises', label: 'Expertises' },
  { id: 'projets', label: 'Réalisations' },
  { page: '/demonstrateurs', label: 'Démonstrateurs' },
  { page: '/sig-academie', label: 'SIG Académie' },
  { id: 'references', label: 'Références' },
  { id: 'contact', label: 'Contact' },
]

export function Header({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const onHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      if (window.scrollY < 200) setActive('')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    if (!onHome) return () => window.removeEventListener('scroll', onScroll)
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.isIntersecting && window.scrollY > 200 && setActive(e.target.id))
    }, { rootMargin: '-45% 0px -50% 0px' })
    const t = setTimeout(() => NAV.forEach(({ id }) => { const el = id && document.getElementById(id); if (el) io.observe(el) }), 300)
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); clearTimeout(t) }
  }, [onHome])

  return (
    <header className={`header ${scrolled || !onHome ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="Expert Géomatique Conseils, accueil" onClick={() => { setOpen(false); window.scrollTo(0, 0) }}>
          <img className="brand-logo" src={asset('logo-egc-icone.webp')} alt="" width="40" height="39" />
          <span className="brand-text">
            <strong>Expert Géomatique</strong>
            <small>Conseils</small>
          </span>
        </Link>
        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Navigation principale">
          {NAV.map((n) => {
            const isActive = n.page ? pathname === n.page : onHome && active === n.id
            return (
              <Link key={n.label} to={n.page ?? `/#${n.id}`}
                className={`${isActive ? 'is-active' : ''} ${n.page ? 'nav-page' : ''}`}
                onClick={() => setOpen(false)}>{n.label}</Link>
            )
          })}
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
            <span className="sr-only"> — Expert Géomatique Conseils, cabinet de conseil SIG, géodonnées et ingénierie territoriale</span>
          </Reveal>
          <Reveal as="p" className="hero-role" delay={160}><RotatingRole /></Reveal>
          <Reveal as="p" className="hero-pitch" delay={240}>{identity.pitch}</Reveal>
          <Reveal className="hero-cta" delay={320}>
            <a href="#projets" className="btn btn-primary">Voir mes réalisations <Icon name="arrow" size={18} /></a>
            <a href={contact.booking} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <Icon name="calendar" size={18} /> Prendre rendez-vous
            </a>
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
          <SectionHead kicker="À propos" title="Faire parler la donnée pour mieux décider" />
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
  const [openCat, setOpenCat] = useState(false)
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

        <h3 className="sub-title">Domaines d'expertise</h3>
        <div className="themes">
          {themes.map((t, i) => (
            <Reveal key={t.title} className="theme" delay={(i % 4) * 70}>
              <span className="theme-icon"><Icon name={t.icon} size={22} /></span>
              <h4>{t.title}</h4>
              <p>{t.text}</p>
            </Reveal>
          ))}
        </div>

        <h3 className="sub-title">Mes prestations</h3>
        <div className="services">
          {services.map((s, i) => (
            <Reveal key={s.title} className="service" delay={i * 90}>
              <div className="service-icon"><Icon name={s.icon} size={26} /></div>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
              <div className="tags">{s.items.map((t) => <span key={t}>{t}</span>)}</div>
            </Reveal>
          ))}
        </div>

        <div className={`catalogue ${openCat ? 'is-open' : ''}`}>
          <button className="catalogue-toggle" onClick={() => setOpenCat(!openCat)} aria-expanded={openCat}>
            Catalogue détaillé des prestations <span>{openCat ? '−' : '+'}</span>
          </button>
          {openCat && (
            <div className="catalogue-grid">
              {catalogue.map((c) => (
                <div key={c.group} className="catalogue-group">
                  <h4>{c.group}</h4>
                  <ul>{c.items.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="catalogue-cta"><Link to="/sig-academie">Découvrir le programme détaillé des formations de la SIG Académie <Icon name="arrow" size={16} /></Link></p>

        <h3 className="sub-title">Ma méthode</h3>
        <ol className="method">
          {method.map((m, i) => (
            <Reveal as="li" key={m.step} delay={i * 90}>
              <span className="method-num">{String(i + 1).padStart(2, '0')}</span>
              <h4>{m.step}</h4>
              <p>{m.text}</p>
            </Reveal>
          ))}
        </ol>

        <h3 className="sub-title">Secteurs d'intervention</h3>
        <div className="sectors">
          {sectors.map((s, i) => (
            <Reveal key={s.title} className="sector" delay={i * 90}>
              <h4>{s.title}</h4><p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────── Réalisations ───────── */
export function Projects() {
  const [cat, setCat] = useState('Tous')
  const list = useMemo(() => (cat === 'Tous' ? projects : projects.filter((p) => p.category === cat)), [cat])
  return (
    <section className="section" id="projets">
      <div className="container">
        <SectionHead kicker="Réalisations" title="Des projets en France et à l'international" text={projectsIntro} />
        <div className="filters" role="tablist">
          {projectCategories.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c}
              className={cat === c ? 'is-active' : ''} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        <div className="projects">
          {list.map((p) => (
            <article key={p.title} className={`project ${p.image ? 'has-image' : ''}`}>
              {p.image && (
                <div className={`project-media ${p.fit === 'contain' ? 'is-contain' : ''}`}>
                  <img src={asset(p.image)} alt="" loading="lazy" />
                </div>
              )}
              <div className="project-body">
                <span className="project-cat">{p.category}</span>
                <h3>{p.title}</h3>
                {p.meta && <p className="project-meta">{p.meta}</p>}
                <p>{p.text}</p>
                <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────── Parcours & compétences ───────── */
export function Timeline() {
  return (
    <>
      <ol className="timeline">
        {experiences.map((e, i) => (
          <Reveal as="li" key={e.title + e.period} delay={i * 60}>
            <div className="t-head">
              <div>
                <span className="t-period">{e.period}</span>
                <h3>{e.title}</h3>
                {e.org && <p className="t-org">{e.org}</p>}
              </div>
              {e.logo && <img className="t-logo" src={asset('logos/' + e.logo)} alt="" loading="lazy" />}
            </div>
            <p>{e.text}</p>
          </Reveal>
        ))}
      </ol>
    </>
  )
}

export function Education() {
  return (
    <ul className="education">
      {education.map((d) => (
        <Reveal as="li" key={d.title}>
          <div>
            <strong>{d.title}</strong>
            {d.detail && <span>{d.detail}</span>}
            <em>{d.place}</em>
          </div>
          {d.logo && <img src={asset('logos/' + d.logo)} alt="" loading="lazy" />}
        </Reveal>
      ))}
    </ul>
  )
}

/* Compétences, terrains d'intervention et références (sans l'aspect CV) */
export function Journey() {
  return (
    <section className="section section-alt" id="references">
      <div className="container">
        <SectionHead kicker="Compétences & références" title="Plus de treize ans au service des territoires"
          text="Des services de secours aux collectivités, en passant par l'urbanisme et la recherche : une expertise éprouvée sur le terrain, en France et à l'international." />
      </div>
      <div className="container journey-grid">
        <div>
          <h3 className="sub-title small first">Boîte à outils</h3>
          <div className="skills">
            {skills.map((g, i) => (
              <Reveal key={g.group} className="skill-group" delay={i * 70}>
                <h3>{g.group}</h3>
                <div className="tags">{g.items.map((t) => <span key={t}>{t}</span>)}</div>
              </Reveal>
            ))}
          </div>
        </div>
        <div>
          <Reveal className="map-card tall">
            <h3>Terrains d'intervention</h3>
            <InterventionMap />
          </Reveal>
          <Reveal className="parcours-link">
            <div>
              <strong>Parcours et formation</strong>
              <span>Chef de service SIG, administrateur des données, ingénieur géomaticien : le détail de mon parcours.</span>
            </div>
            <Link className="btn btn-ghost small" to="/parcours">Voir le parcours <Icon name="arrow" size={16} /></Link>
          </Reveal>
        </div>
      </div>
      <div className="container">
        <h3 className="sub-title center">Ils m'ont fait confiance</h3>
        <div className="logos">
          {trustedBy.map((t) => (
            <div className="logo-tile" key={t.name} title={t.name}>
              <img src={asset('logos/' + t.logo)} alt={t.name} loading="lazy" />
            </div>
          ))}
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
            <Reveal key={g.src} delay={(i % 3) * 60}>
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
  const [params] = useSearchParams()
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', subject: params.get('sujet') ?? '', message: '' })
  useEffect(() => { const s = params.get('sujet'); if (s) setForm((f) => ({ ...f, subject: s })) }, [params])
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const [errorMsg, setErrorMsg] = useState('')
  const send = async (e) => {
    e.preventDefault()
    setStatus('sending'); setErrorMsg('')
    const ctrl = new AbortController()
    const timeout = setTimeout(() => ctrl.abort(), 20000)
    try {
      const subject = `Demande de contact : ${form.subject}`
      const fullName = `${form.firstName} ${form.lastName}`.trim()
      // Web3Forms si une clé est renseignée, sinon FormSubmit
      const [url, payload] = contact.web3formsKey
        ? ['https://api.web3forms.com/submit', {
            access_key: contact.web3formsKey, subject, from_name: fullName,
            name: fullName, prenom: form.firstName, nom: form.lastName, email: form.email, replyto: form.email, message: form.message, botcheck: '',
          }]
        : [`https://formsubmit.co/ajax/${contact.email}`, {
            name: fullName, email: form.email, _replyto: form.email, _subject: subject,
            message: form.message, _template: 'table', _captcha: 'false',
          }]
      const res = await fetch(url, {
        method: 'POST',
        signal: ctrl.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || String(data.success) === 'false') {
        throw new Error(data.message || `Erreur ${res.status}`)
      }
      setStatus('sent')
      setForm({ firstName: '', lastName: '', email: '', subject: '', message: '' })
    } catch (err) {
      setErrorMsg(err.name === 'AbortError' ? 'Le service d’envoi ne répond pas.' : err.message)
      setStatus('error')
    } finally {
      clearTimeout(timeout)
    }
  }
  const mailtoFallback = `mailto:${contact.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`${form.message}\n\n— ${form.firstName} ${form.lastName} (${form.email})`)}`

  return (
    <section className="section contact" id="contact">
      <div className="topo" aria-hidden="true" />
      <div className="container">
        <SectionHead kicker="Contact" title="Un projet SIG, une donnée à valoriser, une formation ?"
          text="Échangeons sur votre besoin : diagnostic, prototype démonstrateur ou accompagnement sur la durée." />
        <div className="contact-grid">
          <Reveal className="contact-card">
            <img className="contact-photo" src={asset(contact.photo)} alt="Bathie Ndiaye" loading="lazy" />
            <div className="contact-id">
              <strong>Bathie Ndiaye</strong>
              <span>{identity.title} · {identity.subtitle}</span>
            </div>
            <p className="contact-area"><Icon name="pin" size={18} />{contact.area}</p>
            <div className="contact-actions">
              {contact.booking && (
                <a className="btn btn-primary" href={contact.booking} target="_blank" rel="noreferrer">
                  <Icon name="calendar" size={18} /> Réserver un rendez-vous
                </a>
              )}
              <div className="contact-icons">
                {contact.email && (
                  <a className="icon-btn" href={`mailto:${contact.email}`} aria-label="Envoyer un e-mail" title={contact.email}>
                    <Icon name="mail" />
                  </a>
                )}
                {contact.linkedin && (
                  <a className="icon-btn" href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
                    <Icon name="linkedin" />
                  </a>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal as="form" className="contact-form" onSubmit={send} delay={120}>
            <h3>Écrivez-moi</h3>
            <div className="form-row">
              <label>Prénom<input required autoComplete="given-name" value={form.firstName} onChange={set('firstName')} /></label>
              <label>Nom<input required autoComplete="family-name" value={form.lastName} onChange={set('lastName')} /></label>
            </div>
            <label>E-mail<input required type="email" autoComplete="email" value={form.email} onChange={set('email')} /></label>
            <label>Objet<input required value={form.subject} onChange={set('subject')} /></label>
            <label>Message<textarea required rows="5" value={form.message} onChange={set('message')} /></label>
            <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Envoi…' : 'Envoyer'} <Icon name="send" size={18} />
            </button>
            <p className="form-legal">Vos données servent uniquement à répondre à votre demande. <Link to="/mentions-legales#confidentialite">Politique de confidentialité</Link></p>
            {status === 'sent' && <p className="form-note ok" role="status">Merci, votre message a bien été envoyé. Je vous réponds au plus vite.</p>}
            {status === 'error' && (
              <p className="form-note err" role="alert">
                L'envoi n'a pas abouti{errorMsg ? ` (${errorMsg})` : ''}. <a href={mailtoFallback}>Écrivez-moi directement par e-mail</a>.
              </p>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <img src={asset('logo-egc-icone.webp')} alt="" width="32" height="31" loading="lazy" />
          <span>© {new Date().getFullYear()} Expert Géomatique Conseils — Bathie Ndiaye, {identity.title.toLowerCase()}</span>
        </div>
        <nav className="footer-links">
          <Link to="/demonstrateurs">Démonstrateurs</Link>
          <Link to="/sig-academie">SIG Académie</Link>
          <Link to="/parcours">Parcours</Link>
          <Link to="/#contact">Contact</Link>
          <Link to="/mentions-legales">Mentions légales</Link>
          <Link to="/conditions-generales-de-vente">CGV</Link>
          <button className="linklike" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Haut de page ↑</button>
        </nav>
      </div>
    </footer>
  )
}
