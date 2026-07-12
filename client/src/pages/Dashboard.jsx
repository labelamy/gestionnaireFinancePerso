import { useMemo } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { useBudgets } from "../context/BudgetContext";
import { useTransactions } from "../context/TransactionContext";
import DashboardCard from "../components/DashboardCard";
import TransactionTable from "../components/TransactionTable";
import BudgetProgress from "../components/BudgetProgress";
import ExpenseChart from "../components/ExpenseChart";

function Dashboard() {
  const navigate = useNavigate();

  const { user, logout } = useAuth();
  const { budgets, loading: budgetsLoading } = useBudgets();
  const {
    transactions,
    loading: transactionsLoading,
  } = useTransactions();

  const currentMonth = new Date().getMonth() + 1;
  const currentYear = new Date().getFullYear();

  const {
    budgetTotal,
    revenus,
    depenses,
    solde,
    lastTransactions,
  } = useMemo(() => {
    const budgetsMois = budgets.filter(
      (b) =>
        b.month === currentMonth &&
        b.year === currentYear
    );

    const transactionsMois = transactions.filter((t) => {
      const date = new Date(t.date);

      return (
        date.getMonth() + 1 === currentMonth &&
        date.getFullYear() === currentYear
      );
    });

    const budgetTotal = budgetsMois.reduce(
      (sum, budget) => sum + budget.limit,
      0
    );

    const revenus = transactionsMois
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const depenses = transactionsMois
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    const solde = revenus - depenses;

    const lastTransactions = [...transactions]
      .sort(
        (a, b) =>
          new Date(b.date) - new Date(a.date)
      )
      .slice(0, 5);

    return {
      budgetTotal,
      revenus,
      depenses,
      solde,
      lastTransactions,
    };
  }, [budgets, transactions]);

  const logoutHandler = () => {
    logout();
    navigate("/");
  };

  if (budgetsLoading || transactionsLoading) {
    return <h2>Chargement...</h2>;
  }

  return (
    <div className="container">

  <h1>Bienvenue {user?.name}</h1>

  {/* Cartes */}
  <div className="cards">

    <DashboardCard
      title="Solde"
      value={`${solde.toFixed(2)} €`}
      color="#2563eb"
      icon="💰"
    />

    <DashboardCard
      title="Revenus"
      value={`${revenus.toFixed(2)} €`}
      color="#22c55e"
      icon="📈"
    />

    <DashboardCard
      title="Dépenses"
      value={`${depenses.toFixed(2)} €`}
      color="#ef4444"
      icon="📉"
    />

    <DashboardCard
      title="Budget du mois"
      value={`${budgetTotal.toFixed(2)} €`}
      color="#f59e0b"
      icon="📊"
    />

  </div>

  <hr />

  {/* Deux colonnes */}
  <div className="dashboard-grid">

    {/* Transactions */}
    <div className="dashboard-panel">

      <h2>Dernières transactions</h2>

      <TransactionTable
        transactions={lastTransactions}
      />

    </div>

    {/* Budgets */}
    <div className="dashboard-panel">

      <h2>Budgets du mois</h2>

      {budgets
        .filter(
          (budget) =>
            budget.month === currentMonth &&
            budget.year === currentYear
        )
        .map((budget) => (

          <BudgetProgress
            key={budget._id}
            category={budget.category}
            limit={budget.limit}
            spent={
              transactions
                .filter(
                  (t) =>
                    t.category === budget.category &&
                    t.type === "expense"
                )
                .reduce(
                  (sum, t) => sum + t.amount,
                  0
                )
            }
          />

        ))}

    </div>
    
    {/* Graphique */}
    <div className="dashboard-panel">

      <h2>Répartition des dépenses</h2>
      <ExpenseChart
        transactions={transactions}
      />
    </div>

  </div>

  <br />

  <div className="dashboard-actions">
    <button onClick={() => navigate("/transactions")}>
      Voir toutes les transactions
    </button>

    <button onClick={() => navigate("/budgets")}>
      Gérer les budgets
    </button>

    <button onClick={logoutHandler}>
      Déconnexion
    </button>
  </div>

</div>
  );
}

export default Dashboard;