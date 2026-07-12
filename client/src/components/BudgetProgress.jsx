import "./BudgetProgress.css";

function BudgetProgress({
    category,
    limit,
    spent
  }) {
  
    const percentage = limit > 0
      ? Math.min((spent / limit) * 100, 100)
      : 0;
  
  
    const remaining = limit - spent;
  
  
    return (
  
      <div className="budget-progress">
  
        <div className="budget-header">
  
          <h3>
            {category}
          </h3>
  
          <span>
            {percentage.toFixed(0)}%
          </span>
  
        </div>
  
  
        <div className="progress-bar">
  
          <div
            className="progress-fill"
            style={{
              width: `${percentage}%`,
              background:
                percentage >= 100
                  ? "#ef4444"
                  : "#22c55e"
            }}
          />
  
        </div>
  
  
        <div className="budget-info">
  
          <p>
            Budget :
            <strong>
              {" "}{limit} €
            </strong>
          </p>
  
  
          <p>
            Dépensé :
            <strong>
              {" "}{spent} €
            </strong>
          </p>
  
  
          <p>
            Restant :
            <strong>
              {" "}{remaining} €
            </strong>
          </p>
  
        </div>
  
  
      </div>
  
    );
  }
  
  
  export default BudgetProgress;