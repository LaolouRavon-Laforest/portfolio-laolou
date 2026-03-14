import Image from "next/image";
import { SkillItem } from "@/types/skills";
import SkillStars from "./SkillStars";

const SkillCard = ({ skill }: { skill: SkillItem }) => (
    <div className="skill-item">
        <Image
            src={skill.image}
            alt={skill.name}
            width={96}
            height={96}
            className="skill-image"
        />
        <p className="skill-name">{skill.name}</p>
        <SkillStars stars={skill.stars} />
    </div>
);

export default SkillCard;