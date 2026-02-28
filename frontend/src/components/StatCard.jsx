const StatCard = ({ label, value, unit, color = 'green' }) => {
  return (
    <article className={`stat-card ${color}`}>
      <p className="stat-label">{label}</p>
      <h3 className="stat-value">
        {value}
        {unit ? <span>{unit}</span> : null}
      </h3>
    </article>
  );
};

export default StatCard;
