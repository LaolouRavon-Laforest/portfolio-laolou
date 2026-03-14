import Image from "next/image";
import { ContactItem } from "@/types/contact";

const ContactIcon = ({ contact }: { contact: ContactItem }) => (
  <a
    href={contact.href}
    className="contact-card"
    target="_blank"
    rel="noopener noreferrer"
  >
    <div className="contact-icon">
      <Image
        src={contact.icon}
        alt={contact.type}
        width={60}
        height={60}
      />
    </div>
    <p className="contact-value">{contact.value}</p>
  </a>
);
export default ContactIcon;