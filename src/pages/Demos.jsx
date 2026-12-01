import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { MapContainer, TileLayer, CircleMarker, Popup, GeoJSON, Polyline, useMap, useMapEvents } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { Icon, Reveal } from '../components/ui'
import {
  banSearch, banReverse, nominatimSearch, nominatimReverse, osrmRoute, valhallaIsochrones,
  fmtDistance, fmtDuration,
} from '../lib/geoApi'

const DIJON = [47.322, 5.041]
const ORANGE = '#f28c28'
const BLUE = '#2f9bff'

/* ───────── Briques communes ───────── */
function BaseMap({ children, center = DIJON, zoom = 12 }) {
  return (
    <MapContainer center={center} zoom={zoom} className="demo-map" scrollWheelZoom>
      <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" maxZoom={19}
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' />
      {children}
    </MapContainer>
  )
}

function ClickHandler({ onClick }) {
  useMapEvents({ click: (e) => onClick({ lat: e.latlng.lat, lon: e.latlng.lng }) })
  return null
}

function FlyTo({ point, zoom = 17 }) {
  const map = useMap()
  useEffect(() => { if (point) map.flyTo([point.lat, point.lon], zoom, { duration: 0.8 }) }, [point, zoom, map])
  return null
}

function FitBounds({ geojson }) {
  const map = useMap()
  useEffect(() => {
    if (!geojson) return
    import('leaflet').then(({ default: L }) => {
      const b = L.geoJSON(geojson).getBounds()
      if (b.isValid()) map.fitBounds(b, { padding: [30, 30] })
    })
  }, [geojson, map])
  return null
}

function Segmented({ value, onChange, options, label }) {
  return (
    <div className="segmented" role="radiogroup" aria-label={label}>
      {options.map(([v, l]) => (
        <button key={v} role="radio" aria-checked={value === v} className={value === v ? 'is-active' : ''}
          onClick={() => onChange(v)}>{l}</button>
      ))}
    </div>
  )
}

const Status = ({ loading, error, hint }) => (
  <>
    {loading && <p className="demo-status"><span className="spinner" /> Calcul en cours…</p>}
    {error && <p className="demo-status err">{error}</p>}
    {!loading && !error && hint && <p className="demo-status">{hint}</p>}
  </>
)

/* ───────── 1. Géocodage ───────── */
function GeocodingDemo() {
  const [source, setSource] = useState('ban')
  const [q, setQ] = useState('')
  const [results, setResults] = useState([])
  const [selected, setSelected] = useState(null)
  const [reverse, setReverse] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const timer = useRef()

  const search = async (text, auto) => {
    if (text.trim().length < 3) { setResults([]); return }
    setLoading(true); setError('')
    try {
      const r = source === 'ban' ? await banSearch(text, { autocomplete: auto }) : await nominatimSearch(text)
      setResults(r)
      if (!r.length) setError('Aucun résultat pour cette recherche.')
    } catch (e) { setError(e.message) } finally { setLoading(false) }
  }

  // Autocomplétion uniquement avec la BAN (Nominatim l'interdit)
  const onType = (v) => {
    setQ(v)
    clearTimeout(timer.current)
    if (source === 'ban') timer.current = setTimeout(() => search(v, true), 300)
  }

  const onMapClick = async (p) => {
    setLoading(true); setError(''); setSelected(null)
    setReverse({ ...p, label: 'Recherche de l’adresse la plus proche…', details: [] })
    try {
      const r = source === 'ban' ? await banReverse(p.lat, p.lon) : await nominatimReverse(p.lat, p.lon)
      setReverse(r ? { ...r, click: p } : { ...p, click: p, label: 'Aucune adresse trouvée à proximité.', details: [] })
    } catch (e) { setError(e.message); setReverse(null) } finally { setLoading(false) }
  }

  const switchSource = (s) => { setSource(s); setResults([]); setSelected(null); setReverse(null); setError('') }
  const point = selected ?? reverse

  return (
    <div className="demo-layout">
      <div className="demo-panel">
        <h3>Géocodage direct et inverse</h3>
        <p className="demo-intro">Saisissez une adresse pour obtenir ses coordonnées, ou cliquez sur la carte pour retrouver l'adresse la plus proche.</p>
        <Segmented label="Référentiel" value={source} onChange={switchSource}
          options={[['ban', 'BAN · France'], ['nominatim', 'Nominatim · Monde']]} />
        <form className="demo-search" onSubmit={(e) => { e.preventDefault(); search(q, false) }}>
          <input value={q} onChange={(e) => onType(e.target.value)} aria-label="Adresse à rechercher"
            placeholder={source === 'ban' ? 'Ex. 34 boulevard de la Marne, Dijon' : 'Ex. Place de l’Indépendance, Dakar'} />
          <button className="btn btn-primary" type="submit">Chercher</button>
        </form>
        <Status loading={loading} error={error}
          hint={source === 'ban' ? 'Autocomplétion BAN active dès 3 caractères.' : 'Nominatim : validez avec « Chercher ».'} />
        {results.length > 0 && (
          <ul className="demo-results">
            {results.map((r, i) => (
              <li key={i}>
                <button className={selected === r ? 'is-active' : ''} onClick={() => { setSelected(r); setReverse(null) }}>
                  <Icon name="pin" size={16} /> {r.label}
                </button>
              </li>
            ))}
          </ul>
        )}
        {point && (
          <div className="demo-card">
            <strong>{point.label}</strong>
            <dl>
              <dt>Latitude</dt><dd>{point.lat.toFixed(6)}</dd>
              <dt>Longitude</dt><dd>{point.lon.toFixed(6)}</dd>
              {point.details?.map(([k, v]) => <FragmentRow key={k} k={k} v={v} />)}
            </dl>
          </div>
        )}
      </div>
      <BaseMap>
        <ClickHandler onClick={onMapClick} />
        {results.map((r, i) => (
          <CircleMarker key={i} center={[r.lat, r.lon]} radius={selected === r ? 10 : 6}
            pathOptions={{ color: '#fff', weight: 2, fillColor: selected === r ? ORANGE : BLUE, fillOpacity: 1 }}
            eventHandlers={{ click: () => { setSelected(r); setReverse(null) } }}>
            <Popup>{r.label}</Popup>
          </CircleMarker>
        ))}
        {reverse?.click && (
          <>
            <CircleMarker center={[reverse.click.lat, reverse.click.lon]} radius={5} pathOptions={{ color: '#555', fillOpacity: 0.6 }} />
            <Polyline positions={[[reverse.click.lat, reverse.click.lon], [reverse.lat, reverse.lon]]} pathOptions={{ color: '#555', dashArray: '4 6' }} />
            <CircleMarker center={[reverse.lat, reverse.lon]} radius={10}
              pathOptions={{ color: '#fff', weight: 2, fillColor: ORANGE, fillOpacity: 1 }}>
              <Popup>{reverse.label}</Popup>
            </CircleMarker>
          </>
        )}
        <FlyTo point={selected} />
      </BaseMap>
    </div>
  )
}

const FragmentRow = ({ k, v }) => (<><dt>{k}</dt><dd>{v}</dd></>)

/* ───────── 2. Itinéraire OSRM ───────── */
function RoutingDemo() {
  const [profile, setProfile] = useState('car')
  const [a, setA] = useState(null)
  const [b, setB] = useState(null)
  const [route, setRoute] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const compute = async (pa, pb, prof) => {
    setLoading(true); setError('')
    try { setRoute(await osrmRoute(pa, pb, prof)) } catch (e) { setError(e.message); setRoute(null) } finally { setLoading(false) }
  }

  const onMapClick = (p) => {
    if (!a || (a && b)) { setA(p); setB(null); setRoute(null); return }
    setB(p); compute(a, p, profile)
  }
  const changeProfile = (p) => { setProfile(p); if (a && b) compute(a, b, p) }
  const reset = () => { setA(null); setB(null); setRoute(null); setError('') }

  return (
    <div className="demo-layout">
      <div className="demo-panel">
        <h3>Calcul d'itinéraire</h3>
        <p className="demo-intro">Cliquez sur la carte pour placer le départ, puis l'arrivée. Le moteur OSRM calcule le plus court chemin sur le graphe routier OpenStreetMap.</p>
        <Segmented label="Mode de déplacement" value={profile} onChange={changeProfile}
          options={[['car', 'Voiture'], ['bike', 'Vélo'], ['foot', 'À pied']]} />
        <Status loading={loading} error={error}
          hint={!a ? '① Cliquez pour placer le point de départ.' : !b ? '② Cliquez pour placer le point d’arrivée.' : ''} />
        {route && (
          <div className="demo-kpis">
            <div><span>Distance</span><strong>{fmtDistance(route.distance)}</strong></div>
            <div><span>Durée estimée</span><strong>{fmtDuration(route.duration)}</strong></div>
          </div>
        )}
        {(a || b) && <button className="btn btn-ghost small" onClick={reset}>Recommencer</button>}
        <p className="demo-note">Cas d'usage : temps d'accès des secours, tournées, desserte d'équipements, matrices origine-destination.</p>
      </div>
      <BaseMap>
        <ClickHandler onClick={onMapClick} />
        {route && <GeoJSON key={JSON.stringify(route.geometry.coordinates[0]) + profile} data={route.geometry}
          style={{ color: BLUE, weight: 6, opacity: 0.85 }} />}
        {route && <FitBounds geojson={route.geometry} />}
        {a && <CircleMarker center={[a.lat, a.lon]} radius={9} pathOptions={{ color: '#fff', weight: 2, fillColor: '#3ccf8e', fillOpacity: 1 }}><Popup>Départ</Popup></CircleMarker>}
        {b && <CircleMarker center={[b.lat, b.lon]} radius={9} pathOptions={{ color: '#fff', weight: 2, fillColor: ORANGE, fillOpacity: 1 }}><Popup>Arrivée</Popup></CircleMarker>}
      </BaseMap>
    </div>
  )
}

/* ───────── 3. Isochrones Valhalla ───────── */
const ISO_PRESETS = {
  auto: { label: 'Voiture', minutes: [10, 20, 30] },
  bicycle: { label: 'Vélo', minutes: [10, 20, 30] },
  pedestrian: { label: 'À pied', minutes: [5, 10, 15] },
}
const ISO_COLORS = ['#3ccf8e', '#f2c028', '#f25c28']

function IsochroneDemo() {
  const [costing, setCosting] = useState('auto')
  const [origin, setOrigin] = useState(null)
  const [iso, setIso] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const minutes = ISO_PRESETS[costing].minutes

  const compute = async (o, c) => {
    setLoading(true); setError('')
    try { setIso(await valhallaIsochrones(o, c, ISO_PRESETS[c].minutes)) } catch (e) { setError(e.message); setIso(null) } finally { setLoading(false) }
  }
  const onMapClick = (p) => { setOrigin(p); compute(p, costing) }
  const changeCosting = (c) => { setCosting(c); if (origin) compute(origin, c) }

  // Valhalla renvoie les contours du plus grand au plus petit
  const styleFor = (f) => {
    const i = minutes.indexOf(f.properties.contour)
    return { color: ISO_COLORS[i] ?? BLUE, weight: 1.5, fillColor: ISO_COLORS[i] ?? BLUE, fillOpacity: 0.28 }
  }

  return (
    <div className="demo-layout">
      <div className="demo-panel">
        <h3>Isochrones</h3>
        <p className="demo-intro">Cliquez sur la carte : Valhalla calcule les zones atteignables en {minutes.join(', ')} minutes depuis ce point.</p>
        <Segmented label="Mode de déplacement" value={costing} onChange={changeCosting}
          options={Object.entries(ISO_PRESETS).map(([k, v]) => [k, v.label])} />
        <Status loading={loading} error={error} hint={!origin ? 'Cliquez sur la carte pour choisir un point de départ.' : ''} />
        <ul className="iso-legend">
          {minutes.map((m, i) => <li key={m}><span style={{ background: ISO_COLORS[i] }} />{m} minutes</li>)}
        </ul>
        <p className="demo-note">Cas d'usage : couverture opérationnelle d'un centre de secours, zone de chalandise, accessibilité d'un service public, implantation d'équipements.</p>
      </div>
      <BaseMap zoom={11}>
        <ClickHandler onClick={onMapClick} />
        {iso && <GeoJSON key={`${origin.lat}-${origin.lon}-${costing}`} data={iso} style={styleFor} />}
        {iso && <FitBounds geojson={iso} />}
        {origin && <CircleMarker center={[origin.lat, origin.lon]} radius={8} pathOptions={{ color: '#fff', weight: 2, fillColor: '#0b1f3a', fillOpacity: 1 }} />}
      </BaseMap>
    </div>
  )
}

/* ───────── Page ───────── */
const TABS = [
  { id: 'geocodage', label: 'Géocodage', icon: 'pin', comp: GeocodingDemo, tech: 'BAN (Géoplateforme IGN) · Nominatim (OSM)' },
  { id: 'itineraire', label: 'Itinéraire', icon: 'route', comp: RoutingDemo, tech: 'OSRM · graphe routier OpenStreetMap' },
  { id: 'isochrones', label: 'Isochrones', icon: 'target', comp: IsochroneDemo, tech: 'Valhalla · graphe routier OpenStreetMap' },
]

export default function Demos() {
  const [tab, setTab] = useState(() => TABS.find((t) => t.id === window.location.hash.slice(1))?.id ?? 'geocodage')
  const current = TABS.find((t) => t.id === tab)
  const Comp = current.comp
  return (
    <section className="page">
      <div className="topo" aria-hidden="true" />
      <div className="container">
        <Reveal className="page-head">
          <span className="kicker">Démonstrateurs</span>
          <h1>Convaincre par la démonstration</h1>
          <p>Trois briques que je déploie chez mes clients, à tester ici en direct avec des services publics et des données ouvertes : le géocodage, le calcul d'itinéraire et les isochrones.</p>
        </Reveal>
        <div className="demo-tabs" role="tablist">
          {TABS.map((t) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} className={tab === t.id ? 'is-active' : ''}
              onClick={() => { setTab(t.id); history.replaceState(null, '', `#${t.id}`) }}>
              <Icon name={t.icon} size={18} /> {t.label}
            </button>
          ))}
        </div>
        <p className="demo-tech">Technologies : {current.tech}</p>
        <Comp key={tab} />
        <div className="demo-cta">
          <div>
            <h3>Ces outils, sur vos données et vos territoires</h3>
            <p>Géocodage de vos fichiers métiers, graphes routiers sur mesure (pgRouting, OSRM, Valhalla), matrices origine-destination, analyses de couverture et de géomarketing : parlons de votre projet.</p>
          </div>
          <Link className="btn btn-primary" to="/?sujet=Projet%20g%C3%A9ocodage%20%2F%20analyse%20r%C3%A9seau#contact">
            Me contacter <Icon name="arrow" size={18} />
          </Link>
        </div>
        <p className="demo-credits">
          Données et services : © contributeurs OpenStreetMap (ODbL) · Base Adresse Nationale via la Géoplateforme IGN · moteurs OSRM et Valhalla
          hébergés par FOSSGIS e.V. · Nominatim (OSMF). Services publics gratuits soumis à un usage raisonnable.
        </p>
      </div>
    </section>
  )
}
