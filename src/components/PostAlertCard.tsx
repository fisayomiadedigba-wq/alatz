import { Icon } from "./ui/Icon";

interface PostAlertCardProps {
  zone: string;
}

const WHATSAPP_NUMBER = "2347026017827";

export function PostAlertCard({ zone }: PostAlertCardProps) {
  const openWhatsApp = () => {
    const message = encodeURIComponent(`Hi, I'd like to post a featured job/sponsored alert in ${zone}.`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  return (
    <div className="post-alert-card">
      <div className="post-alert-content">
        <div>
          <h3>Post a Job or Sponsored Alert</h3>
          <p>Reach thousands in your area with a featured posting.</p>
        </div>
        <button type="button" className="whatsapp-button" onClick={openWhatsApp}>
          <Icon name="news" size={18} />
          Post via WhatsApp →
        </button>
      </div>
    </div>
  );
}
