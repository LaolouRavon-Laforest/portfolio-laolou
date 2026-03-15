import { stringToColor } from "@/utils/stringToColor"

type ProjectTechProps = {
  technologies: string[]
}

const ProjectTech = ({ technologies }: ProjectTechProps) => (
  <div className="project-tech">
    {technologies.map((tech) => (
      <span
        key={tech}
        className="tech-badge"
        style={{ backgroundColor: stringToColor(tech) }}
      >
        {tech}
      </span>
    ))}
  </div>
)

export default ProjectTech