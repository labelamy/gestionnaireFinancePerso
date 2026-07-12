function TransactionRow({
    transaction,
    onDelete
  }) {
  
    return (
      <tr>
  
        <td>
          {new Date(
            transaction.date
          ).toLocaleDateString()}
        </td>
  
  
        <td>
          {transaction.description}
        </td>
  
  
        <td>
          {transaction.category}
        </td>
  
  
        <td>
          {
            transaction.type === "income"
              ? "Revenu"
              : "Dépense"
          }
        </td>
  
  
        <td
          style={{
            color:
              transaction.type === "income"
                ? "green"
                : "red"
          }}
        >
  
          {transaction.type === "income"
            ? "+"
            : "-"
          }
  
          {transaction.amount} €
  
        </td>
  
  
        <td>
  
          <button
            onClick={() =>
              onDelete(transaction._id)
            }
          >
            🗑
          </button>
  
        </td>
  
  
      </tr>
    );
  }
  
  
  export default TransactionRow;