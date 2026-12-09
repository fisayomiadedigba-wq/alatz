import { useState, useMemo } from "react";
import type { AlertItem, UserPreferences, BoardCategory } from "../types/alert";
import { Header } from "../components/Header";
import { AlertCard } from "../components/AlertCard";
import { FilterPills } from "../components/FilterPills";
import { EmptyState } from "../components/EmptyState";
import { PostAlertCard } from "../components/PostAlertCard";
import { BottomNav, type Route } from "../components/BottomNav";
import { MOCK_ALERTS, SERVICE_ZONES } from "../data/mockAlerts";

interface BoardPageProps {
  preferences: UserPreferences;
  setPreferences: React.Dispatch<React.SetStateAction<UserPreferences>>;
  onNavigate: (route: Route) => void;
  onAlertOpen: (alert: AlertItem) => void;
  feedback: Record<string, AlertItem["feedback"]>;
  votes: Record<string, string>;
  onVote: (alert: AlertItem, type: "still" | "cleared" | "flag") => void;
  toggleSave: (id: string) => void;
}

export function BoardPage({
  preferences,
  setPreferences,
  onNavigate,
  onAlertOpen,
  feedback,
  votes,
  onVote,
  toggleSave,
}: BoardPageProps) {
  const [boardFilter, setBoardFilter] = useState<"ALL" | BoardCategory>("ALL");

  const zoneAlerts = useMemo(
    () =>
      MOCK_ALERTS.filter(
        (alert) => preferences.zone === "All locations" || alert.zone === preferences.zone,
      ),
    [preferences.zone],
  );

  const boardAlerts = zoneAlerts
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
        viewMode="list"
        setViewMode={() => {}}
        showViewToggle={false}
        onNotifications={() => onNavigate("notifications")}
        serviceZones={SERVICE_ZONES}
      />
      <main className="app-content">
        <div className="section-heading board-heading">
          <div>ALATZ LOCAL</div>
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
        {boardAlerts.some((item) => item.isPinned) && <p className="feed-label">Featured near you</p>}
        {renderCards(boardAlerts)}
      </main>
      <BottomNav route="board" navigate={onNavigate} />
    </>
  );
}
