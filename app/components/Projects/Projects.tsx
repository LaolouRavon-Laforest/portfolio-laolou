"use client";

import { ProjectItem } from "@/types/projects";
import { useFetch } from "@/utils/useFetch";
import Spinner from "@/components/ui/Spinner";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  const { data: projects, loading, error } = useFetch<ProjectItem[]>("/api/content/projects");

  if (loading) return <Spinner />;

  if (error) return <p className="projects-error">Erreur : {error}</p>;

  if (!projects) return null;

  return (
    <div className="projects">
      {projects.map((project, idx) => (
        <ProjectCard key={idx} project={project} />
      ))}
    </div>
  );
};

export default Projects;