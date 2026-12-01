// ─────────────────────────────────────────────────────────────
//  Accès aux services publics de géocodage et de calcul réseau.
//  Serveurs publics gratuits : usage raisonnable (≈ 1 requête/s
//  pour OSRM, Valhalla et Nominatim).
// ─────────────────────────────────────────────────────────────

export const ENDPOINTS = {
  ban: 'https://data.geopf.fr/geocodage', // BAN — Géoplateforme IGN (moteur Addok)
  nominatim: 'https://nominatim.openstreetmap.org',
  osrm: 'https://routing.openstreetmap.de', // OSRM — FOSSGIS
  valhalla: 'https://valhalla1.openstreetmap.de', // Valhalla — FOSSGIS
}

// File d'attente : au plus une requête par seconde et par service
const last = {}
async function throttle(key, minGap = 1100) {
  const now = Date.now()
  const wait = Math.max(0, (last[key] ?? 0) + minGap - now)
  last[key] = now + wait
  if (wait) await new Promise((r) => setTimeout(r, wait))
}

async function getJson(url, opts) {
  const res = await fetch(url, opts)
  if (res.status === 429) throw new Error('Service momentanément saturé, réessayez dans quelques secondes.')
  if (!res.ok) throw new Error(`Le service a répondu ${res.status}.`)
  return res.json()
}

/* ───── Géocodage BAN (France) ───── */
export async function banSearch(q, { autocomplete = true, limit = 6 } = {}) {
  const u = new URL(`${ENDPOINTS.ban}/search`)
  u.search = new URLSearchParams({ q, limit, autocomplete: autocomplete ? 1 : 0 })
  const data = await getJson(u)
  return data.features.map((f) => ({
    label: f.properties.label,
    lat: f.geometry.coordinates[1],
    lon: f.geometry.coordinates[0],
    details: [
      ['Type', f.properties.type],
      ['Score', f.properties.score?.toFixed(2)],
      ['Code INSEE', f.properties.citycode],
      ['Code postal', f.properties.postcode],
      ['Contexte', f.properties.context],
    ].filter(([, v]) => v),
  }))
}

export async function banReverse(lat, lon) {
  const u = new URL(`${ENDPOINTS.ban}/reverse`)
  u.search = new URLSearchParams({ lat, lon, limit: 1 })
  const data = await getJson(u)
  const f = data.features[0]
  if (!f) return null
  return {
    label: f.properties.label,
    lat: f.geometry.coordinates[1],
    lon: f.geometry.coordinates[0],
    details: [
      ['Type', f.properties.type],
      ['Distance', f.properties.distance != null ? `${Math.round(f.properties.distance)} m` : null],
      ['Code INSEE', f.properties.citycode],
    ].filter(([, v]) => v),
  }
}

/* ───── Géocodage Nominatim (monde) ───── */
export async function nominatimSearch(q, { limit = 6 } = {}) {
  await throttle('nominatim')
  const u = new URL(`${ENDPOINTS.nominatim}/search`)
  u.search = new URLSearchParams({ q, format: 'jsonv2', limit, 'accept-language': 'fr', addressdetails: 1 })
  const data = await getJson(u)
  return data.map((r) => ({
    label: r.display_name,
    lat: +r.lat,
    lon: +r.lon,
    details: [
      ['Catégorie', `${r.category} / ${r.type}`],
      ['Pays', r.address?.country],
      ['Identifiant OSM', `${r.osm_type} ${r.osm_id}`],
    ].filter(([, v]) => v),
  }))
}

export async function nominatimReverse(lat, lon) {
  await throttle('nominatim')
  const u = new URL(`${ENDPOINTS.nominatim}/reverse`)
  u.search = new URLSearchParams({ lat, lon, format: 'jsonv2', 'accept-language': 'fr', zoom: 18 })
  const r = await getJson(u)
  if (r.error) return null
  return {
    label: r.display_name,
    lat: +r.lat,
    lon: +r.lon,
    details: [['Catégorie', `${r.category} / ${r.type}`], ['Pays', r.address?.country]].filter(([, v]) => v),
  }
}

/* ───── Itinéraire OSRM ───── */
const OSRM_PROFILES = { car: 'routed-car', bike: 'routed-bike', foot: 'routed-foot' }

export async function osrmRoute(a, b, profile = 'car') {
  await throttle('osrm')
  const coords = `${a.lon},${a.lat};${b.lon},${b.lat}`
  const u = `${ENDPOINTS.osrm}/${OSRM_PROFILES[profile]}/route/v1/driving/${coords}?overview=full&geometries=geojson&steps=false`
  const data = await getJson(u)
  if (data.code !== 'Ok' || !data.routes?.length) throw new Error('Aucun itinéraire trouvé entre ces deux points.')
  const r = data.routes[0]
  return { geometry: r.geometry, distance: r.distance, duration: r.duration }
}

/* ───── Isochrones Valhalla ───── */
export async function valhallaIsochrones(origin, costing = 'auto', minutes = [10, 20, 30]) {
  await throttle('valhalla')
  const body = {
    locations: [{ lat: origin.lat, lon: origin.lon }],
    costing,
    contours: minutes.map((time) => ({ time })),
    polygons: true,
    denoise: 0.5,
    generalize: 50,
  }
  const u = `${ENDPOINTS.valhalla}/isochrone?json=${encodeURIComponent(JSON.stringify(body))}`
  const data = await getJson(u)
  if (!data.features) throw new Error(data.error ?? 'Calcul impossible pour ce point.')
  return data
}

/* ───── Formats ───── */
export const fmtDistance = (m) => (m >= 1000 ? `${(m / 1000).toFixed(1).replace('.', ',')} km` : `${Math.round(m)} m`)
export const fmtDuration = (s) => {
  const h = Math.floor(s / 3600)
  const m = Math.round((s % 3600) / 60)
  return h ? `${h} h ${String(m).padStart(2, '0')}` : `${m} min`
}
