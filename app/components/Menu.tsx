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
      <h1 className="m-4 text-5xl font-extrabold text-gray-900 dark:text-white">
        <span className="text-transparent bg-clip-text bg-gradient-to-r to-emerald-600 from-sky-400">Portfolio de </span>
        Laolou Ravon-Laforest
      </h1>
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
