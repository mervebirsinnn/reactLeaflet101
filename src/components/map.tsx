import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polygon,
  GeoJSON,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

/* Marker icon fix */
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const geoJsonData = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { name: "Test Alanı" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [28.97, 41.02],
            [29.02, 41.02],
            [29.02, 41.00],
            [28.97, 41.00],
            [28.97, 41.02],
          ],
        ],
      },
    },
  ],
};

export default function Map() {
  return (
    <MapContainer
      center={[41.015, 28.979]}
      zoom={11}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      <Marker position={[41.015, 28.979]}>
        <Popup>İstanbul</Popup>
      </Marker>

      <GeoJSON
        data={geoJsonData}
        style={{ color: "red", weight: 2, fillOpacity: 0.3 }}
      />
    </MapContainer>
  );
}
