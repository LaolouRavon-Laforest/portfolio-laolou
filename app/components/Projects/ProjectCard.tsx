import Image from "next/image";
import { ProjectItem } from "@/types/projects";

const ProjectCard = ({ project, githubIcon }: { project: ProjectItem, githubIcon: string }) => (
    <div className="project-item">
        <Image src={project.image} alt={project.name} width={300} height={200} className="project-image" />
        <div className="project-info">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
        </div>
        {project.github && (
            <div className="project-github">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Image src={githubIcon} alt="GitHub" width={30} height={30} />
                </a>
            </div>
        )}
    </div>
);

export default ProjectCard;