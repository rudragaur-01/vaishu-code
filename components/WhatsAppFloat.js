import { whatsappLink } from "@/content/site";
import Icon from "./Icon";

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Hi Vaishu Enterprises, I have a packaging enquiry.")}
      className="wa-float"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <Icon name="whatsapp" size={30} />
    </a>
  );
}
