
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./LocationMap.css";

const rosetteLocation: [number, number] = [-1.2864, 36.8172];

const rosetteIcon = L.divIcon({
  className: "rosette-marker-wrapper",
  html: `<div class="rosette-marker"><span>♡</span></div>`,
  iconSize: [42, 52],
  iconAnchor: [21, 52],
  popupAnchor: [0, -48],
});

function LocationMap() {
  return (
    <div className="location-map">
      <MapContainer
        center={rosetteLocation}
        zoom={16}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={rosetteLocation} icon={rosetteIcon}>
          <Popup>
            <div className="map-popup">
              <p className="map-popup-category">A LITTLE CORNER IN NAIROBI</p>

              <h3>Rosette Café</h3>

              <div className="map-popup-rating">
                <strong>4.8</strong>
                <span>★★★★★</span>
                <small>Sample rating</small>
              </div>

              <p className="map-popup-type">
                Coffee shop · Café · Bakery
              </p>

              <p className="map-popup-address">
                12 Blossom Lane, Garden Quarter, Nairobi
              </p>

              <div className="map-popup-hours">
                <strong>Opening hours</strong>
                <p>Mon – Fri · 7:30 AM – 7 PM</p>
                <p>Saturday · 8 AM – 8 PM</p>
                <p>Sunday · 9 AM – 5 PM</p>
              </div>

              <a
                href="https://www.openstreetmap.org/#map=16/-1.2864/36.8172"
                target="_blank"
                rel="noreferrer"
              >
                Explore this area ↗
              </a>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

export default LocationMap;
