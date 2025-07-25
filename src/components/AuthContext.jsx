import { createContext, useState, useEffect, useMemo } from "react";

// Create Auth Context
export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null); // null = unknown
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Small debounce for smoother experience on fast-loading apps
    const timeout = setTimeout(() => {
      const token = localStorage.getItem("token");
      setIsAuthenticated(!!token); // Boolean cast
      setLoading(false);
    }, 100); // Optional: delay mount check

    return () => clearTimeout(timeout);
  }, []);

  const login = (token) => {
    localStorage.setItem("token", token);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
  };

  // Memoize context value to avoid re-renders on sibling components
  const contextValue = useMemo(
    () => ({ isAuthenticated, login, logout }),
    [isAuthenticated]
  );

  if (loading) return null;

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
