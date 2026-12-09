import { useState, useMemo } from "react";
import type { AlertItem, UserPreferences, RadarCategory } from "../types/alert";
import { Header } from "../components/Header";
import { AlertCard } from "../components/AlertCard";
import { MapView } from "../components/MapView";
import { FilterPills } from "../components/FilterPills";
import { EmptyState } from "../components/EmptyState";
import { BottomNav, type Route } from "../components/BottomNav";
import { MOCK_ALERTS, SERVICE_ZONES } from "../data/mockAlerts";
import { filterExpiredAlerts } from "../lib/alertUtils";

type ViewMode = "list" | "map";

interface RadarPageProps {
  preferences: UserPreferences;
  setPreferences: React.Dispatch<React.SetStateAction<UserPreferences>>;
  onNavigate: (route: Route) => void;
  onAlertOpen: (alert: AlertItem) => void;
  selectedAlert: AlertItem | null;
  feedback: Record<string, AlertItem["feedback"]>;
  votes: Record<string, string>;
  onVote: (alert: AlertItem, type: "still" | "cleared" | "flag") => void;
  toggleSave: (id: string) => void;
}

export function RadarPage({
  preferences,
  setPreferences,
  onNavigate,
  onAlertOpen,
  selectedAlert,
  feedback,
  votes,
  onVote,
  toggleSave,
}: RadarPageProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [radarFilter, setRadarFilter] = useState<"ALL" | RadarCategory>("ALL");

  const zoneAlerts = useMemo(
    () =>
      MOCK_ALERTS.filter(
        (alert) => preferences.zone === "All locations" || alert.zone === preferences.zone,
      ),
    [preferences.zone],
  );

  const radarAlerts = filterExpiredAlerts(zoneAlerts).filter(
    (alert) =>
      alert.tab === "RADAR" &&
      (radarFilter === "ALL" || alert.category === radarFilter),
  );

  const renderCards = (alerts: AlertItem[]) =>
    alerts.length ? (
      <div className="feed-list">
        {alerts.map((alert) => (
          <AlertCard
            key={alert.id}
            alert={alert}
            saved={preferences.savedAlertIds.includes(alert.id)}
            onSave={() => toggleSave(alert.id)}
            onOpen={() => onAlertOpen(alert)}
            counts={feedback[alert.id]}
            onVote={(type) => onVote(alert, type)}
            voted={votes[alert.id]}
          />
        ))}
      </div>
    ) : <EmptyState />;

  return (
    <>
      <Header
        preferences={preferences}
        setPreferences={setPreferences}
        viewMode={viewMode}
        setViewMode={setViewMode}
        showViewToggle={true}
        onNotifications={() => onNavigate("notifications")}
        serviceZones={SERVICE_ZONES}
      />
      <main className="app-content">
        <div className="section-heading">
          <div><span className="live-dot" /> VERIFIED LIVE INTELLIGENCE</div>
          <h1>Your local situation</h1>
          <p>Time-sensitive updates curated for {preferences.zone}</p>
        </div>
        <FilterPills
          options={[
            { value: "ALL" as const, label: "All alerts" },
            { value: "TRAFFIC" as const, label: "Traffic" },
            { value: "SECURITY" as const, label: "Security" },
            { value: "ACCIDENT" as const, label: "Accident" },
            { value: "FIRE" as const, label: "Fire" },
          ]}
          value={radarFilter}
          onChange={setRadarFilter}
        />
        {viewMode === "list" ? renderCards(radarAlerts) : radarAlerts.length ? <MapView alerts={radarAlerts} onOpen={onAlertOpen} /> : <EmptyState />}
      </main>
      <BottomNav route="radar" navigate={onNavigate} />
    </>
  );
}
