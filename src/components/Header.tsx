import type { UserPreferences } from "../types/alert";
import { Icon } from "./ui/Icon";
import type { IconName } from "./ui/Icon";
import { detectUserZone } from "../lib/locationUtils";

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
  const handleUpdateLocation = async () => {
    const result = await detectUserZone();
    if (result.zone) {
      setPreferences((p) => ({ ...p, zone: result.zone }));
    }
  };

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
        <div className="header-location">
          <Icon name="pin" size={17} />
          <span>{preferences.zone}</span>
          <button type="button" className="update-location-header" onClick={handleUpdateLocation} aria-label="Update location">
            <Icon name="locate" size={14} />
          </button>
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
