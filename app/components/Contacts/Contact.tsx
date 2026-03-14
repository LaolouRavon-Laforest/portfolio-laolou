"use client";

import { ContactItem } from "@/types/contact";
import { useFetch } from "@/utils/useFetch";
import Spinner from "../ui/Spinner";
import ContactIcon from "./ContactIcon";

const Contact = () => {
  const { data: contacts, loading, error } =
    useFetch<ContactItem[]>("/api/content/contact");

  if (loading) {
    return (
      <div className="contact-loading">
        <Spinner />
        <p>Chargement des contacts...</p>
      </div>
    );
  }

  if (error) {
    return <p className="contact-error">Erreur : {error}</p>;
  }

  if (!contacts) return null;

  return (
    <footer className="contact-section">
      <h2>Contactez-moi</h2>
      <div className="contact-grid">
        {
          contacts.map((contact, index) => (
            <ContactIcon key={index} contact={contact} />
          ))
        }
      </div>
    </footer >
  );
};

export default Contact;