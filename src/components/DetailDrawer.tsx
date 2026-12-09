import type { AlertItem } from "../types/alert";
import { Icon } from "./ui/Icon";
import { categoryTheme, timeAgo } from "./AlertCard";

interface DetailDrawerProps {
  alert: AlertItem;
  onClose: () => void;
  saved: boolean;
  onSave: () => void;
  counts: AlertItem["feedback"];
  onVote: (type: "still" | "cleared" | "flag") => void;
  voted?: string;
}

export function DetailDrawer({
  alert,
  onClose,
  saved,
  onSave,
  counts,
  onVote,
  voted,
}: DetailDrawerProps) {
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
          <div className="detail-pin" style={{ background: theme.accent }}><Icon name={theme.icon} size={18} /></div>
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
