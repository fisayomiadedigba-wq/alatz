import { Icon, type IconName } from "./ui/Icon";

type NavRoute = "home" | "notifications" | "saved" | "profile";

interface BottomNavProps {
  route: NavRoute;
  navigate: (path: string) => void;
}

const routePaths: Record<NavRoute, string> = {
  home: "/",
  notifications: "/notifications",
  saved: "/saved",
  profile: "/profile",
};

export function BottomNav({ route, navigate }: BottomNavProps) {
  const items: { route: NavRoute; label: string; icon: IconName }[] = [
    { route: "home", label: "Home", icon: "home" },
    { route: "notifications", label: "Alerts", icon: "bell" },
    { route: "saved", label: "Saved", icon: "bookmark" },
    { route: "profile", label: "Profile", icon: "user" },
  ];
  return (
    <nav className="bottom-nav">
      {items.map((item) => (
        <button
          type="button"
          key={item.route}
          className={route === item.route ? "active" : ""}
          onClick={() => navigate(routePaths[item.route])}
        >
          <span><Icon name={item.icon} size={21} /></span>
          {item.label}
        </button>
      ))}
    </nav>
  );
}

export type { NavRoute };
