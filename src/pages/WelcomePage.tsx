import { Icon } from "../components/ui/Icon";
import type { NavRoute } from "../components/BottomNav";

interface WelcomePageProps {
  onNavigate: (route: NavRoute) => void;
  onNavigateToSignup: () => void;
}

export function WelcomePage({ onNavigate, onNavigateToSignup }: WelcomePageProps) {
  return (
    <div className="auth-page">
      <div className="auth-header">
        <div className="brand brand-large">
          <span className="brand-mark"><Icon name="home" size={32} /></span>
          <span>alatz</span>
        </div>
        <h1>Welcome back!</h1>
        <p>Sign in to access your local alerts and community updates.</p>
      </div>

      <div className="auth-form">
        <label>Email address
          <input type="email" placeholder="you@example.com" />
        </label>
        <label>Password
          <input type="password" placeholder="••••••••" />
        </label>
        <button type="button" className="primary-button" onClick={() => onNavigate("home")}>
          Sign In
        </button>

        <div className="social-divider">
          <span>or continue with</span>
        </div>

        <div className="social-buttons">
          <button type="button" className="social-button" onClick={() => onNavigate("home")}>
            <Icon name="news" size={20} />
            Google
          </button>
          <button type="button" className="social-button" onClick={() => onNavigate("home")}>
            <Icon name="verified" size={20} />
            Apple
          </button>
        </div>

        <div className="auth-footer">
          <p>Don't have an account? <button type="button" onClick={onNavigateToSignup}>Sign up</button></p>
        </div>
      </div>
    </div>
  );
}
