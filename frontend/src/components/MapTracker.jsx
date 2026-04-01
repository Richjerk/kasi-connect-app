import { MapContainer, TileLayer, Marker } from "react-leaflet";

export default function MapTracker({ location }) {
  return (
    <MapContainer center={location} zoom={13} style={{ height: "400px" }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={location} />
    </MapContainer>
  );
}