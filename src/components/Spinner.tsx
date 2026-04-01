const Spinner = ({ label = "Loading content..." }: { label?: string }) => (
  <div className="spinner-card" role="status" aria-live="polite">
    <div className="spinner-ring" />
    <p>{label}</p>
  </div>
);

export default Spinner;
