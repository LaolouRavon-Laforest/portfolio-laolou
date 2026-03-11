const About = () => {
  return (
    <div className="about">
      <h1>Qui suis-je</h1>
      <div className="about-content">
        <img src="/laolou.jpg" alt="Laolou Ravon-Laforest" />
        <div className="about-text">
          <p>
            Étudiant en 3ᵉ année à Epitech Lyon, je suis passionné par la programmation et la création de projets concrets.
            Mon parcours m'a permis de travailler sur des applications très variées : des systèmes UNIX en C, des jeux en C++/SFML, des smart contracts Solidity, et des plateformes web modernes avec Next.js, TypeScript et Tailwind CSS.
          </p>
          <p>
            J'ai expérimenté le développement en solo comme en équipe, participé à des workshops blockchain et IA, et contribué à des projets collaboratifs au sein du Hub d'Epitech.
            Cette diversité m'a appris à résoudre des problèmes complexes, à m'adapter et à communiquer efficacement avec mes coéquipiers.
          </p>
          <p>
            Curieux, rigoureux et motivé, je cherche à approfondir mes compétences et à contribuer à des projets ambitieux qui ont du sens, tout en continuant à apprendre au contact de technologies nouvelles et d'environnements stimulants.
          </p>
          <p>
            Si vous souhaitez découvrir mes projets ou discuter de collaborations, je serais ravi d'échanger avec vous.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;