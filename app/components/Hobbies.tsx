import Image from "next/image";

const hobbiesData = [
  { name: "Ski - Niveau étoile d'or, en famille ou entre amis", image: "/ski.png" },
  { name: "Bricolage - Maquettes, mécanique, jardinage, légos et méga blocks", image: "/bricolage.png" },
  { name: "Musique - Batterie et percussions (9 ans), basse (1 an), participation à 3 orchestres", image: "/music.png" },
  { name: "Cinéma - Évasion, culture et émotion à travers le septième art", image: "/cinema.png" },
  { name: "Jeux vidéo - Stratégie et exploration dans différents univers", image: "/jeux.png" },
  { name: "Manga / Webtoon - Plongée dans des univers graphiques variés et créatifs", image: "/manga.png" },
];

const Hobbies = () => {
  return (
    <div className="hobbies-section">
      <h2>Mes Hobbies</h2>
      <div className="hobbies-divider"></div>
      <div className="hobbies-grid">
        {hobbiesData.map((hobby, index) => (
          <div key={index} className="hobby-item">
            <div className="hobby-image">
              <Image
                src={hobby.image}
                alt={hobby.name}
                width={96}
                height={96}
              />
            </div>
            <p className="hobby-name">{hobby.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hobbies;