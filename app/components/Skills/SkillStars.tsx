type SkillStarsProps = {
  stars: number;
  maxStars?: number;
};

const SkillStars = ({ stars, maxStars = 5 }: SkillStarsProps) => (
  <div className="skill-stars">
    {Array.from({ length: maxStars }, (_, i) => (
      <span key={i} className={i < stars ? "filled" : "empty"}>
        ★
      </span>
    ))}
  </div>
);

export default SkillStars;