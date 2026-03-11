import Image from "next/image";

const Contact = () => {
  const contacts = [
    {
      type: "Email",
      value: "laolou.laforest-ravon@epitech.eu",
      href: "mailto:laolou.laforest-ravon@epitech.eu",
      icon: "/logo_email_white.png"
    },
    {
      type: "Téléphone",
      value: "+33 6 45 0 97 32",
      href: "tel:+33645809732",
      icon: "/logo_phone_white.png"
    },
    {
      type: "LinkedIn",
      value: "Linkedin",
      href: "https://www.linkedin.com/in/laolou-ravon-laforest-023213281/",
      icon: "/logo_linkedin_white.png"
    },
    {
      type: "GitHub",
      value: "Github",
      href: "https://github.com/LaolouRavon-Laforest",
      icon: "/logo_github_white.jpeg"
    },
  ];

  return (
    <footer className="contact-section">
      <h2>Contactez-moi</h2>
      <div className="contact-grid">
        {contacts.map((contact, index) => (
          <a key={index} href={contact.href} className="contact-card" target="_blank" rel="noopener noreferrer">
            <div className="contact-icon">
              <Image src={contact.icon} alt={contact.type} width={60} height={60} />
            </div>
            <p className="contact-value">{contact.value}</p>
          </a>
        ))}
      </div>
    </footer>
  );
};

export default Contact;