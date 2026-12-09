import { Icon } from "./ui/Icon";

interface EmptyStateProps {
  saved?: boolean;
}

export function EmptyState({ saved = false }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <span><Icon name={saved ? "bookmark" : "radar"} size={29} /></span>
      <h3>{saved ? "Nothing saved yet" : "No updates in this area"}</h3>
      <p>{saved ? "Bookmark useful alerts and jobs to find them here." : "Try another zone or check back shortly."}</p>
    </div>
  );
}
