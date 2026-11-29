import { FaWhatsapp } from "react-icons/fa6";
import { whatsappUrl } from "@/lib/contact";

/**
 * Round WhatsApp button fixed to the bottom-right corner on tablets and
 * desktops (shown from 768px up, see `.rc_whatsapp_float` in
 * styles/custom.css). Phones get WhatsApp in MobileContactBar instead, so the
 * two never show at the same time.
 *
 * ContactClickTracking reports clicks to GTM as whatsapp_click;
 * `data-contact-location` marks them as coming from this button.
 */
const WhatsAppFloat = () => {
  const whatsapp = whatsappUrl();
  if (!whatsapp) return null;

  return (
    <a
      href={whatsapp}
      className="rc_whatsapp_float"
      data-contact-location="desktop_float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Rehabana on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <FaWhatsapp aria-hidden="true" />
    </a>
  );
};

export default WhatsAppFloat;
