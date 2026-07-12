import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const userInfo = JSON.parse(
          localStorage.getItem("userInfo")
        );

        if (!userInfo) {
          window.location.href = "/login";
          return;
        }

        const { data } = await axios.get(
          "http://localhost:5000/api/auth/profile",
          {
            headers: {
              Authorization: `Bearer ${userInfo.token}`
            }
          }
        );

        setUser(data);

      } catch (error) {
        console.error(error);

      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const logoutHandler = () => {
    localStorage.removeItem("userInfo");
    window.location.href = "/login";
  };

  if (loading) {
    return <h2>Chargement...</h2>;
  }

  if (!user) {
    return <h2>Utilisateur introuvable</h2>;
  }

  return (
    <div>
      <h1>Mon Profil</h1>

      <div>
        <p>
          <strong>Nom :</strong> {user.name}
        </p>

        <p>
          <strong>Email :</strong> {user.email}
        </p>

        <p>
          <strong>ID :</strong> {user._id}
        </p>

        <p>
          <strong>Compte créé le :</strong>{" "}
          {new Date(user.createdAt).toLocaleDateString()}
        </p>
      </div>

      <button onClick={logoutHandler}>
        Déconnexion
      </button>
    </div>
  );
}

export default Profile;