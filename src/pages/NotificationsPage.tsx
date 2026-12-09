import type { AlertItem } from "../types/alert";
import { Notifications } from "../components/Notifications";
import { BottomNav, type NavRoute } from "../components/BottomNav";

interface NotificationsPageProps {
  onNavigate: (route: NavRoute) => void;
  onAlertOpen: (alert: AlertItem) => void;
}

export function NotificationsPage({
  onNavigate,
  onAlertOpen,
}: NotificationsPageProps) {
  return (
    <>
      <Notifications onOpen={onAlertOpen} />
      <BottomNav route="notifications" navigate={onNavigate} />
    </>
  );
}
