import { createContext, useContext, useState, useEffect } from "react";
import api from "../services/api";
const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("bookstore_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Use the centralized api instance which points to the correct backend URL
      // and handles headers automatically
      const response = await api.post('/auth/login', { email, password });

      const data = response.data;
      // Axios throws on 4xx/5xx by default unless configured otherwise, 
      // but if we are here, it's likely success or we need to handle non-200 if config differs.
      // Assuming standard axios behavior:

      setUser(data.user);
      localStorage.setItem("bookstore_user", JSON.stringify({ ...data.user, token: data.token }));
      return { success: true };

    } catch (error) {
      console.error(error);
      const message = error.response?.data?.message || "Login failed";
      return { success: false, message };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("bookstore_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>{children}</AuthContext.Provider>
  );
};
