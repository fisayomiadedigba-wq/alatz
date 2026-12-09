import { Icon } from "../components/ui/Icon";
import { BottomNav, type NavRoute } from "../components/BottomNav";

interface TermsPageProps {
  onNavigate: (route: NavRoute) => void;
}

export function TermsPage({ onNavigate }: TermsPageProps) {
  return (
    <div className="static-page">
      <div className="static-header">
        <button type="button" onClick={() => onNavigate("profile")}>
          <Icon name="arrow" size={20} />
        </button>
        <h1>Terms of Use</h1>
      </div>
      <div className="static-content">
        <p className="last-updated">Last updated: January 2025</p>

        <section>
          <h2>1. Acceptance of Terms</h2>
          <p>
            By downloading, accessing, or using the alatz application, you agree to be bound by these 
            Terms of Use. If you do not agree to these terms, please do not use the app.
          </p>
        </section>

        <section>
          <h2>2. Description of Service</h2>
          <p>
            alatz provides real-time local alerts, community information, and verified updates about 
            traffic, security, accidents, fire incidents, and community events. The service is provided 
            on an "as is" basis.
          </p>
        </section>

        <section>
          <h2>3. User Responsibilities</h2>
          <p>As a user of alatz, you agree to:</p>
          <ul>
            <li>Provide accurate information when creating an account</li>
            <li>Use the app for lawful purposes only</li>
            <li>Not post false, misleading, or malicious alerts</li>
            <li>Respect the privacy and rights of other users</li>
            <li>Not attempt to circumvent security measures or exploit vulnerabilities</li>
          </ul>
        </section>

        <section>
          <h2>4. Content and Alerts</h2>
          <p>
            Alerts displayed in the app are sourced from various channels including official sources, 
            community reports, and AI-verified feeds. While we strive for accuracy, we cannot guarantee 
            the completeness or timeliness of all information. Users should verify critical information 
            through official channels.
          </p>
        </section>

        <section>
          <h2>5. User-Generated Content</h2>
          <p>
            If you submit alerts or reports to alatz, you grant us the right to use, modify, and distribute 
            this content for the purpose of providing the service. You represent that you have the right 
            to submit such content and that it does not violate any laws or third-party rights.
          </p>
        </section>

        <section>
          <h2>6. Intellectual Property</h2>
          <p>
            The alatz app, its design, and all content are owned by alatz and are protected by 
            intellectual property laws. You may not copy, modify, or distribute the app without our 
            express permission.
          </p>
        </section>

        <section>
          <h2>7. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, alatz shall not be liable for any indirect, 
            incidental, special, or consequential damages arising from your use of the app. We are not 
            responsible for decisions you make based on alerts displayed in the app.
          </p>
        </section>

        <section>
          <h2>8. Termination</h2>
          <p>
            We reserve the right to suspend or terminate your access to alatz at any time, with or 
            without cause, with or without notice.
          </p>
        </section>

        <section>
          <h2>9. Modifications to Terms</h2>
          <p>
            We may modify these terms at any time. Continued use of the app after modifications constitutes 
            acceptance of the updated terms.
          </p>
        </section>

        <section>
          <h2>10. Governing Law</h2>
          <p>
            These terms are governed by the laws of the Federal Republic of Nigeria. Any disputes 
            arising from these terms shall be resolved in Nigerian courts.
          </p>
        </section>

        <section>
          <h2>11. Contact Information</h2>
          <p>
            For questions about these terms, contact us at:
          </p>
          <a href="https://wa.me/2347026017827" target="_blank" rel="noreferrer" className="contact-link">
            <Icon name="news" size={18} /> WhatsApp: +234 702 601 7827
          </a>
        </section>
      </div>
    </div>
  );
}
