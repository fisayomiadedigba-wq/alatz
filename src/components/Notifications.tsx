import { useState } from "react";
import type { AlertItem } from "../types/alert";
import { Icon } from "./ui/Icon";
import { categoryTheme, timeAgo } from "./AlertCard";
import { MOCK_ALERTS } from "../data/mockAlerts";

interface NotificationsProps {
  onOpen: (alert: AlertItem) => void;
}

export function Notifications({
  onOpen,
}: NotificationsProps) {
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
