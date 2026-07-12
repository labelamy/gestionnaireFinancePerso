import "./Navbar.css";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";


function Navbar() {

  const { user, logout } = useAuth();

  const navigate = useNavigate();


  const logoutHandler = () => {

    logout();

    navigate("/login");

  };


  return (

    <header>

      <h3>
        Tableau de bord
      </h3>


      <div className="navbar">

        <span>
          Bonjour {user?.name}
        </span>


        <button onClick={logoutHandler}>
          Déconnexion
        </button>

      </div>

    </header>

  );
}


export default Navbar;