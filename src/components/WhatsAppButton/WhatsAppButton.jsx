
import { FaWhatsapp } from "react-icons/fa";
import "./WhatsAppButton.css";

function WhatsAppButton() {
  const phoneNumber = "919886048525";

  const message = encodeURIComponent(
    "Hello Tesor World! I would like to know more about your products and collections."
  );

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappURL}
      className="tw-whatsapp-button"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Tesor World on WhatsApp"
    >
      <span className="tw-whatsapp-pulse"></span>

      <span className="tw-whatsapp-tooltip">
        Chat With Us
      </span>

      <FaWhatsapp className="tw-whatsapp-icon" />
    </a>
  );
}

export default WhatsAppButton;
