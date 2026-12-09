import type { UserPreferences } from "../types/alert";
import { Icon } from "./ui/Icon";
import type { IconName } from "./ui/Icon";

type ViewMode = "list" | "map";

interface HeaderProps {
  preferences: UserPreferences;
  setPreferences: React.Dispatch<React.SetStateAction<UserPreferences>>;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  showViewToggle: boolean;
  onNotifications: () => void;
  serviceZones: string[];
}

export function Header({
  preferences,
  setPreferences,
  viewMode,
  setViewMode,
  showViewToggle,
  onNotifications,
  serviceZones,
}: HeaderProps) {
  return (
    <header className="app-header">
      <div className="header-top">
        <div className="brand">
          <span className="brand-mark"><Icon name="radar" size={20} /></span>
          <span>alatz</span>
        </div>
        <button type="button" className="notification-button" aria-label="Notifications" onClick={onNotifications}>
          <Icon name="bell" size={21} />
          <span />
        </button>
      </div>
      <div className="location-controls">
        <div className="select-wrap header-select">
          <Icon name="pin" size={17} />
          <select
            aria-label="Active zone"
            value={preferences.zone}
            onChange={(e) => setPreferences((p) => ({ ...p, zone: e.target.value }))}
          >
            <option>All locations</option>
            {serviceZones.map((zone) => <option key={zone}>{zone}</option>)}
          </select>
          <Icon name="chevron" size={16} />
        </div>
        <span className="radius-pill">{preferences.radiusKm} km radius</span>
        {showViewToggle && (
          <div className="view-toggle" aria-label="View mode">
            <button
              type="button"
              className={viewMode === "list" ? "active" : ""}
              onClick={() => setViewMode("list")}
              aria-label="List view"
            >
              <Icon name="list" size={18} />
            </button>
            <button
              type="button"
              className={viewMode === "map" ? "active" : ""}
              onClick={() => setViewMode("map")}
              aria-label="Map view"
            >
              <Icon name="map" size={18} />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
