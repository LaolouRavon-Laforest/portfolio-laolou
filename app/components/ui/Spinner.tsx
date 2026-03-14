type SpinnerProps = {
  text?: string;
};

const Spinner = ({ text = "Chargement..." }: SpinnerProps) => (
  <div className="loading">
    <div className="spinner">
      <span>.</span>
      <span>.</span>
      <span>.</span>
    </div>
    <p>{text}</p>
  </div>
);

export default Spinner;