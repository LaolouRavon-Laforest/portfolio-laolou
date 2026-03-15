import { ProjectItem } from "@/types/projects";

const ProjectButton = ({ project, githubIcon }: { project: ProjectItem, githubIcon: string }) => (
    <div className="project-button">
        <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
        >
            <img src={githubIcon} alt="GitHub" />
            <span>Voir le code</span>
        </a>
    </div>
);

export default ProjectButton;