import {
    createContext,
    useContext,
    useState,
    useEffect
  } from "react";
  
  import budgetService from "../services/budgetService";
  import { useAuth } from "./AuthContext";
  
  const BudgetContext = createContext();
  
  export const BudgetProvider = ({ children }) => {
    const [budgets, setBudgets] = useState([]);
    const [loading, setLoading] = useState(false);
  
    const { user } = useAuth();
  
    // GET budgets
    const fetchBudgets = async () => {
      try {
        setLoading(true);
  
        const data = await budgetService.getBudgets();
  
        setBudgets(data);
  
      } catch (error) {
        console.error(error);
  
      } finally {
        setLoading(false);
      }
    };
  
    // CREATE budget
    const addBudget = async (budgetData) => {
      const newBudget = await budgetService.createBudget(
        budgetData
      );
  
      setBudgets((prev) => [
        newBudget,
        ...prev
      ]);
    };
  
    // UPDATE budget
    const updateBudget = async (id, data) => {
      const updated =
        await budgetService.updateBudget(id, data);
  
      setBudgets((prev) =>
        prev.map((b) =>
          b._id === id ? updated : b
        )
      );
    };
  
    // DELETE budget
    const deleteBudget = async (id) => {
      await budgetService.deleteBudget(id);
  
      setBudgets((prev) =>
        prev.filter((b) => b._id !== id)
      );
    };
  
    useEffect(() => {
      if (user) {
        fetchBudgets();
      }
    }, [user]);
  
    return (
      <BudgetContext.Provider
        value={{
          budgets,
          loading,
          fetchBudgets,
          addBudget,
          updateBudget,
          deleteBudget
        }}
      >
        {children}
      </BudgetContext.Provider>
    );
  };
  
  export const useBudgets = () =>
    useContext(BudgetContext);