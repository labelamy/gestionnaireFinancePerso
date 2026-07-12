import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import { BudgetProvider } from "./context/BudgetContext";
import { TransactionProvider } from "./context/TransactionContext";

import Layout from "./components/Layout";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Budgets from "./pages/Budgets";
import Transactions from "./pages/Transactions";
import Profile from "./pages/Profile";


function App() {
  return (
    <AuthProvider>

      <BudgetProvider>

        <TransactionProvider>

          <BrowserRouter>

            <Routes>

              {/* Pages publiques */}
              <Route 
                path="/" 
                element={<Login />} 
              />

              <Route 
                path="/register" 
                element={<Register />} 
              />


              {/* Pages privées avec Layout */}
              <Route element={<Layout />}>

                <Route
                  path="/dashboard"
                  element={<Dashboard />}
                />

                <Route
                  path="/budgets"
                  element={<Budgets />}
                />

                <Route
                  path="/transactions"
                  element={<Transactions />}
                />

                <Route
                  path="/profile"
                  element={<Profile />}
                />

              </Route>


            </Routes>

          </BrowserRouter>

        </TransactionProvider>

      </BudgetProvider>

    </AuthProvider>
  );
}


export default App;