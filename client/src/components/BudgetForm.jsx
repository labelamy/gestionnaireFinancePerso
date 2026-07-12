import { useState } from "react";
import { useBudgets } from "../context/BudgetContext";

function BudgetForm() {
  const { addBudget } = useBudgets();

  const [formData, setFormData] = useState({
    category: "Alimentation",
    limit: "",
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    await addBudget({
      ...formData,
      limit: Number(formData.limit),
      month: Number(formData.month),
      year: Number(formData.year),
    });

    setFormData({
      ...formData,
      limit: "",
    });
  };

  return (
    <form onSubmit={submitHandler}>
      <h3>Nouveau budget</h3>

      <select
        name="category"
        value={formData.category}
        onChange={handleChange}
      >
        <option>Alimentation</option>
        <option>Transport</option>
        <option>Logement</option>
        <option>Loisirs</option>
        <option>Salaire</option>
      </select>

      <input
        type="number"
        name="limit"
        placeholder="Budget"
        value={formData.limit}
        onChange={handleChange}
      />

      <input
        type="number"
        name="month"
        min="1"
        max="12"
        value={formData.month}
        onChange={handleChange}
      />

      <input
        type="number"
        name="year"
        value={formData.year}
        onChange={handleChange}
      />

      <button type="submit">
        Ajouter
      </button>
    </form>
  );
}

export default BudgetForm;