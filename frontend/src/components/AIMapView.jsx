import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

function AIMapView({ location, businesses = [], currentOrderId = null }) {
  if (!location) {
    return <p>📍 Waiting for user location...</p>;
  }

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>🗺️ AI Suggested Nearby Shops</h3>

      {currentOrderId && (
        <p>
          🚚 Tracking Order: <strong>{currentOrderId}</strong>
        </p>
      )}

      <MapContainer
        center={[location.lat, location.lng]}
        zoom={15}
        style={{ height: "400px", width: "100%", borderRadius: "10px" }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* User */}
        <Marker position={[location.lat, location.lng]}>
          <Popup>📍 Your Location</Popup>
        </Marker>

        {/* Businesses */}
        {businesses.map((biz) => (
          <Marker
            key={biz._id}
            position={[biz.location.lat, biz.location.lng]}
          >
            <Popup>
              <strong>{biz.name}</strong>
              <br />
              {biz.category || "Spaza / Food"}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default AIMapView;