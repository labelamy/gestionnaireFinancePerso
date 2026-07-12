import { useMemo } from "react";
import { useTransactions } from "../context/TransactionContext";

function BudgetCard({ budget, onDelete }) {
  const { transactions } = useTransactions();

  const depenses = useMemo(() => {
    return transactions
      .filter((transaction) => {
        if (transaction.type !== "expense") return false;

        const date = new Date(transaction.date);

        return (
          transaction.category === budget.category &&
          date.getMonth() + 1 === budget.month &&
          date.getFullYear() === budget.year
        );
      })
      .reduce((sum, transaction) => sum + transaction.amount, 0);
  }, [transactions, budget]);

  const restant = budget.limit - depenses;

  const pourcentage = Math.min(
    (depenses / budget.limit) * 100,
    100
  );

  return (
    <div className="budget-card">

      <h3>{budget.category}</h3>

      <p>
        Budget : <strong>{budget.limit} €</strong>
      </p>

      <p>Dépensé : {depenses} €</p>

      <p>Restant : {restant} €</p>

      <div
        style={{
          background: "#ddd",
          height: "10px",
          borderRadius: "5px",
          overflow: "hidden",
          margin: "10px 0",
        }}
      >
        <div
          style={{
            width: `${pourcentage}%`,
            height: "100%",
            background:
              pourcentage >= 100
                ? "red"
                : "#4caf50",
          }}
        />
      </div>

      <p>{pourcentage.toFixed(0)} % utilisé</p>

      <button onClick={() => onDelete(budget._id)}>
        Supprimer
      </button>

    </div>
  );
}

export default BudgetCard;