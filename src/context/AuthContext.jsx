import { createContext, useContext, useState } from 'react';

const STORAGE_KEY = 'demoApp.phone';
const AuthContext = createContext(null);

function readStoredPhone() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [phone, setPhone] = useState(readStoredPhone);

  const login = (phoneNumber) => {
    setPhone(phoneNumber);
    try {
      localStorage.setItem(STORAGE_KEY, phoneNumber);
    } catch {
      /* storage unavailable – keep session in memory only */
    }
  };

  const logout = () => {
    setPhone(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  };

  return (
    <AuthContext.Provider value={{ phone, isLoggedIn: Boolean(phone), login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
