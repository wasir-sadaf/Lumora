import { Circle, MapContainer, Popup, TileLayer } from 'react-leaflet';

const fallbackCenter = [40.7128, -74.006];

const MapPanel = ({ items }) => {
  const points = items
    .filter((item) => item.latitude && item.longitude)
    .map((item) => ({
      id: item.id,
      title: item.title,
      position: [Number(item.latitude), Number(item.longitude)],
      location: item.location_name
    }));

  const center = points[0]?.position || fallbackCenter;

  return (
    <div className="map-card">
      <h3>Nearby Food Map</h3>
      <MapContainer center={center} zoom={13} scrollWheelZoom style={{ height: 280, borderRadius: 14 }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {points.map((point) => (
          <Circle
            center={point.position}
            radius={80}
            key={point.id}
            pathOptions={{ color: '#33CC66', fillColor: '#33CC66', fillOpacity: 0.5 }}
          >
            <Popup>
              <strong>{point.title}</strong>
              <br />
              {point.location}
            </Popup>
          </Circle>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapPanel;
