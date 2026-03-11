const Projects = () => {
  const projectsData = [
    {
      name: "Projet Hub - Jeu d'échecs",
      description: "Développement d'un jeu d'échecs complet en C++ avec la bibliothèque graphique SFML. Le projet inclut la gestion des règles du jeu, l'affichage du plateau et des pièces, ainsi qu'une IA permettant de jouer contre l'ordinateur. Ce projet m'a permis de travailler sur la modélisation des règles complexes du jeu d'échecs, la gestion des événements graphiques et la structuration d'un programme orienté objet.",
      image: "/projet_chessgame.png",
      github: "https://github.com/LaolouRavon-Laforest/hub_project_chessgame"
    },
    {
      name: "Stage au sein du Hub Epitech - Site Hub Epitech",
      description: "Développement d'une plateforme web interne pour le Hub Epitech durant un stage de 2 mois, en collaboration avec une équipe de 5 développeurs. Le projet consistait à concevoir plusieurs pages permettant la gestion de projets, d'articles et d'inventaire pour la structure. Le développement front-end a été réalisé avec Next.js, TypeScript et Tailwind CSS, avec un travail collaboratif et un suivi de projet encadré dans un environnement pédagogique.",
      image: "/projet_site_hub.png",
      github: "https://github.com/HUB-Lyon/Plateforme_HUB/tree/develop"
    },
    {
      name: "Projet Epitech GLaDOS - Interpréteur Lisp / langage Glados",
      description: "Conception et développement d'un interpréteur inspiré des langages Lisp/Scheme en Haskell. Le projet consistait à implémenter un parser basé sur les S-expressions, ainsi qu'un moteur capable d'évaluer les expressions du langage. Réalisé en équipe de 5, ce projet a permis d'explorer la programmation fonctionnelle, la conception d'un langage et la construction d'un interpréteur.",
      image: "/glados.png",
      github: "https://github.com/EpitechPGE3-2025/G-FUN-500-LYN-5-2-glados-2"
    },
    {
      name: "Piscine & Workshops POC - Blockchain",
      description: "Développement d'un site interne pour le HubParticipation à une piscine de découverte de la blockchain et à plusieurs workshops techniques autour de cet écosystème. J'y ai étudié les principes fondamentaux des systèmes décentralisés (structure des blocs, transactions, mécanismes de consensus) et développé plusieurs smart contracts en Solidity. Ces ateliers m'ont permis d'expérimenter le cycle complet de développement : écriture des contrats, compilation, déploiement sur un environnement de test et interaction avec ceux-ci via des outils dédiés. avec Next.js et Tailwind (5 pages, gestion projets, inventaire et articles). Front-end en équipe de 3.",
      image: "/blockchain.jpeg",
      github: ""
    },
    {
      name: "Workshop AWS - Agents IA (Python)",
      description: "Participation à un workshop dédié aux services cloud d'AWS et à l'intelligence artificielle. Le projet consistait à développer des agents IA en Python capables d'interagir dans un environnement inspiré d'un jeu de rôle type Donjon & Dragons. L'objectif était d'explorer la création de comportements autonomes et l'intégration de services AWS dans un projet applicatif.",
      image: "/donjons-dragons.jpg",
      github: ""
    },
    {
      name: "Projet Epitech - R-Type - Jeu multijoueur réseau",
      description: "Développement d'un jeu multijoueur inspiré de R-Type avec une architecture client-serveur en C++ utilisant SFML pour le rendu graphique. Le projet reposait sur une architecture ECS (Entity Component System) et une communication réseau UDP optimisée pour gérer les interactions en temps réel entre joueurs. Réalisé en équipe de 4, ce projet a permis de travailler sur la synchronisation réseau, l'architecture logicielle et l'optimisation des performances.",
      image: "/r-type.png",
      github: "https://github.com/EpitechPGE3-2025/G-CPP-500-LYN-5-1-rtype-2/tree/main"
    },
    {
      name: "Projets Epitech - Minishell / Minishell2 / 42sh",
      description: "Développement progressif d'un interpréteur de commandes UNIX en C, inspiré des shells traditionnels. Le projet est structuré en plusieurs étapes : Minishell1 gère l'exécution de commandes simples, Minishell2 introduit les pipes et redirections, et 42sh constitue un shell plus complet inspiré de TCSH avec gestion avancée des commandes et du parsing. Ce projet m'a permis d'approfondir la gestion des processus, les appels système et la manipulation des entrées/sorties sous UNIX.",
      image: "/projet_42sh.png",
      github: "https://github.com/EpitechPromo2027/B-PSU-200-LYN-2-1-42sh-noe.pereira"
    },
    {
      name: "Piscine Tek3 Epitech - Plateforme incubateur",
      description: "Développement d'une plateforme web destinée à présenter des startups et leurs projets, réalisée durant la piscine Tek3. Le site comprend un catalogue de projets, une API REST et une gestion de données côté serveur. Le projet a été réalisé en équipe de 4 avec React, TypeScript, Node.js, Express et MySQL, permettant d'expérimenter le développement full-stack et la structuration d'une application web complète.",
      image: "/piscine-tek3.png",
      github: "https://github.com/EpitechPGE3-2025/G-SVR-500-LYN-5-1-survivor-16"
    },
    {
      name: "Projet Hub - Application type TCL Live",
      description: "Développement d'une application web solo simulant un service de suivi des trajets et arrêts de transports en commun. Front-end en Next.js + TypeScript, stylisé avec Tailwind CSS, et cartes interactives affichées avec Mapbox. Récupération et affichage de données publiques/fictives pour visualiser les trajets et arrêts, projet orienté intégration d'API et gestion de cartes interactives.",
      image: "/tcl_live.jpg",
      github: "https://github.com/LaolouRavon-Laforest/TCL-status-display"
    },
  ];

  return (
    <div className="projects">
      {projectsData.map((project, idx) => (
        <div key={idx} className="project-item">
          <img src={project.image} alt={project.name} className="project-image" />
          <div className="project-info">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
          </div>
          {project.github && (
            <div className="project-github">
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                <img src="/github.png" alt="GitHub" />
              </a>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Projects;