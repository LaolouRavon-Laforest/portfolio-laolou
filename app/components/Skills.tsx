import Image from "next/image";

const skillsData = [
  { name: "Shell", stars: 4, image: "/shell.png" },
  { name: "GitHub", stars: 3, image: "/github.png" },
  { name: "C", stars: 5, image: "/c.png" },
  { name: "C++", stars: 5, image: "/c++.png" },
  { name: "SFML (CSFML)", stars: 4, image: "/csfml.png" },
  { name: "Java", stars: 2, image: "/java.png" },
  { name: "Haskell", stars: 4, image: "/haskell.png" },
  { name: "JavaScript", stars: 2, image: "/javascript.png" },
  { name: "x86-64 Assembly", stars: 2, image: "/assembly.png" },
  { name: "Kotlin", stars: 1, image: "/logo_kotlin.webp" },
  { name: "Python", stars: 3, image: "/logo_python.webp" },
  { name: "Solidity", stars: 3, image: "/logo_solidity.svg" },
  { name: "TypeScript", stars: 4, image: "/logo_typescript.webp" },
  { name: "HTML", stars: 4, image: "/logo_html.png" },
  { name: "CSS", stars: 4, image: "/logo_css.png" },
  { name: "Node.js", stars: 3, image: "/logo_nodeJs.png" },
  { name: "Next.js", stars: 4, image: "/nextjs.png" },
  { name: "React", stars: 3, image: "/logo_react.webp" },
  { name: "Tailwind CSS", stars: 3, image: "/tailwind.png" },
];

const Skills = () => {
  return (
    <div className="skills-section">
      <h2>Mes Compétences</h2>
      <div className="skills-divider"></div>
      <div className="skills-grid">
        {skillsData.map((skill, index) => (
          <div key={index} className="skill-item">
            <Image
              src={skill.image}
              alt={skill.name}
              width={96}
              height={96}
              className="skill-image"
            />
            <p className="skill-name">{skill.name}</p>
            <div className="skill-stars">
              {Array.from({ length: 5 }, (_, i) => (
                <span key={i} className={i < skill.stars ? "filled" : "empty"}>
                  ★
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;