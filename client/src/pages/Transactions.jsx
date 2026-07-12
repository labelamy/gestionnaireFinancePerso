import TransactionForm from "../components/TransactionForm";
import TransactionTable from "../components/TransactionTable";

import { useTransactions } from "../context/TransactionContext";

function Transactions() {
  const {
    transactions,
    loading,
    deleteTransaction,
  } = useTransactions();

  if (loading) {
    return <h2>Chargement...</h2>;
  }

  const handleDelete = (id) => {
    if (window.confirm("Supprimer cette transaction ?")) {
      deleteTransaction(id);
    }
  };

  return (
    <div>
      <h1>Transactions</h1>

      <TransactionForm />

      <hr />

      <h2>Historique</h2>
        
      <TransactionTable
        transactions={transactions}
        onDelete={deleteTransaction}
      />
    </div>
  );
}

export default Transactions;