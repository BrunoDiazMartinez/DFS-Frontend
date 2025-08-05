import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { USERS } from "./auth.constants";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const login = (email, password) => {
    const found = USERS.find(
      (u) => u.email === email && u.password === password
    );
    if (found) {
      setUser(found);
      if (found.role === "admin") navigate("/admin");
      else navigate("/date");
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    navigate("/");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}