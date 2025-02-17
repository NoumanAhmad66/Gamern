import { createContext, useState, useEffect } from "react";

// Create Auth Context
export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null); // Start with `null` to prevent immediate false redirect
  const [loading, setLoading] = useState(true); // Add loading state

  useEffect(() => {
    // Check local storage for a token
    const token = localStorage.getItem("token");
    setIsAuthenticated(!!token); // Convert token existence to boolean
    setLoading(false); // Set loading to false once we determine authentication status
  }, []);

  // Function to handle login
  const login = (token) => {
    localStorage.setItem("token", token);
    setIsAuthenticated(true);
  };

  // Function to handle logout
  const logout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
  };

  // Ensure the app does not render until authentication status is determined
  if (loading) return null;

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
