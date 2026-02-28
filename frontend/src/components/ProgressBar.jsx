const ProgressBar = ({ label, value, max }) => {
  const safeMax = max || 1;
  const percent = Math.min(100, Math.round((value / safeMax) * 100));

  return (
    <div className="progress-row">
      <div className="progress-head">
        <span>{label}</span>
        <span>{percent}%</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
};

export default ProgressBar;
