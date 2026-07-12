import axios from "axios";

const API_URL =
  "http://localhost:5000/api/transactions";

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

// Récupérer toutes les transactions
const getTransactions = async () => {
  const response = await axios.get(
    API_URL,
    getConfig()
  );

  return response.data;
};

// Créer une transaction
const createTransaction = async (
  transactionData
) => {
  const response = await axios.post(
    API_URL,
    transactionData,
    getConfig()
  );

  return response.data;
};

// Modifier une transaction
const updateTransaction = async (
  id,
  transactionData
) => {
  const response = await axios.put(
    `${API_URL}/${id}`,
    transactionData,
    getConfig()
  );

  return response.data;
};

// Supprimer une transaction
const deleteTransaction = async (id) => {
  const response = await axios.delete(
    `${API_URL}/${id}`,
    getConfig()
  );

  return response.data;
};

const transactionService = {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction
};

export default transactionService;