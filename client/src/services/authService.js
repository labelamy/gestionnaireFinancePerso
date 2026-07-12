import axios from "axios";

const API_URL = "http://localhost:5000/api/auth";

// Inscription
const register = async (userData) => {
  const response = await axios.post(
    `${API_URL}/register`,
    userData
  );

  if (response.data) {
    localStorage.setItem(
      "userInfo",
      JSON.stringify(response.data)
    );
  }

  return response.data;
};

// Connexion
const login = async (userData) => {
  const response = await axios.post(
    `${API_URL}/login`,
    userData
  );

  if (response.data) {
    localStorage.setItem(
      "userInfo",
      JSON.stringify(response.data)
    );
  }

  return response.data;
};

// Profil
const getProfile = async () => {
  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  const response = await axios.get(
    `${API_URL}/profile`,
    {
      headers: {
        Authorization: `Bearer ${userInfo.token}`
      }
    }
  );

  return response.data;
};

// Déconnexion
const logout = () => {
  localStorage.removeItem("userInfo");
};

const authService = {
  register,
  login,
  getProfile,
  logout
};

export default authService;