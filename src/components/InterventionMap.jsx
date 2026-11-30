import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { places } from '../data/profile'

export default function InterventionMap() {
  return (
    <div className="map-wrap">
      <MapContainer bounds={places.map((p) => p.coords)} boundsOptions={{ padding: [30, 30] }} minZoom={2} scrollWheelZoom={false}
        style={{ height: '100%', width: '100%' }} attributionControl>
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>'
        />
        {places.map((p) => (
          <CircleMarker key={p.name} center={p.coords} radius={8}
            pathOptions={{ color: '#fff', weight: 2, fillColor: '#f28c28', fillOpacity: 1 }}>
            <Popup><strong>{p.name}</strong><br />{p.text}</Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  )
}
