"use client";

import { ContactItem } from "@/types/contact";
import { useFetch } from "@/utils/useFetch";
import Spinner from "../ui/Spinner";
import ContactIcon from "./ContactIcon";
import { DataFetcherTab } from "@/utils/dataFetcherTab";

const Contact = () => {
  return (
    <footer className="contact-section">
      <h2>Contactez-moi</h2>
      <div className="contact-grid">
        <DataFetcherTab<ContactItem> url="/api/content/contacts">
          {(contacts) =>
            contacts.map((contact) => (
              <ContactIcon
                key={contact.id}
                contact={contact}
              />
            ))
          }
        </DataFetcherTab>
      </div>
    </footer >
  );
};

export default Contact;