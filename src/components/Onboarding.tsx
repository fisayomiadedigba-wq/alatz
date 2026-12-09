import { useState } from "react";
import type { UserPreferences } from "../types/alert";
import { Icon } from "./ui/Icon";
import { SERVICE_ZONES } from "../data/mockAlerts";
import { detectUserZone } from "../lib/locationUtils";

const DEFAULT_PREFERENCES: UserPreferences = {
  zone: "Ikeja",
  radiusKm: 5,
  pushEnabled: true,
  savedAlertIds: [],
  categories: ["TRAFFIC", "SECURITY", "ACCIDENT", "FIRE", "WATER", "POWER", "JOB", "NEWS", "PROMO", "OTHER"],
};

interface OnboardingProps {
  onComplete: (preferences: UserPreferences) => void;
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [zone, setZone] = useState("Ikeja");
  const [radius, setRadius] = useState(5);
  const [locating, setLocating] = useState(false);
  const [locationStatus, setLocationStatus] = useState("");

  const locate = async () => {
    setLocating(true);
    setLocationStatus("");
    const result = await detectUserZone();
    setLocating(false);
    
    if (result.error) {
      setLocationStatus(result.error);
    } else if (result.zone) {
      setZone(result.zone);
      setLocationStatus(`Detected: ${result.zone}`);
    } else {
      setLocationStatus("Unable to detect your zone. Please choose manually below.");
    }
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
          <h1>Know what's happening around you.</h1>
          <p>Live road alerts, local jobs and useful updates — filtered to your area.</p>
        </div>
      </div>
      <section className="setup-card">
        <div className="setup-heading">
          <span className="step-label">Quick setup</span>
          <h2>Set your home zone</h2>
          <p>We'll prioritize updates that matter to your daily movement.</p>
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
