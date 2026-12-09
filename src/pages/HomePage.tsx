import { useState, useMemo } from "react";
import type { AlertItem, UserPreferences } from "../types/alert";
import { Header } from "../components/Header";
import { AlertCard } from "../components/AlertCard";
import { EmptyState } from "../components/EmptyState";
import { BottomNav, type NavRoute } from "../components/BottomNav";
import { Icon } from "../components/ui/Icon";
import { MOCK_ALERTS, SERVICE_ZONES } from "../data/mockAlerts";
import { filterExpiredAlerts } from "../lib/alertUtils";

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
  const [searchQuery, setSearchQuery] = useState("");

  const zoneAlerts = useMemo(
    () =>
      MOCK_ALERTS.filter(
        (alert) => preferences.zone === "All locations" || alert.zone === preferences.zone,
      ),
    [preferences.zone],
  );

  const filteredAlerts = useMemo(() => {
    let alerts = filterExpiredAlerts(zoneAlerts);
    
    // Filter by user's selected categories (only if categories are defined and not empty)
    if (preferences.categories && preferences.categories.length > 0) {
      alerts = alerts.filter((alert) => preferences.categories.includes(alert.category));
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      alerts = alerts.filter(
        (alert) =>
          alert.title.toLowerCase().includes(query) ||
          alert.summary.toLowerCase().includes(query) ||
          alert.zone.toLowerCase().includes(query),
      );
    }
    
    return alerts.sort((a, b) => Number(b.isPinned) - Number(a.isPinned));
  }, [zoneAlerts, searchQuery, preferences.categories]);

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
        viewMode="list"
        setViewMode={() => {}}
        showViewToggle={false}
        onNotifications={() => onNavigate("notifications")}
        serviceZones={SERVICE_ZONES}
      />
      <main className="app-content">
        <div className="search-bar">
          <Icon name="news" size={18} />
          <input
            type="text"
            placeholder="Search alerts, locations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {renderCards(filteredAlerts)}
      </main>
      <BottomNav route="home" navigate={onNavigate} />
    </>
  );
}
