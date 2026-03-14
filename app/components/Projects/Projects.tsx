"use client";

import { ProjectsData } from "@/types/projects";
import ProjectCard from "./ProjectCard";
import { DataFetcherObj } from "@/utils/dataFetcherObj";

const Projects = () => {
  return (
    <div className="projects">
      <DataFetcherObj<ProjectsData> url="/api/content/projects">
        {(data) =>
          data.projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              githubIcon={data.githubIcon}
            />
          ))
        }
      </DataFetcherObj>
    </div>
  );
};

export default Projects;