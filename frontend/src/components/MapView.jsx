import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'

const typeColors = {
  recycling: '#2F6146',
  e_waste: '#7c3aed',
  organic: '#C98A2B',
  hazardous: '#C0392B',
}

const makeIcon = (color) =>
  L.divIcon({
    className: '',
    html: `<div style="background:${color};width:16px;height:16px;border-radius:50%;border:2px solid white;box-shadow:0 1px 4px rgba(0,0,0,0.4)"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  })

const userIcon = makeIcon('#2563eb')

function RecenterMap({ center }) {
  const map = useMap()
  useEffect(() => {
    if (center) map.setView(center, 12)
  }, [center]) // eslint-disable-line react-hooks/exhaustive-deps
  return null
}

export default function MapView({ centers, userLocation, onSelect }) {
  // Neutral world view until the browser's own geolocation resolves —
  // we never guess a starting location for the user.
  const initialCenter = [20, 10]

  return (
    <MapContainer
      center={initialCenter}
      zoom={2}
      scrollWheelZoom
      className="w-full h-[480px] rounded-2xl border border-forest-200/60"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <RecenterMap center={userLocation} />

      {userLocation && (
        <Marker position={userLocation} icon={userIcon}>
          <Popup>You are here</Popup>
        </Marker>
      )}

      {centers.map((c) => (
        <Marker
          key={c.id}
          position={[c.lat, c.lng]}
          icon={makeIcon(typeColors[c.type] || '#64748b')}
          eventHandlers={{ click: () => onSelect(c) }}
        >
          <Popup>
            <strong>{c.name}</strong>
            <br />
            {c.address}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
