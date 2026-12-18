/*
 * Pure CSS loading spinner with an accessible loading label.
 */
import "../styles/Spinner.css";

function Spinner({ label = "Loading..." }) {
  return (
    <div className="spinner-wrapper" role="status" aria-live="polite">
      <div className="spinner" />
      <p>{label}</p>
    </div>
  );
}

export default Spinner;
