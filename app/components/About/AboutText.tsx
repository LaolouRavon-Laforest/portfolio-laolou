type AboutTextProps = {
  description: string[];
};

const AboutText = ({ description }: AboutTextProps) => (
  <div className="about-text">
    {description.map((p, i) => (
      <p key={i}>{p}</p>
    ))}
  </div>
);

export default AboutText;