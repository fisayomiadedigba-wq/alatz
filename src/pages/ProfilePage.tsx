import type { UserPreferences } from "../types/alert";
import { Profile } from "../components/Profile";
import { BottomNav, type Route } from "../components/BottomNav";

interface ProfilePageProps {
  preferences: UserPreferences;
  setPreferences: React.Dispatch<React.SetStateAction<UserPreferences>>;
  onNavigate: (route: Route) => void;
  onLogout: () => void;
}

export function ProfilePage({
  preferences,
  setPreferences,
  onNavigate,
  onLogout,
}: ProfilePageProps) {
  return (
    <>
      <Profile
        preferences={preferences}
        setPreferences={setPreferences}
        navigate={onNavigate}
        onLogout={onLogout}
      />
      <BottomNav route="profile" navigate={onNavigate} />
    </>
  );
}
