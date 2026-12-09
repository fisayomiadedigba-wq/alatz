import { Icon } from "../components/ui/Icon";
import { BottomNav, type NavRoute } from "../components/BottomNav";

interface PrivacyPageProps {
  onNavigate: (route: NavRoute) => void;
}

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  return (
    <div className="static-page">
      <div className="static-header">
        <button type="button" onClick={() => onNavigate("profile")}>
          <Icon name="arrow" size={20} />
        </button>
        <h1>Privacy Policy</h1>
      </div>
      <div className="static-content">
        <p className="last-updated">Last updated: January 2025</p>

        <section>
          <h2>1. Information We Collect</h2>
          <h3>Location Data</h3>
          <p>
            We collect your approximate location to provide relevant alerts based on your selected zone 
            and radius. This data is used solely to filter alerts and is not shared with third parties.
          </p>
          <h3>Account Information</h3>
          <p>
            When you create an account, we collect your name, email address, and/or phone number. 
            This information is used for account management and authentication.
          </p>
          <h3>Usage Data</h3>
          <p>
            We collect information about how you use the app, including which alerts you view, save, 
            and vote on. This helps us improve the service and verify alert accuracy.
          </p>
        </section>

        <section>
          <h2>2. How We Use Your Information</h2>
          <ul>
            <li>To provide location-based alerts and notifications</li>
            <li>To authenticate your account and provide personalized features</li>
            <li>To improve the accuracy and relevance of alerts</li>
            <li>To communicate with you about service updates</li>
            <li>To prevent fraud and maintain security</li>
          </ul>
        </section>

        <section>
          <h2>3. Data Sharing</h2>
          <p>
            We do not sell your personal information to third parties. We may share data only in the 
            following circumstances:
          </p>
          <ul>
            <li>With your explicit consent</li>
            <li>To comply with legal obligations</li>
            <li>To protect our rights, property, or safety</li>
            <li>With trusted service providers who assist in operating our app</li>
          </ul>
        </section>

        <section>
          <h2>4. Data Security</h2>
          <p>
            We implement industry-standard security measures to protect your data, including encryption 
            and secure authentication. However, no method of transmission over the internet is 100% secure.
          </p>
        </section>

        <section>
          <h2>5. Your Rights</h2>
          <p>You have the right to:</p>
          <ul>
            <li>Access your personal data</li>
            <li>Correct inaccurate data</li>
            <li>Delete your account and associated data</li>
            <li>Opt out of push notifications</li>
            <li>Withdraw consent at any time</li>
          </ul>
        </section>

        <section>
          <h2>6. Children's Privacy</h2>
          <p>
            alatz is not intended for children under 13. We do not knowingly collect personal information 
            from children under 13.
          </p>
        </section>

        <section>
          <h2>7. Changes to This Policy</h2>
          <p>
            We may update this privacy policy from time to time. We will notify you of significant changes 
            through the app.
          </p>
        </section>

        <section>
          <h2>8. Contact Us</h2>
          <p>
            If you have questions about this privacy policy or your data, contact us at:
          </p>
          <a href="https://wa.me/2347026017827" target="_blank" rel="noreferrer" className="contact-link">
            <Icon name="news" size={18} /> WhatsApp: +234 702 601 7827
          </a>
        </section>
      </div>
    </div>
  );
}
