import Image from "next/image";
import { ProjectItem } from "@/types/projects";
import ProjectButton from "./ProjectButton";
import ProjectTech from "./ProjectTech";

const ProjectCard = ({ project, githubIcon }: { project: ProjectItem, githubIcon: string }) => (
    <div className="project-card">
        <Image
            src={project.image}
            alt={project.name}
            width={300}
            height={200}
            className="project-image"
        />

        <div className="project-content">
            <h3>{project.name}</h3>

            <div className="project-info">
                <p>{project.description}</p>

                {project.github && (
                    <ProjectButton project={project} githubIcon={githubIcon} />
                )}
            </div>
            {project.technologie && (
                <ProjectTech technologies={project.technologie} />
            )}
        </div>
    </div>
);

export default ProjectCard;