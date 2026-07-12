import axios from "axios";

const API_URL =
  "http://localhost:5000/api/budgets";

const getToken = () => {
  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  return userInfo?.token;
};

const getConfig = () => ({
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
});

// Récupérer tous les budgets
const getBudgets = async () => {
  const response = await axios.get(
    API_URL,
    getConfig()
  );

  return response.data;
};

// Créer un budget
const createBudget = async (budgetData) => {
  const response = await axios.post(
    API_URL,
    budgetData,
    getConfig()
  );

  return response.data;
};

// Modifier un budget
const updateBudget = async (
  id,
  budgetData
) => {
  const response = await axios.put(
    `${API_URL}/${id}`,
    budgetData,
    getConfig()
  );

  return response.data;
};

// Supprimer un budget
const deleteBudget = async (id) => {
  const response = await axios.delete(
    `${API_URL}/${id}`,
    getConfig()
  );

  return response.data;
};

const budgetService = {
  getBudgets,
  createBudget,
  updateBudget,
  deleteBudget
};

export default budgetService;