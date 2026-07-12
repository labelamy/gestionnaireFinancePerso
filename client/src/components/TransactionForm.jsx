import { useState } from "react";
import { useTransactions } from "../context/TransactionContext";

function TransactionForm() {

  const { addTransaction } = useTransactions();


  const [formData, setFormData] = useState({
    type: "expense",
    amount: "",
    category: "Alimentation",
    description: "",
  });


  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };


  const submitHandler = async (e) => {

    e.preventDefault();


    await addTransaction({
      ...formData,
      amount: Number(formData.amount)
    });


    setFormData({
      type: "expense",
      amount: "",
      category: "Alimentation",
      description: "",
    });

  };


  return (

    <form onSubmit={submitHandler}>

      <h3>
        Nouvelle transaction
      </h3>


      <select
        name="type"
        value={formData.type}
        onChange={handleChange}
      >

        <option value="expense">
          Dépense
        </option>

        <option value="income">
          Revenu
        </option>

      </select>


      <input
        type="number"
        name="amount"
        placeholder="Montant"
        value={formData.amount}
        onChange={handleChange}
      />


      <select
        name="category"
        value={formData.category}
        onChange={handleChange}
      >

        <option>
          Alimentation
        </option>

        <option>
          Transport
        </option>

        <option>
          Logement
        </option>

        <option>
          Loisirs
        </option>

        <option>
          Salaire
        </option>

      </select>


      <input
        type="text"
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
      />


      <button type="submit">
        Ajouter
      </button>


    </form>

  );
}


export default TransactionForm;