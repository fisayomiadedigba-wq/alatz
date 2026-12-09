import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import type { AlertItem } from "../types/alert";
import { categoryTheme } from "./AlertCard";
import { Icon } from "./ui/Icon";

// Fix for default marker icon in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

interface MapViewProps {
  alerts: AlertItem[];
  onOpen: (alert: AlertItem) => void;
}

export function MapView({ alerts, onOpen }: MapViewProps) {
  // Center on Nigeria by default
  const center: [number, number] = [9.0820, 8.6753];

  const createCustomIcon = (category: AlertItem["category"]) => {
    const theme = categoryTheme[category];
    return L.divIcon({
      className: "custom-map-pin",
      html: `<div style="
        background: ${theme.accent};
        width: 34px;
        height: 34px;
        border-radius: 50% 50% 50% 8px;
        border: 3px solid white;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 5px 12px rgba(27, 51, 47, 0.25);
      ">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          ${getIconPath(theme.icon)}
        </svg>
      </div>`,
      iconSize: [34, 34],
      iconAnchor: [17, 34],
    });
  };

  const getIconPath = (iconName: string): string => {
    const paths: Record<string, string> = {
      car: '<path d="m5 11 1.8-5h10.4l1.8 5 2 2v5h-2v2h-3v-2H8v2H5v-2H3v-5Z" /><path d="M5 11h14M7 14h.01M17 14h.01" />',
      shield: '<path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Zm-3-10 2 2 4-4" />',
      warning: '<path d="M10.3 3.7 2.2 18a2 2 0 0 0 1.8 3h16a2 2 0 0 0 1.8-3L13.7 3.7a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4M12 17h.01" />',
      fire: '<path d="M13.5 2S14 6 10 9c-2.5 1.9-3.2 4.2-2 6.4.8-2 2.2-3.2 4-4.4-.2 2.7 1.5 4 2.7 5.3 1.1-1.2 2-2.8 1.8-4.8 1.8 1.6 3 3.5 2.5 6A7.3 7.3 0 0 1 12 22a7.2 7.2 0 0 1-7-7.4C5.2 9.2 11.5 7.5 13.5 2Z" />',
    };
    return paths[iconName] || "";
  };

  return (
    <div className="map-card">
      <MapContainer
        center={center}
        zoom={6}
        style={{ height: "355px", width: "100%" }}
        className="map-grid"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {alerts.map((alert) => (
          <Marker
            key={alert.id}
            position={[alert.coordinates.lat, alert.coordinates.lng]}
            icon={createCustomIcon(alert.category)}
            eventHandlers={{
              click: () => onOpen(alert),
            }}
          >
            <Popup>
              <div style={{ minWidth: "200px" }}>
                <strong>{alert.title}</strong>
                <p style={{ margin: "4px 0", fontSize: "12px" }}>{alert.summary}</p>
                <small style={{ color: "#666" }}>{alert.landmark}</small>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      <div className="map-results">
        <strong>{alerts.length} active alerts</strong>
        <span>Tap a pin to view details</span>
      </div>
      <div className="map-preview-list">
        {alerts.slice(0, 2).map((alert) => {
          const theme = categoryTheme[alert.category];
          return (
            <button type="button" key={alert.id} onClick={() => onOpen(alert)}>
              <span style={{ color: theme.accent, background: theme.soft }}><Icon name={theme.icon} size={17} /></span>
              <div><strong>{alert.title}</strong><small>{alert.landmark}</small></div>
              <Icon name="arrow" size={17} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
