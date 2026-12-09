import { useState, useMemo } from "react";
import type { AlertItem, UserPreferences, RadarCategory, BoardCategory } from "../types/alert";
import { Header } from "../components/Header";
import { AlertCard } from "../components/AlertCard";
import { MapView } from "../components/MapView";
import { FilterPills } from "../components/FilterPills";
import { EmptyState } from "../components/EmptyState";
import { PostAlertCard } from "../components/PostAlertCard";
import { BottomNav, type NavRoute } from "../components/BottomNav";
import { MOCK_ALERTS, SERVICE_ZONES } from "../data/mockAlerts";
import { filterExpiredAlerts } from "../lib/alertUtils";

type ViewMode = "list" | "map";
type HomeTab = "urgent" | "jobs";

interface HomePageProps {
  preferences: UserPreferences;
  setPreferences: React.Dispatch<React.SetStateAction<UserPreferences>>;
  onNavigate: (route: NavRoute) => void;
  onAlertOpen: (alert: AlertItem) => void;
  selectedAlert: AlertItem | null;
  feedback: Record<string, AlertItem["feedback"]>;
  votes: Record<string, string>;
  onVote: (alert: AlertItem, type: "still" | "cleared" | "flag") => void;
  toggleSave: (id: string) => void;
}

export function HomePage({
  preferences,
  setPreferences,
  onNavigate,
  onAlertOpen,
  selectedAlert,
  feedback,
  votes,
  onVote,
  toggleSave,
}: HomePageProps) {
  const [homeTab, setHomeTab] = useState<HomeTab>("urgent");
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [radarFilter, setRadarFilter] = useState<"ALL" | RadarCategory>("ALL");
  const [boardFilter, setBoardFilter] = useState<"ALL" | BoardCategory>("ALL");

  const zoneAlerts = useMemo(
    () =>
      MOCK_ALERTS.filter(
        (alert) => preferences.zone === "All locations" || alert.zone === preferences.zone,
      ),
    [preferences.zone],
  );

  const urgentAlerts = filterExpiredAlerts(zoneAlerts).filter(
    (alert) =>
      alert.tab === "RADAR" &&
      (radarFilter === "ALL" || alert.category === radarFilter),
  );

  const jobsAlerts = zoneAlerts
    .filter(
      (alert) =>
        alert.tab === "BOARD" && (boardFilter === "ALL" || alert.category === boardFilter),
    )
    .sort((a, b) => Number(b.isPinned) - Number(a.isPinned));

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
        showViewToggle={homeTab === "urgent"}
        onNotifications={() => onNavigate("notifications")}
        serviceZones={SERVICE_ZONES}
      />
      <main className="app-content">
        <div className="home-tab-toggle">
          <button
            type="button"
            className={homeTab === "urgent" ? "active" : ""}
            onClick={() => setHomeTab("urgent")}
          >
            <span className="live-dot" /> Urgent Alerts
          </button>
          <button
            type="button"
            className={homeTab === "jobs" ? "active" : ""}
            onClick={() => setHomeTab("jobs")}
          >
            Jobs & Offers
          </button>
        </div>

        {homeTab === "urgent" ? (
          <>
            <div className="section-heading">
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
            {viewMode === "list" ? renderCards(urgentAlerts) : urgentAlerts.length ? <MapView alerts={urgentAlerts} onOpen={onAlertOpen} /> : <EmptyState />}
          </>
        ) : (
          <>
            <div className="section-heading board-heading">
              <h1>Jobs & Local Offers</h1>
              <p>Featured job postings, community news and sponsored local promotions</p>
            </div>
            <PostAlertCard zone={preferences.zone} />
            <FilterPills
              options={[
                { value: "ALL" as const, label: "Everything" },
                { value: "JOB" as const, label: "Jobs" },
                { value: "NEWS" as const, label: "Community" },
                { value: "PROMO" as const, label: "Promos" },
              ]}
              value={boardFilter}
              onChange={setBoardFilter}
            />
            {jobsAlerts.some((item) => item.isPinned) && <p className="feed-label">Featured near you</p>}
            {renderCards(jobsAlerts)}
          </>
        )}
      </main>
      <BottomNav route="radar" navigate={onNavigate} />
    </>
  );
}
