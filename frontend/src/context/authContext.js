import React, {
  createContext,
  useState,
  useEffect
} from "react";

import axios from "axios";

export const AuthContext = createContext();

const API = "http://localhost:5000/api";

function AuthProvider({ children }) {

  const [user, setUser] = useState(null);

  const [token, setToken] = useState(
    localStorage.getItem("token") || ""
  );

  const [loading, setLoading] = useState(true);

  // =====================================
  // Load Logged In User
  // =====================================

  useEffect(() => {

    if (token) {

      getProfile();

    }

    else {

      setLoading(false);

    }

  }, [token]);

  // =====================================
  // Get Profile
  // =====================================

  const getProfile = async () => {

    try {

      const res = await axios.get(

        `${API}/auth/profile`,

        {

          headers: {

            Authorization: `Bearer ${token}`

          }

        }

      );

      setUser(res.data.user);

    }

    catch (error) {

      console.log(error);

      logout();

    }

    finally {

      setLoading(false);

    }

  };

  // =====================================
  // Register
  // =====================================

  const register = async (formData) => {

    try {

      const res = await axios.post(

        `${API}/auth/register`,

        formData

      );

      return res.data;

    }

    catch (error) {

      return error.response.data;

    }

  };

  // =====================================
  // Login
  // =====================================

  const login = async (formData) => {

    try {

      const res = await axios.post(

        `${API}/auth/login`,

        formData

      );

      const jwt = res.data.token;

      localStorage.setItem("token", jwt);

      setToken(jwt);

      return res.data;

    }

    catch (error) {

      return error.response.data;

    }

  };

  // =====================================
  // Logout
  // =====================================

  const logout = () => {

    localStorage.removeItem("token");

    setToken("");

    setUser(null);

  };

  return (

    <AuthContext.Provider

      value={{

        user,

        token,

        loading,

        login,

        logout,

        register,

        getProfile

      }}

    >

      {children}

    </AuthContext.Provider>

  );

}

export default AuthProvider;