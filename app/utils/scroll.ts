export const getActiveSection = (sections: string[], offset = 150) => {
  let currentSection = sections[0] || "";
  sections.forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top <= offset && rect.bottom >= offset) currentSection = id;
    }
  });
  return currentSection;
};
