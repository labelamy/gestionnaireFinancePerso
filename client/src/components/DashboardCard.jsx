import "./DashboardCard.css";

function DashboardCard({
  title,
  value,
  icon,
  color,
}) {
  return (
    <div
      className="dashboard-card"
      style={{
        borderLeft: `6px solid ${color}`,
      }}
    >
      <div className="card-header">
        <span className="card-title">
          {title}
        </span>

        <span className="card-icon">
          {icon}
        </span>
      </div>

      <h2 className="card-value">
        {value} 
      </h2>
    </div>
  );
}

export default DashboardCard;