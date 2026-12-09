import { useState, useEffect, useMemo } from "react";
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { AuthProvider } from "./contexts/AuthContext";
import { Onboarding } from "./components/Onboarding";
import { WelcomePage } from "./pages/WelcomePage";
import { HomePage } from "./pages/HomePage";
import { NotificationsPage } from "./pages/NotificationsPage";
import { SavedPage } from "./pages/SavedPage";
import { ProfilePage } from "./pages/ProfilePage";
import { AboutPage } from "./pages/AboutPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { TermsPage } from "./pages/TermsPage";
import { LoginPage } from "./pages/LoginPage";
import { SignupPage } from "./pages/SignupPage";
import { DetailDrawer } from "./components/DetailDrawer";
import { BottomNav } from "./components/BottomNav";
import { MOCK_ALERTS } from "./data/mockAlerts";
import type { AlertItem, UserPreferences } from "./types/alert";

const DEFAULT_PREFERENCES: UserPreferences = {
  zone: "Ikeja",
  radiusKm: 5,
  pushEnabled: true,
  savedAlertIds: [],
  categories: ["TRAFFIC", "SECURITY", "ACCIDENT", "FIRE", "WATER", "POWER", "JOB", "NEWS", "PROMO", "OTHER"],
};

function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();
  const [hasOnboarded, setHasOnboarded] = useState(() =>
    Boolean(localStorage.getItem("alatz-preferences") || localStorage.getItem("nearby-preferences")),
  );
  const [preferences, setPreferences] = useState<UserPreferences>(() => {
    try {
      const stored = localStorage.getItem("alatz-preferences") || localStorage.getItem("nearby-preferences");
      return stored ? { ...DEFAULT_PREFERENCES, ...JSON.parse(stored) } : DEFAULT_PREFERENCES;
    } catch {
      return DEFAULT_PREFERENCES;
    }
  });
  const [selectedAlert, setSelectedAlert] = useState<AlertItem | null>(null);
  const [feedback, setFeedback] = useState<Record<string, AlertItem["feedback"]>>(() =>
    Object.fromEntries(MOCK_ALERTS.map((alert) => [alert.id, { ...alert.feedback }])),
  );
  const [votes, setVotes] = useState<Record<string, string>>({});

  useEffect(() => {
    if (hasOnboarded) localStorage.setItem("alatz-preferences", JSON.stringify(preferences));
  }, [preferences, hasOnboarded]);

  const toggleSave = (id: string) => {
    setPreferences((current) => ({
      ...current,
      savedAlertIds: current.savedAlertIds.includes(id)
        ? current.savedAlertIds.filter((savedId) => savedId !== id)
        : [...current.savedAlertIds, id],
    }));
  };

  const vote = (alert: AlertItem, type: "still" | "cleared" | "flag") => {
    if (votes[alert.id]) return;
    setVotes((current) => ({ ...current, [alert.id]: type }));
    setFeedback((current) => ({
      ...current,
      [alert.id]: {
        ...current[alert.id],
        ...(type === "still"
          ? { stillHappeningCount: current[alert.id].stillHappeningCount + 1 }
          : type === "cleared"
            ? { clearedCount: current[alert.id].clearedCount + 1 }
            : { flagCount: current[alert.id].flagCount + 1 }),
      },
    }));
  };

  const completeOnboarding = (next: UserPreferences) => {
    setPreferences(next);
    localStorage.setItem("alatz-preferences", JSON.stringify(next));
    setHasOnboarded(true);
  };

  const handleAlertOpen = (alert: AlertItem) => {
    setSelectedAlert(alert);
  };

  const handleAlertClose = () => {
    setSelectedAlert(null);
  };

  const handleLogout = () => {
    localStorage.removeItem("alatz-preferences");
    localStorage.removeItem("nearby-preferences");
    window.location.href = "/";
  };

  const handleLogin = () => {
    setHasOnboarded(true);
    navigate("/");
  };

  const handleSignup = () => {
    setHasOnboarded(true);
    navigate("/");
  };

  if (!hasOnboarded) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage onLogin={handleLogin} onNavigateToSignup={() => navigate("/signup")} />} />
        <Route path="/signup" element={<SignupPage onSignup={handleSignup} onNavigateToLogin={() => navigate("/login")} />} />
        <Route path="*" element={<WelcomePage onNavigate={navigate} onNavigateToSignup={() => navigate("/signup")} />} />
      </Routes>
    );
  }

  return (
    <div className="app-shell">
      <Routes>
        <Route path="/login" element={<LoginPage onLogin={handleLogin} onNavigateToSignup={() => navigate("/signup")} />} />
        <Route path="/signup" element={<SignupPage onSignup={handleSignup} onNavigateToLogin={() => navigate("/login")} />} />
        <Route
          path="/"
          element={
            <HomePage
              preferences={preferences}
              setPreferences={setPreferences}
              onNavigate={navigate}
              onAlertOpen={handleAlertOpen}
              selectedAlert={selectedAlert}
              feedback={feedback}
              votes={votes}
              onVote={vote}
              toggleSave={toggleSave}
            />
          }
        />
        <Route
          path="/radar"
          element={
            <HomePage
              preferences={preferences}
              setPreferences={setPreferences}
              onNavigate={navigate}
              onAlertOpen={handleAlertOpen}
              selectedAlert={selectedAlert}
              feedback={feedback}
              votes={votes}
              onVote={vote}
              toggleSave={toggleSave}
            />
          }
        />
        <Route
          path="/notifications"
          element={
            <NotificationsPage
              onNavigate={navigate}
              onAlertOpen={handleAlertOpen}
            />
          }
        />
        <Route
          path="/saved"
          element={
            <SavedPage
              preferences={preferences}
              onNavigate={navigate}
              onAlertOpen={handleAlertOpen}
              feedback={feedback}
              votes={votes}
              onVote={vote}
              toggleSave={toggleSave}
            />
          }
        />
        <Route
          path="/profile"
          element={
            <ProfilePage
              preferences={preferences}
              setPreferences={setPreferences}
              onNavigate={navigate}
              onLogout={handleLogout}
            />
          }
        />
        <Route
          path="/about"
          element={<AboutPage onNavigate={navigate} />}
        />
        <Route
          path="/privacy"
          element={<PrivacyPage onNavigate={navigate} />}
        />
        <Route
          path="/terms"
          element={<TermsPage onNavigate={navigate} />}
        />
      </Routes>
      {selectedAlert && (
        <DetailDrawer
          alert={selectedAlert}
          onClose={handleAlertClose}
          saved={preferences.savedAlertIds.includes(selectedAlert.id)}
          onSave={() => toggleSave(selectedAlert.id)}
          counts={feedback[selectedAlert.id]}
          onVote={(type) => vote(selectedAlert, type)}
          voted={votes[selectedAlert.id]}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </AuthProvider>
    </ErrorBoundary>
  );
}
