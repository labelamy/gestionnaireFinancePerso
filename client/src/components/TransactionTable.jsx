import "./TransactionTable.css";
import TransactionRow from "./TransactionRow";


function TransactionTable({
  transactions,
  onDelete
}) {


  if (!transactions.length) {

    return (
      <p>
        Aucune transaction.
      </p>
    );

  }


  return (

    <table className="transaction-table">

      <thead>

        <tr>
          <th>Date</th>
          <th>Description</th>
          <th>Catégorie</th>
          <th>Type</th>
          <th>Montant</th>
          <th></th>
        </tr>

      </thead>


      <tbody>

        {transactions.map((transaction)=>(

          <TransactionRow
            key={transaction._id}
            transaction={transaction}
            onDelete={onDelete}
          />

        ))}

      </tbody>

    </table>

  );

}


export default TransactionTable;