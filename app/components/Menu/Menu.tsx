"use client";

import { useEffect, useState } from "react";
import MenuButton from "./MenuButton";
import { getActiveSection } from "@/utils/scroll";

const sections = [
  { id: "welcome", label: "Accueil" },
  { id: "about", label: "Qui suis-je ?" },
  { id: "projects", label: "Mes Projets" },
  { id: "skills", label: "Mes Compétences" },
  { id: "hobbies", label: "Mes Hobbies" },
  { id: "contact", label: "Contact" },
];

const Menu = () => {
  const [activeSection, setActiveSection] = useState<string>("welcome");

  useEffect(() => {
    const handleScroll = () => {
      const current = getActiveSection(sections.map(s => s.id));
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="navbar">
      <a
        href="/"
        className={`menuButton navbar-title ${activeSection === "welcome" ? "font-semibold text-white" : "text-stone-700 dark:text-slate-50"}`}
        onClick={() => setActiveSection("welcome")}
      >
        Laolou Ravon Laforest
      </a>

      <div className="menuContainer">
        {sections.map(({ id, label }) => (
          <MenuButton key={id} id={id} label={label} active={activeSection === id} onClick={setActiveSection} />
        ))}
      </div>
    </nav>
  );
};

export default Menu;