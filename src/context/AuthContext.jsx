import React, { createContext, useContext, useState } from "react";
import MOCK from "../mock/mockData";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(MOCK.currentUser || null);

  const login = (email, password) => {
    const found = MOCK.users.find(u => u.email === email);
    if (found) {
      setUser(found);
      return { success: true, user: found };
    }
    return { success: false, message: "Invalid credentials" };
  };

  const logout = () => setUser(null);

  const register = (payload) => {
    const newUser = { userId: `u_${Date.now()}`, ...payload };
    MOCK.users.push(newUser);
    setUser(newUser);
    return { success: true, user: newUser };
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
