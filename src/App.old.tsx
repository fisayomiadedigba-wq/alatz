import { useEffect, useMemo, useState } from "react";
import { SERVICE_ZONES, MOCK_ALERTS } from "./data/mockAlerts";
import type {
  AlertItem,
  BoardCategory,
  RadarCategory,
  UserPreferences,
} from "./types/alert";

type Route = "radar" | "board" | "notifications" | "saved" | "profile";
type ViewMode = "list" | "map";

function routeFromPath(pathname: string): Route {
  const segment = pathname.split("/").filter(Boolean)[0];
  return segment === "board" || segment === "notifications" || segment === "saved" || segment === "profile"
    ? segment
    : "radar";
}

const DEFAULT_PREFERENCES: UserPreferences = {
  zone: "Ikeja",
  radiusKm: 5,
  pushRadarEnabled: true,
  pushBoardEnabled: false,
  savedAlertIds: [],
};

const categoryTheme: Record<
  AlertItem["category"],
  { label: string; accent: string; soft: string; icon: IconName }
> = {
  TRAFFIC: { label: "Traffic", accent: "#f59e0b", soft: "#fffbeb", icon: "car" },
  SECURITY: {
    label: "Security",
    accent: "#8b5cf6",
    soft: "#f5f3ff",
    icon: "shield",
  },
  ACCIDENT: {
    label: "Accident",
    accent: "#ef4444",
    soft: "#fef2f2",
    icon: "warning",
  },
  FIRE: { label: "Fire", accent: "#f97316", soft: "#fff7ed", icon: "fire" },
  JOB: { label: "Job", accent: "#2563eb", soft: "#eff6ff", icon: "briefcase" },
  NEWS: { label: "Community", accent: "#0891b2", soft: "#ecfeff", icon: "news" },
  PROMO: { label: "Local promo", accent: "#db2777", soft: "#fdf2f8", icon: "tag" },
};

type IconName =
  | "radar"
  | "board"
  | "bookmark"
  | "user"
  | "pin"
  | "clock"
  | "verified"
  | "map"
  | "list"
  | "car"
  | "shield"
  | "warning"
  | "fire"
  | "briefcase"
  | "news"
  | "tag"
  | "chevron"
  | "bell"
  | "external"
  | "check"
  | "thumb"
  | "flag"
  | "locate"
  | "arrow"
  | "close";

function Icon({
  name,
  size = 20,
  strokeWidth = 1.9,
}: {
  name: IconName;
  size?: number;
  strokeWidth?: number;
}) {
  const paths: Record<IconName, React.ReactNode> = {
    radar: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 4V2M20 12h2M12 20v2M4 12H2M14.2 9.8l4.7-4.7" />
      </>
    ),
    board: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="3" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </>
    ),
    bookmark: <path d="M6 4.8A2.8 2.8 0 0 1 8.8 2h6.4A2.8 2.8 0 0 1 18 4.8V22l-6-3.8L6 22Z" />,
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 5.5-8 12-8 12S4 15.5 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
      </>
    ),
    verified: (
      <>
        <path d="m12 2 2.2 1.8 2.8-.2.7 2.7L20 8l-1.1 2.6.6 2.8-2.5 1.4-1.3 2.5-2.8-.4L10.5 19l-2.1-1.9-2.8.4-1.3-2.5-2.5-1.4.6-2.8L1.3 8l2.3-1.7.7-2.7 2.8.2L9.3 2l2.7 1Z" />
        <path d="m8.3 10.6 2.3 2.3 5-5" />
      </>
    ),
    map: (
      <>
        <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z" />
        <path d="M9 3v15M15 6v15" />
      </>
    ),
    list: <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />,
    car: (
      <>
        <path d="m5 11 1.8-5h10.4l1.8 5 2 2v5h-2v2h-3v-2H8v2H5v-2H3v-5Z" />
        <path d="M5 11h14M7 14h.01M17 14h.01" />
      </>
    ),
    shield: <path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Zm-3-10 2 2 4-4" />,
    warning: (
      <>
        <path d="M10.3 3.7 2.2 18a2 2 0 0 0 1.8 3h16a2 2 0 0 0 1.8-3L13.7 3.7a2 2 0 0 0-3.4 0Z" />
        <path d="M12 9v4M12 17h.01" />
      </>
    ),
    fire: <path d="M13.5 2S14 6 10 9c-2.5 1.9-3.2 4.2-2 6.4.8-2 2.2-3.2 4-4.4-.2 2.7 1.5 4 2.7 5.3 1.1-1.2 2-2.8 1.8-4.8 1.8 1.6 3 3.5 2.5 6A7.3 7.3 0 0 1 12 22a7.2 7.2 0 0 1-7-7.4C5.2 9.2 11.5 7.5 13.5 2Z" />,
    briefcase: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
      </>
    ),
    news: (
      <>
        <path d="M4 4h13v16H6a2 2 0 0 1-2-2Z" />
        <path d="M17 8h3v10a2 2 0 0 1-2 2h-1M8 8h5M8 12h5M8 16h3" />
      </>
    ),
    tag: (
      <>
        <path d="M20 13 13 20 3 10V3h7Z" />
        <circle cx="7.5" cy="7.5" r="1.2" />
      </>
    ),
    chevron: <path d="m8 10 4 4 4-4" />,
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" />
      </>
    ),
    external: <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />,
    check: <path d="m5 12 4 4L19 6" />,
    thumb: <path d="M7 10v11H3V10h4Zm0 9h10.2a2 2 0 0 0 1.9-1.4l2.1-7A2 2 0 0 0 19.3 8H15l.7-3.5A2.1 2.1 0 0 0 11.8 3L7 10Z" />,
    flag: <path d="M5 22V4m0 1h11l-2 4 2 4H5" />,
    locate: (
      <>
        <circle cx="12" cy="12" r="3" />
        <circle cx="12" cy="12" r="8" />
        <path d="M12 2v2M22 12h-2M12 22v-2M2 12h2" />
      </>
    ),
    arrow: <path d="m9 18 6-6-6-6" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
  };
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function timeAgo(iso: string) {
  const minutes = Math.max(1, Math.floor((Date.now() - new Date(iso).getTime()) / 60000));
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  return hours < 24 ? `${hours}h ago` : `${Math.floor(hours / 24)}d ago`;
}

function Switch({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={`switch ${checked ? "switch-on" : ""}`}
    >
      <span />
    </button>
  );
}

function Onboarding({
  onComplete,
}: {
  onComplete: (preferences: UserPreferences) => void;
}) {
  const [zone, setZone] = useState("Ikeja");
  const [radius, setRadius] = useState(5);
  const [locating, setLocating] = useState(false);
  const [locationStatus, setLocationStatus] = useState("");

  const locate = () => {
    setLocating(true);
    if (!navigator.geolocation) {
      setLocationStatus("Location is not available on this device");
      setLocating(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      () => {
        setLocationStatus("Location access enabled");
        setLocating(false);
      },
      () => {
        setLocationStatus("Choose your zone manually below");
        setLocating(false);
      },
      { timeout: 7000 },
    );
  };

  return (
    <main className="onboarding-shell">
      <div className="onboarding-visual">
        <div className="brand brand-light">
          <span className="brand-mark"><Icon name="radar" size={21} /></span>
          <span>alatz</span>
        </div>
        <div className="pulse-map" aria-hidden="true">
          <span className="pulse-ring pulse-ring-one" />
          <span className="pulse-ring pulse-ring-two" />
          <span className="pulse-core"><Icon name="pin" size={25} /></span>
          <span className="map-dot dot-one" />
          <span className="map-dot dot-two" />
          <span className="map-dot dot-three" />
        </div>
        <div>
          <span className="eyebrow-light">Your city, in real time</span>
          <h1>Know what’s happening around you.</h1>
          <p>Live road alerts, local jobs and useful updates — filtered to your area.</p>
        </div>
      </div>
      <section className="setup-card">
        <div className="setup-heading">
          <span className="step-label">Quick setup</span>
          <h2>Set your home zone</h2>
          <p>We’ll prioritize updates that matter to your daily movement.</p>
        </div>
        <button type="button" className="locate-button" onClick={locate}>
          <Icon name="locate" size={19} />
          {locating ? "Finding your location…" : "Use my current location"}
        </button>
        {locationStatus && <p className="location-status">{locationStatus}</p>}
        <div className="divider"><span>or choose manually</span></div>
        <label className="field-label" htmlFor="zone">Primary zone</label>
        <div className="select-wrap setup-select">
          <Icon name="pin" size={19} />
          <select id="zone" value={zone} onChange={(e) => setZone(e.target.value)}>
            {SERVICE_ZONES.map((item) => <option key={item}>{item}</option>)}
          </select>
          <Icon name="chevron" size={18} />
        </div>
        <div className="radius-heading">
          <span className="field-label">Alert radius</span>
          <span>{radius} km around {zone}</span>
        </div>
        <div className="radius-options">
          {[3, 5, 10, 15].map((value) => (
            <button
              type="button"
              key={value}
              onClick={() => setRadius(value)}
              className={radius === value ? "active" : ""}
            >
              {value} km
            </button>
          ))}
        </div>
        <button
          type="button"
          className="primary-button"
          onClick={() => onComplete({ ...DEFAULT_PREFERENCES, zone, radiusKm: radius })}
        >
          Start exploring <Icon name="arrow" size={19} />
        </button>
        <p className="setup-note">You can change this anytime in Profile.</p>
      </section>
    </main>
  );
}

function Header({
  preferences,
  setPreferences,
  viewMode,
  setViewMode,
  showViewToggle,
  onNotifications,
}: {
  preferences: UserPreferences;
  setPreferences: React.Dispatch<React.SetStateAction<UserPreferences>>;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  showViewToggle: boolean;
  onNotifications: () => void;
}) {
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
            {SERVICE_ZONES.map((zone) => <option key={zone}>{zone}</option>)}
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

function FilterPills<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="filter-scroll">
      {options.map((option) => (
        <button
          type="button"
          key={option.value}
          onClick={() => onChange(option.value)}
          className={value === option.value ? "active" : ""}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

function AlertCard({
  alert,
  saved,
  onSave,
  onOpen,
  counts,
  onVote,
  voted,
}: {
  alert: AlertItem;
  saved: boolean;
  onSave: () => void;
  onOpen: () => void;
  counts: AlertItem["feedback"];
  onVote: (type: "still" | "cleared" | "flag") => void;
  voted?: string;
}) {
  const theme = categoryTheme[alert.category];
  return (
    <article className={`alert-card ${alert.isPinned ? "pinned-card" : ""}`}>
      {alert.isPinned && (
        <div className="pinned-label"><Icon name="verified" size={13} /> Featured locally</div>
      )}
      <button type="button" className="card-main" onClick={onOpen}>
        <div className="card-meta">
          <span className="category-badge" style={{ color: theme.accent, background: theme.soft }}>
            <Icon name={theme.icon} size={14} /> {theme.label}
          </span>
          <span className="time"><Icon name="clock" size={14} /> {timeAgo(alert.createdAt)}</span>
        </div>
        <h3>{alert.title}</h3>
        <p className="summary">{alert.summary}</p>
        <div className="landmark">
          <Icon name="pin" size={15} />
          <span>{alert.landmark}</span>
        </div>
        <div className="source-row">
          <span>{alert.sourceName}</span>
          {alert.isVerified && (
            <span className="verified"><Icon name="verified" size={14} /> Verified</span>
          )}
        </div>
      </button>
      <div className="card-actions">
        {alert.tab === "RADAR" ? (
          <div className="feedback-actions">
            <button
              type="button"
              disabled={Boolean(voted)}
              className={voted === "still" ? "selected" : ""}
              onClick={() => onVote("still")}
            >
              <Icon name="thumb" size={15} /> Still happening <b>{counts.stillHappeningCount}</b>
            </button>
            <button
              type="button"
              disabled={Boolean(voted)}
              className={voted === "cleared" ? "selected cleared" : ""}
              onClick={() => onVote("cleared")}
            >
              <Icon name="check" size={16} /> Cleared <b>{counts.clearedCount}</b>
            </button>
          </div>
        ) : (
          <span className="board-cta">{alert.category === "JOB" ? "View opportunity" : "Read update"}</span>
        )}
        <button
          type="button"
          aria-label={saved ? "Remove bookmark" : "Save alert"}
          className={`save-button ${saved ? "saved" : ""}`}
          onClick={onSave}
        >
          <Icon name="bookmark" size={19} />
        </button>
      </div>
    </article>
  );
}

function MapView({ alerts, onOpen }: { alerts: AlertItem[]; onOpen: (alert: AlertItem) => void }) {
  const positions = [
    { left: "35%", top: "34%" },
    { left: "68%", top: "51%" },
    { left: "45%", top: "64%" },
    { left: "22%", top: "55%" },
    { left: "56%", top: "25%" },
  ];
  return (
    <div className="map-card">
      <div className="map-grid" aria-label="Map of active alerts">
        <span className="water-shape" />
        <span className="road road-one" />
        <span className="road road-two" />
        <span className="road road-three" />
        <span className="map-label label-mainland">MAINLAND</span>
        <span className="map-label label-island">ISLAND</span>
        {alerts.map((alert, index) => {
          const theme = categoryTheme[alert.category];
          return (
            <button
              type="button"
              key={alert.id}
              className="map-pin"
              style={{ ...positions[index % positions.length], background: theme.accent }}
              onClick={() => onOpen(alert)}
              aria-label={alert.title}
            >
              <Icon name={theme.icon} size={17} />
            </button>
          );
        })}
        <button type="button" className="map-locate" aria-label="Center location">
          <Icon name="locate" size={19} />
        </button>
      </div>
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

function EmptyState({ saved = false }: { saved?: boolean }) {
  return (
    <div className="empty-state">
      <span><Icon name={saved ? "bookmark" : "radar"} size={29} /></span>
      <h3>{saved ? "Nothing saved yet" : "No updates in this area"}</h3>
      <p>{saved ? "Bookmark useful alerts and jobs to find them here." : "Try another zone or check back shortly."}</p>
    </div>
  );
}

function DetailDrawer({
  alert,
  onClose,
  saved,
  onSave,
  counts,
  onVote,
  voted,
}: {
  alert: AlertItem;
  onClose: () => void;
  saved: boolean;
  onSave: () => void;
  counts: AlertItem["feedback"];
  onVote: (type: "still" | "cleared" | "flag") => void;
  voted?: string;
}) {
  const theme = categoryTheme[alert.category];
  return (
    <div className="drawer-layer" role="dialog" aria-modal="true" aria-label={alert.title}>
      <button type="button" className="drawer-backdrop" onClick={onClose} aria-label="Close details" />
      <section className="detail-drawer">
        <div className="drawer-handle" />
        <div className="detail-header">
          <span className="category-badge" style={{ color: theme.accent, background: theme.soft }}>
            <Icon name={theme.icon} size={14} /> {theme.label}
          </span>
          <div>
            <button type="button" className={`icon-button ${saved ? "saved" : ""}`} onClick={onSave}>
              <Icon name="bookmark" size={19} />
            </button>
            <button type="button" className="icon-button" onClick={onClose}>
              <Icon name="close" size={20} />
            </button>
          </div>
        </div>
        <h2>{alert.title}</h2>
        <div className="detail-time">
          <Icon name="clock" size={15} /> Posted {timeAgo(alert.createdAt)}
          {alert.isVerified && <span><Icon name="verified" size={15} /> Verified</span>}
        </div>
        <p className="detail-summary">{alert.summary}</p>
        <div className="mini-map">
          <span className="water-shape" />
          <span className="road road-one" />
          <span className="detail-pin" style={{ background: theme.accent }}><Icon name={theme.icon} size={18} /></span>
        </div>
        <div className="detail-location">
          <span><Icon name="pin" size={19} /></span>
          <div><small>Exact location</small><strong>{alert.landmark}</strong><p>{alert.zone}, Nigeria</p></div>
        </div>
        <div className="source-box">
          <div><small>Source</small><strong>{alert.sourceName}</strong></div>
          {alert.sourceUrl && (
            <a href={alert.sourceUrl} target="_blank" rel="noreferrer">
              Open source <Icon name="external" size={15} />
            </a>
          )}
        </div>
        <div className="drawer-feedback">
          <strong>{alert.tab === "RADAR" ? "What are you seeing?" : "Is this update useful?"}</strong>
          {alert.tab === "RADAR" ? (
            <div>
              <button type="button" disabled={Boolean(voted)} className={voted === "still" ? "selected" : ""} onClick={() => onVote("still")}>
                <Icon name="thumb" size={17} /> Still happening <b>{counts.stillHappeningCount}</b>
              </button>
              <button type="button" disabled={Boolean(voted)} className={voted === "cleared" ? "selected cleared" : ""} onClick={() => onVote("cleared")}>
                <Icon name="check" size={18} /> Cleared <b>{counts.clearedCount}</b>
              </button>
            </div>
          ) : (
            <button type="button" disabled={Boolean(voted)} className={voted === "flag" ? "selected flag" : ""} onClick={() => onVote("flag")}>
              <Icon name="flag" size={17} /> Report broken or inaccurate link
            </button>
          )}
        </div>
      </section>
    </div>
  );
}

function BottomNav({ route, navigate }: { route: Route; navigate: (route: Route) => void }) {
  const items: { route: Route; label: string; icon: IconName }[] = [
    { route: "radar", label: "Home", icon: "radar" },
    { route: "board", label: "Local", icon: "board" },
    { route: "notifications", label: "Alerts", icon: "bell" },
    { route: "saved", label: "Saved", icon: "bookmark" },
    { route: "profile", label: "Profile", icon: "user" },
  ];
  return (
    <nav className="bottom-nav">
      {items.map((item) => (
        <button
          type="button"
          key={item.route}
          className={route === item.route ? "active" : ""}
          onClick={() => navigate(item.route)}
        >
          <span><Icon name={item.icon} size={21} /></span>
          {item.label}
        </button>
      ))}
    </nav>
  );
}

function Notifications({
  onOpen,
}: {
  onOpen: (alert: AlertItem) => void;
}) {
  const [readIds, setReadIds] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<"all" | "priority" | "community">("all");
  const notifications = MOCK_ALERTS.slice(0, 7);
  const visibleNotifications =
    activeTab === "priority"
      ? notifications.slice(0, 2)
      : activeTab === "community"
        ? notifications.filter((item) => item.tab === "BOARD")
        : notifications;
  return (
    <div className="notifications-page">
      <div className="notification-page-header">
        <div>
          <span className="section-kicker">ALATZ UPDATES</span>
          <h1>Notifications</h1>
          <p>Important activity from your selected locations.</p>
        </div>
        <button type="button" onClick={() => setReadIds(notifications.map((item) => item.id))}>
          Mark all read
        </button>
      </div>
      <div className="notification-tabs">
        <button type="button" className={activeTab === "all" ? "active" : ""} onClick={() => setActiveTab("all")}>All</button>
        <button type="button" className={activeTab === "priority" ? "active" : ""} onClick={() => setActiveTab("priority")}>Priority</button>
        <button type="button" className={activeTab === "community" ? "active" : ""} onClick={() => setActiveTab("community")}>Community</button>
      </div>
      <div className="notification-list">
        {visibleNotifications.map((alert, index) => {
          const theme = categoryTheme[alert.category];
          const isRead = readIds.includes(alert.id);
          return (
            <button
              type="button"
              key={alert.id}
              className={`notification-item ${isRead ? "read" : ""}`}
              onClick={() => {
                setReadIds((current) => current.includes(alert.id) ? current : [...current, alert.id]);
                onOpen(alert);
              }}
            >
              <span className="notification-type" style={{ color: theme.accent, background: theme.soft }}>
                <Icon name={theme.icon} size={18} />
              </span>
              <div>
                <span>{index < 2 ? "Priority update" : theme.label}</span>
                <strong>{alert.title}</strong>
                <p>{alert.landmark}</p>
                <small>{timeAgo(alert.createdAt)}</small>
              </div>
              {!isRead && <i />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Profile({
  preferences,
  setPreferences,
  navigate,
  onLogout,
}: {
  preferences: UserPreferences;
  setPreferences: React.Dispatch<React.SetStateAction<UserPreferences>>;
  navigate: (route: Route) => void;
  onLogout: () => void;
}) {
  const [activePanel, setActivePanel] = useState<string | null>(null);
  const [profileName, setProfileName] = useState("Tobi Adebayo");
  const [profileEmail, setProfileEmail] = useState("tobi@alatz.app");

  const groups: {
    title: string;
    items: { label: string; detail?: string; icon: IconName; danger?: boolean; action?: () => void }[];
  }[] = [
    {
      title: "Publishing",
      items: [
        { label: "My Posts", detail: "2 active", icon: "board" },
        { label: "My Storefront", detail: "Set up", icon: "briefcase" },
        { label: "Verification (KYC)", detail: "Not started", icon: "verified" },
      ],
    },
    {
      title: "Account",
      items: [
        { label: "Edit Profile", icon: "user" },
        { label: "Account settings", icon: "shield" },
        { label: "My Public Profile", icon: "external" },
        { label: "Become a Street Manager", icon: "pin" },
        { label: "Help & Support", icon: "news" },
        { label: "Get the Mobile App", icon: "arrow" },
      ],
    },
    {
      title: "Legal",
      items: [
        { label: "Privacy Policy", icon: "shield" },
        { label: "About alatz", icon: "radar" },
        { label: "Terms of Use", icon: "board" },
        { label: "Log out", icon: "user", danger: true, action: onLogout },
      ],
    },
  ];

  const openItem = (label: string, action?: () => void) => {
    if (action) {
      action();
      return;
    }
    setActivePanel(label);
  };

  return (
    <div className="profile-page">
      <div className="profile-hero">
        <div className="profile-hero-top">
          <span className="profile-avatar">TA</span>
          <div>
            <h1>{profileName}</h1>
            <p>@tobiadebayo</p>
            <span><Icon name="clock" size={13} /> Joined January 2025</span>
          </div>
          <button type="button" onClick={() => setActivePanel("Edit Profile")}>Edit</button>
        </div>
        <div className="profile-stats">
          <div><strong>12</strong><span>Reports</span></div>
          <div><strong>86</strong><span>Helpful votes</span></div>
          <div><strong>4.8</strong><span>Trust score</span></div>
        </div>
      </div>

      <section className="quick-access">
        <div className="profile-section-title">
          <h2>Quick access</h2>
        </div>
        <div className="quick-grid">
          <button type="button" onClick={() => setActivePanel("My QR code")}><span><Icon name="tag" size={20} /></span>My QR code</button>
          <button type="button" onClick={() => navigate("saved")}><span><Icon name="bookmark" size={20} /></span>Saved Alerts</button>
          <button type="button" onClick={() => setActivePanel("Messages")}><span><Icon name="news" size={20} /></span>Messages<i>3</i></button>
          <button type="button" onClick={() => setActivePanel("My Subscriptions")}><span><Icon name="verified" size={20} /></span>Subscriptions</button>
          <button type="button" onClick={() => document.getElementById("alert-preferences")?.scrollIntoView({ behavior: "smooth" })}><span><Icon name="radar" size={20} /></span>Alert preferences</button>
          <button type="button" onClick={() => navigate("notifications")}><span><Icon name="bell" size={20} /></span>Activity alerts</button>
        </div>
      </section>

      <section className="settings-card" id="alert-preferences">
        <div className="profile-section-title"><h2>Alert preferences</h2><button type="button" onClick={() => navigate("notifications")}>View alerts</button></div>
        <label className="field-label" htmlFor="profile-zone">Primary location</label>
        <div className="select-wrap setup-select">
          <Icon name="pin" size={19} />
          <select id="profile-zone" value={preferences.zone} onChange={(e) => setPreferences((p) => ({ ...p, zone: e.target.value }))}>
            <option>All locations</option>
            {SERVICE_ZONES.map((item) => <option key={item}>{item}</option>)}
          </select>
          <Icon name="chevron" size={18} />
        </div>
        <div className="radius-heading">
          <span className="field-label">Active radius</span>
          <span>{preferences.radiusKm} km</span>
        </div>
        <div className="radius-options">
          {[3, 5, 10, 15].map((value) => (
            <button type="button" key={value} onClick={() => setPreferences((current) => ({ ...current, radiusKm: value }))} className={preferences.radiusKm === value ? "active" : ""}>
              {value} km
            </button>
          ))}
        </div>
        <div className="setting-row">
          <span className="setting-icon urgent"><Icon name="radar" size={19} /></span>
          <div><strong>Priority incident alerts</strong><p>Urgent updates within {preferences.radiusKm} km</p></div>
          <Switch checked={preferences.pushRadarEnabled} onChange={() => setPreferences((p) => ({ ...p, pushRadarEnabled: !p.pushRadarEnabled }))} />
        </div>
        <div className="setting-row">
          <span className="setting-icon digest"><Icon name="board" size={19} /></span>
          <div><strong>Community digest</strong><p>Jobs and neighbourhood updates</p></div>
          <Switch checked={preferences.pushBoardEnabled} onChange={() => setPreferences((p) => ({ ...p, pushBoardEnabled: !p.pushBoardEnabled }))} />
        </div>
      </section>

      {groups.map((group) => (
        <section className="profile-menu" key={group.title}>
          <h2>{group.title}</h2>
          <div>
            {group.items.map((item) => (
              <button type="button" key={item.label} className={item.danger ? "danger" : ""} onClick={() => openItem(item.label, item.action)}>
                <span><Icon name={item.icon} size={18} /></span>
                <strong>{item.label}</strong>
                {item.detail && <small>{item.detail}</small>}
                <Icon name="arrow" size={16} />
              </button>
            ))}
          </div>
        </section>
      ))}
      <p className="version">alatz • v1.0.0-beta</p>

      {activePanel && (
        <div className="profile-panel-layer">
          <button type="button" className="drawer-backdrop" onClick={() => setActivePanel(null)} aria-label="Close panel" />
          <section className="profile-panel">
            <div className="drawer-handle" />
            <div className="panel-title">
              <div><span className="section-kicker">ALATZ ACCOUNT</span><h2>{activePanel}</h2></div>
              <button type="button" onClick={() => setActivePanel(null)}><Icon name="close" size={19} /></button>
            </div>
            {activePanel === "Edit Profile" ? (
              <div className="edit-profile-form">
                <label>Full name<input value={profileName} onChange={(event) => setProfileName(event.target.value)} /></label>
                <label>Email address<input value={profileEmail} onChange={(event) => setProfileEmail(event.target.value)} /></label>
                <label>Phone number<input defaultValue="+234 803 555 0142" /></label>
                <button type="button" className="primary-button" onClick={() => setActivePanel(null)}>Save changes</button>
              </div>
            ) : activePanel === "My QR code" ? (
              <div className="qr-panel">
                <div className="mock-qr"><span>ALATZ</span></div>
                <p>Let people scan this code to view your verified public profile.</p>
                <button type="button" className="primary-button" onClick={() => setActivePanel(null)}>Done</button>
              </div>
            ) : (
              <div className="generic-panel">
                <span><Icon name={activePanel === "Messages" ? "news" : "verified"} size={28} /></span>
                <h3>{activePanel}</h3>
                <p>This section is ready for the next service integration. Your alatz account settings and preferences will appear here.</p>
                <button type="button" className="primary-button" onClick={() => setActivePanel(null)}>Got it</button>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [hasOnboarded, setHasOnboarded] = useState(() =>
    Boolean(localStorage.getItem("alatz-preferences") || localStorage.getItem("nearby-preferences")),
  );
  const [preferences, setPreferences] = useState<UserPreferences>(() => {
    try {
      const stored = localStorage.getItem("alatz-preferences") || localStorage.getItem("nearby-preferences");
      return stored ? { ...DEFAULT_PREFERENCES, ...JSON.parse(stored) } : DEFAULT_PREFERENCES;
    } catch {
      return DEFAULT_PREFERENCES;
    }
  });
  const [route, setRoute] = useState<Route>(() => routeFromPath(window.location.pathname));
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [radarFilter, setRadarFilter] = useState<"ALL" | RadarCategory>("ALL");
  const [boardFilter, setBoardFilter] = useState<"ALL" | BoardCategory>("ALL");
  const [selectedAlert, setSelectedAlert] = useState<AlertItem | null>(() => {
    const match = window.location.pathname.match(/^\/alert\/([^/]+)/);
    return match ? MOCK_ALERTS.find((alert) => alert.id === match[1]) ?? null : null;
  });
  const [feedback, setFeedback] = useState<Record<string, AlertItem["feedback"]>>(() =>
    Object.fromEntries(MOCK_ALERTS.map((alert) => [alert.id, { ...alert.feedback }])),
  );
  const [votes, setVotes] = useState<Record<string, string>>({});

  useEffect(() => {
    if (hasOnboarded) localStorage.setItem("alatz-preferences", JSON.stringify(preferences));
  }, [preferences, hasOnboarded]);

  useEffect(() => {
    const syncRoute = () => {
      setRoute(routeFromPath(window.location.pathname));
      const match = window.location.pathname.match(/^\/alert\/([^/]+)/);
      setSelectedAlert(
        match ? MOCK_ALERTS.find((alert) => alert.id === match[1]) ?? null : null,
      );
    };
    window.addEventListener("popstate", syncRoute);
    return () => window.removeEventListener("popstate", syncRoute);
  }, []);

  const zoneAlerts = useMemo(
    () =>
      MOCK_ALERTS.filter(
        (alert) => preferences.zone === "All locations" || alert.zone === preferences.zone,
      ),
    [preferences.zone],
  );

  const radarAlerts = zoneAlerts.filter(
    (alert) =>
      alert.tab === "RADAR" &&
      (!alert.expiresAt || new Date(alert.expiresAt).getTime() > Date.now()) &&
      (radarFilter === "ALL" || alert.category === radarFilter),
  );
  const boardAlerts = zoneAlerts
    .filter(
      (alert) =>
        alert.tab === "BOARD" && (boardFilter === "ALL" || alert.category === boardFilter),
    )
    .sort((a, b) => Number(b.isPinned) - Number(a.isPinned));
  const savedAlerts = MOCK_ALERTS.filter((alert) => preferences.savedAlertIds.includes(alert.id));

  const toggleSave = (id: string) => {
    setPreferences((current) => ({
      ...current,
      savedAlertIds: current.savedAlertIds.includes(id)
        ? current.savedAlertIds.filter((savedId) => savedId !== id)
        : [...current.savedAlertIds, id],
    }));
  };

  const vote = (alert: AlertItem, type: "still" | "cleared" | "flag") => {
    if (votes[alert.id]) return;
    setVotes((current) => ({ ...current, [alert.id]: type }));
    setFeedback((current) => ({
      ...current,
      [alert.id]: {
        ...current[alert.id],
        ...(type === "still"
          ? { stillHappeningCount: current[alert.id].stillHappeningCount + 1 }
          : type === "cleared"
            ? { clearedCount: current[alert.id].clearedCount + 1 }
            : { flagCount: current[alert.id].flagCount + 1 }),
      },
    }));
  };

  const completeOnboarding = (next: UserPreferences) => {
    setPreferences(next);
    localStorage.setItem("alatz-preferences", JSON.stringify(next));
    setHasOnboarded(true);
    window.history.replaceState({}, "", "/radar");
    setRoute("radar");
  };

  const navigate = (nextRoute: Route) => {
    window.history.pushState({}, "", `/${nextRoute}`);
    setSelectedAlert(null);
    setRoute(nextRoute);
  };

  const openAlert = (alert: AlertItem) => {
    window.history.pushState({}, "", `/alert/${alert.id}`);
    setSelectedAlert(alert);
  };

  const closeAlert = () => {
    window.history.replaceState({}, "", `/${route}`);
    setSelectedAlert(null);
  };

  if (!hasOnboarded) return <Onboarding onComplete={completeOnboarding} />;

  const renderCards = (alerts: AlertItem[]) =>
    alerts.length ? (
      <div className="feed-list">
        {alerts.map((alert) => (
          <AlertCard
            key={alert.id}
            alert={alert}
            saved={preferences.savedAlertIds.includes(alert.id)}
            onSave={() => toggleSave(alert.id)}
            onOpen={() => openAlert(alert)}
            counts={feedback[alert.id]}
            onVote={(type) => vote(alert, type)}
            voted={votes[alert.id]}
          />
        ))}
      </div>
    ) : <EmptyState saved={route === "saved"} />;

  return (
    <div className="app-shell">
      {(route === "radar" || route === "board") && (
        <Header
          preferences={preferences}
          setPreferences={setPreferences}
          viewMode={viewMode}
          setViewMode={setViewMode}
          showViewToggle={route === "radar"}
          onNotifications={() => navigate("notifications")}
        />
      )}
      <main className="app-content">
        {route === "radar" && (
          <>
            <div className="section-heading">
              <div><span className="live-dot" /> VERIFIED LIVE INTELLIGENCE</div>
              <h1>Your local situation</h1>
              <p>Time-sensitive updates curated for {preferences.zone}</p>
            </div>
            <FilterPills
              options={[
                { value: "ALL", label: "All alerts" },
                { value: "TRAFFIC", label: "Traffic" },
                { value: "SECURITY", label: "Security" },
                { value: "ACCIDENT", label: "Accident" },
                { value: "FIRE", label: "Fire" },
              ]}
              value={radarFilter}
              onChange={setRadarFilter}
            />
            {viewMode === "list" ? renderCards(radarAlerts) : radarAlerts.length ? <MapView alerts={radarAlerts} onOpen={openAlert} /> : <EmptyState />}
          </>
        )}
        {route === "board" && (
          <>
            <div className="section-heading board-heading">
              <div>ALATZ LOCAL</div>
              <h1>Opportunities & community</h1>
              <p>Verified jobs, essential news and selected local offers</p>
            </div>
            <FilterPills
              options={[
                { value: "ALL", label: "Everything" },
                { value: "JOB", label: "Jobs" },
                { value: "NEWS", label: "Community" },
                { value: "PROMO", label: "Promos" },
              ]}
              value={boardFilter}
              onChange={setBoardFilter}
            />
            {boardAlerts.some((item) => item.isPinned) && <p className="feed-label">Featured near you</p>}
            {renderCards(boardAlerts)}
          </>
        )}
        {route === "saved" && (
          <>
            <div className="standalone-header">
              <div><h1>Saved</h1><p>Your alerts and opportunities, all in one place.</p></div>
              <span>{savedAlerts.length}</span>
            </div>
            {renderCards(savedAlerts)}
          </>
        )}
        {route === "notifications" && <Notifications onOpen={openAlert} />}
        {route === "profile" && (
          <Profile
            preferences={preferences}
            setPreferences={setPreferences}
            navigate={navigate}
            onLogout={() => {
              localStorage.removeItem("alatz-preferences");
              localStorage.removeItem("nearby-preferences");
              window.location.href = "/";
            }}
          />
        )}
      </main>
      <BottomNav route={route} navigate={navigate} />
      {selectedAlert && (
        <DetailDrawer
          alert={selectedAlert}
          onClose={closeAlert}
          saved={preferences.savedAlertIds.includes(selectedAlert.id)}
          onSave={() => toggleSave(selectedAlert.id)}
          counts={feedback[selectedAlert.id]}
          onVote={(type) => vote(selectedAlert, type)}
          voted={votes[selectedAlert.id]}
        />
      )}
    </div>
  );
}
