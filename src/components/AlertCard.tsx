import type { AlertItem, AlertCategory } from "../types/alert";
import { Icon, type IconName } from "./ui/Icon";

const categoryTheme: Record<
  AlertCategory,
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
  WATER: { label: "Water", accent: "#3b82f6", soft: "#eff6ff", icon: "map" },
  POWER: { label: "Power", accent: "#eab308", soft: "#fefce8", icon: "news" },
  JOB: { label: "Job", accent: "#2563eb", soft: "#eff6ff", icon: "briefcase" },
  NEWS: { label: "News", accent: "#0891b2", soft: "#ecfeff", icon: "news" },
  PROMO: { label: "Promo", accent: "#db2777", soft: "#fdf2f8", icon: "tag" },
  OTHER: { label: "Other", accent: "#6b7280", soft: "#f3f4f6", icon: "news" },
};

function timeAgo(iso: string) {
  const minutes = Math.max(1, Math.floor((Date.now() - new Date(iso).getTime()) / 60000));
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  return hours < 24 ? `${hours}h ago` : `${Math.floor(hours / 24)}d ago`;
}

interface AlertCardProps {
  alert: AlertItem;
  saved: boolean;
  onSave: () => void;
  onOpen: () => void;
  counts: AlertItem["feedback"];
  onVote: (type: "still" | "cleared" | "flag") => void;
  voted?: string;
}

export function AlertCard({
  alert,
  saved,
  onSave,
  onOpen,
  counts,
  onVote,
  voted,
}: AlertCardProps) {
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

export { categoryTheme, timeAgo };
