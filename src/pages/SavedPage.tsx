import type { AlertItem, UserPreferences } from "../types/alert";
import { AlertCard } from "../components/AlertCard";
import { EmptyState } from "../components/EmptyState";
import { BottomNav, type NavRoute } from "../components/BottomNav";
import { MOCK_ALERTS } from "../data/mockAlerts";

interface SavedPageProps {
  preferences: UserPreferences;
  onNavigate: (route: NavRoute) => void;
  onAlertOpen: (alert: AlertItem) => void;
  feedback: Record<string, AlertItem["feedback"]>;
  votes: Record<string, string>;
  onVote: (alert: AlertItem, type: "still" | "cleared" | "flag") => void;
  toggleSave: (id: string) => void;
}

export function SavedPage({
  preferences,
  onNavigate,
  onAlertOpen,
  feedback,
  votes,
  onVote,
  toggleSave,
}: SavedPageProps) {
  const savedAlerts = MOCK_ALERTS.filter((alert) => preferences.savedAlertIds.includes(alert.id));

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
    ) : <EmptyState saved />;

  return (
    <>
      <div className="standalone-header">
        <div><h1>Saved</h1><p>Your alerts and opportunities, all in one place.</p></div>
        <span>{savedAlerts.length}</span>
      </div>
      {renderCards(savedAlerts)}
      <BottomNav route="saved" navigate={onNavigate} />
    </>
  );
}
