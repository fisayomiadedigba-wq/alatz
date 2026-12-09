import { useState } from "react";
import type { UserPreferences, AlertCategory } from "../types/alert";
import { Icon } from "./ui/Icon";
import { Switch } from "./ui/Switch";
import { SERVICE_ZONES } from "../data/mockAlerts";
import { detectUserZone } from "../lib/locationUtils";
import type { NavRoute } from "./BottomNav";

interface ProfileProps {
  preferences: UserPreferences;
  setPreferences: React.Dispatch<React.SetStateAction<UserPreferences>>;
  navigate: (route: NavRoute) => void;
  onLogout: () => void;
}

export function Profile({
  preferences,
  setPreferences,
  navigate,
  onLogout,
}: ProfileProps) {
  const [activePanel, setActivePanel] = useState<string | null>(null);
  const [categoriesExpanded, setCategoriesExpanded] = useState(false);
  const [profileName, setProfileName] = useState("Tobi Adebayo");
  const [profileEmail, setProfileEmail] = useState("tobi@alatz.app");

  const groups: {
    title: string;
    items: { label: string; detail?: string; icon: string; danger?: boolean; action?: () => void }[];
  }[] = [
    {
      title: "Account",
      items: [
        { label: "Edit Profile", icon: "user" },
        { label: "Help & Support", icon: "news" },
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
    if (label === "Privacy Policy") {
      navigate("privacy");
    } else if (label === "About alatz") {
      navigate("about");
    } else if (label === "Terms of Use") {
      navigate("terms");
    } else {
      setActivePanel(label);
    }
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

      <section className="settings-card" id="alert-preferences">
        <div className="profile-section-title"><h2>Alert preferences</h2><button type="button" onClick={() => navigate("notifications")}>View alerts</button></div>
        <div className="location-section">
          <span className="field-label">Primary location</span>
          <div className="current-location">
            <Icon name="pin" size={19} />
            <span>{preferences.zone}</span>
            <button type="button" className="update-location-btn" onClick={async () => {
              const result = await detectUserZone();
              if (result.zone) {
                setPreferences((p) => ({ ...p, zone: result.zone }));
              }
            }}>
              <Icon name="locate" size={16} /> Update
            </button>
          </div>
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
          <div><strong>Push notifications</strong><p>Receive alerts for your selected categories</p></div>
          <Switch checked={preferences.pushEnabled} onChange={() => setPreferences((p) => ({ ...p, pushEnabled: !p.pushEnabled }))} />
        </div>
        <div className="category-preferences">
          <button
            type="button"
            className="category-header"
            onClick={() => setCategoriesExpanded(!categoriesExpanded)}
          >
            <span className="field-label">Alert categories</span>
            <Icon name="arrow" size={16} style={{ transform: categoriesExpanded ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }} />
          </button>
          {categoriesExpanded && (
            <div className="category-toggles">
              {(["TRAFFIC", "SECURITY", "ACCIDENT", "FIRE", "WATER", "POWER", "JOB", "NEWS", "OTHER"] as AlertCategory[]).map((cat) => (
                <div key={cat} className="category-toggle-row">
                  <span>{cat.charAt(0) + cat.slice(1).toLowerCase()}</span>
                  <Switch
                    checked={preferences.categories.includes(cat)}
                    onChange={() => {
                      setPreferences((p) => ({
                        ...p,
                        categories: p.categories.includes(cat)
                          ? p.categories.filter((c) => c !== cat)
                          : [...p.categories, cat],
                      }));
                    }}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {groups.map((group) => (
        <section className="profile-menu" key={group.title}>
          <h2>{group.title}</h2>
          <div>
            {group.items.map((item) => (
              <button type="button" key={item.label} className={item.danger ? "danger" : ""} onClick={() => openItem(item.label, item.action)}>
                <span><Icon name={item.icon as any} size={18} /></span>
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
            ) : (
              <div className="generic-panel">
                <span><Icon name="verified" size={28} /></span>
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
