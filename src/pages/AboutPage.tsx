import { Icon } from "../components/ui/Icon";
import { BottomNav, type NavRoute } from "../components/BottomNav";

interface AboutPageProps {
  onNavigate: (route: NavRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="static-page">
      <div className="static-header">
        <button type="button" onClick={() => onNavigate("profile")}>
          <Icon name="arrow" size={20} />
        </button>
        <h1>About alatz</h1>
      </div>
      <div className="static-content">
        <div className="about-hero">
          <div className="brand brand-large">
            <span className="brand-mark"><Icon name="radar" size={32} /></span>
            <span>alatz</span>
          </div>
          <p>Verified local alerts, opportunities and community intelligence.</p>
        </div>

        <section>
          <h2>Our Mission</h2>
          <p>
            alatz connects you to real-time, verified information about your immediate environment. 
            From traffic incidents and security alerts to community updates and local opportunities, 
            we help you stay informed and make better decisions.
          </p>
        </section>

        <section>
          <h2>What We Do</h2>
          <ul>
            <li>
              <strong>Radar</strong> - Time-sensitive alerts for traffic, security, accidents, and fire incidents 
              within your selected radius.
            </li>
            <li>
              <strong>Local Board</strong> - Community alerts including road closures, power outages, 
              water issues, public notices, and local events.
            </li>
            <li>
              <strong>Verified Information</strong> - All alerts are sourced from official channels, 
              community reports, and AI-verified sources.
            </li>
          </ul>
        </section>

        <section>
          <h2>How It Works</h2>
          <ol>
            <li>Select your home zone and alert radius during setup</li>
            <li>Receive real-time alerts relevant to your location</li>
            <li>Vote on alerts to help verify their accuracy</li>
            <li>Save important alerts for quick access</li>
          </ol>
        </section>

        <section>
          <h2>Privacy & Security</h2>
          <p>
            Your location data is used only to provide relevant alerts. We do not sell your personal 
            information to third parties. For details, see our Privacy Policy.
          </p>
        </section>

        <section>
          <h2>Contact Us</h2>
          <p>Have questions or feedback? Reach out to us:</p>
          <a href="https://wa.me/2347026017827" target="_blank" rel="noreferrer" className="contact-link">
            <Icon name="news" size={18} /> WhatsApp: +234 702 601 7827
          </a>
        </section>

        <section>
          <h2>Version</h2>
          <p>alatz v1.0.0-beta</p>
        </section>
      </div>
    </div>
  );
}
