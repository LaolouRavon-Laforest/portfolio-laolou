"use client";

import { SkillItem } from "@/types/skills";
import SkillCard from "./SkillCard";
import { DataFetcherTab } from "@/utils/dataFetcherTab";

const Skills = () => {
  return (
    <div className="skills-section">
      <h2>Mes Compétences</h2>
      <div className="skills-divider"></div>
      <DataFetcherTab<SkillItem> url="/api/content/skills">
        {(skills) => (
          <div className="skills-grid">
            {skills.map((skill) => (
              <SkillCard
                key={skill.id}
                skill={skill}
              />
            ))}
          </div>
        )}
      </DataFetcherTab>
    </div>
  );
};

export default Skills;