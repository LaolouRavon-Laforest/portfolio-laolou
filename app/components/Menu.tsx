"use client";

import { useEffect, useState } from "react";

const Menu = () => {
  const [activeSection, setActiveSection] = useState<string>("welcome");

  const handleScroll = () => {
    const sections = ["welcome", "about", "projects", "skills", "hobbies", "contact"];
    let currentSection = "welcome";

    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) {
        const rect = element.getBoundingClientRect();
        if (rect.top <= 150 && rect.bottom >= 150) {
          currentSection = section;
        }
      }
    });
    setActiveSection(currentSection);
  };

  useEffect(() => {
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
        {[
          { id: "welcome", label: "Accueil" },
          { id: "about", label: "Qui suis-je ?" },
          { id: "projects", label: "Mes Projets" },
          { id: "skills", label: "Mes Compétences" },
          { id: "hobbies", label: "Mes Hobbies" },
          { id: "contact", label: "Contact" },
        ].map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className={`menuButton ${activeSection === id ? "font-semibold text white" : "text-stone-700 dark:text-slate-50"}`}
            onClick={() => setActiveSection(id)}
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Menu;
