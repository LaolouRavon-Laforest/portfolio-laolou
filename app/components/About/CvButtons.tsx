type CvButtonsProps = {
  cv: string;
};

const CvButtons = ({ cv }: CvButtonsProps) => {
  return (
    <div className="cv-buttons">
      <a href={cv} target="_blank" className="cv-button">
        Voir mon CV
      </a>

      <a href={cv} download className="cv-button">
        Télécharger mon CV
      </a>
    </div>
  );
};

export default CvButtons;