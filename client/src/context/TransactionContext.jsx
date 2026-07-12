import {
    createContext,
    useContext,
    useState,
    useEffect
  } from "react";
  
  import transactionService from "../services/transactionService";
  import { useAuth } from "./AuthContext";
  
  const TransactionContext = createContext();
  
  export const TransactionProvider = ({
    children
  }) => {
    const [transactions, setTransactions] =
      useState([]);
    const [loading, setLoading] =
      useState(false);
  
    const { user } = useAuth();
  
    // Charger les transactions
    const fetchTransactions = async () => {
      try {
        setLoading(true);
  
        const data =
          await transactionService.getTransactions();
  
        setTransactions(data);
  
      } catch (error) {
        console.error(error);
  
      } finally {
        setLoading(false);
      }
    };
  
    // Ajouter une transaction
    const addTransaction = async (data) => {
      const newTransaction =
        await transactionService.createTransaction(
          data
        );
  
      setTransactions((prev) => [
        newTransaction,
        ...prev
      ]);
    };
  
    // Supprimer une transaction
    const deleteTransaction = async (id) => {
      await transactionService.deleteTransaction(
        id
      );
  
      setTransactions((prev) =>
        prev.filter((t) => t._id !== id)
      );
    };
  
    useEffect(() => {
      if (user) {
        fetchTransactions();
      }
    }, [user]);
  
    return (
      <TransactionContext.Provider
        value={{
          transactions,
          loading,
          fetchTransactions,
          addTransaction,
          deleteTransaction
        }}
      >
        {children}
      </TransactionContext.Provider>
    );
  };
  
  export const useTransactions = () =>
    useContext(TransactionContext);