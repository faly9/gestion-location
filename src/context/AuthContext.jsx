// src/context/AuthContext.jsx
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [role, setRole] = useState("user"); // "user" ou "admin"
  const [userInfo, setUserInfo] = useState({
    name: "Jean Dupont",
    email: "jean@example.com",
  });

  return (
    <AuthContext.Provider value={{ role, setRole, userInfo, setUserInfo }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
