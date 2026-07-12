import "./Sidebar.css";
import { Link } from "react-router-dom";

function Sidebar() {

  return (
    <aside >
      <h2 style={{ color: "black" }}>
        💰 Finance
      </h2>

      <nav className="sidebar">
        <Link to="/dashboard">🏠 Dashboard</Link>
        <Link to="/budgets">📊 Budgets</Link>
        <Link to="/transactions">💳 Transactions</Link>
        <Link to="/profile">👤 Profil</Link>
      </nav>

    </aside>
  );
}

export default Sidebar;