import BudgetForm from "../components/BudgetForm";
import BudgetCard from "../components/BudgetCard";

import { useBudgets } from "../context/BudgetContext";

function Budgets() {
  const {
    budgets,
    loading,
    deleteBudget,
  } = useBudgets();

  if (loading) {
    return <h2>Chargement...</h2>;
  }

  const handleDelete = (id) => {
    if (window.confirm("Supprimer ce budget ?")) {
      deleteBudget(id);
    }
  };

  return (
    <div>
      <h1>Budgets</h1>

      <BudgetForm />

      <hr />

      {budgets.length === 0 ? (
        <p>Aucun budget.</p>
      ) : (
        budgets.map((budget) => (
          <BudgetCard
            key={budget._id}
            budget={budget}
            onDelete={handleDelete}
          />
        ))
      )}
    </div>
  );
}

export default Budgets;