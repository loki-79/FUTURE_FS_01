// src/context/AuthContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';
import { getMe } from '../api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('crm_token');
    if (token) {
      getMe().then(setUser).catch(() => localStorage.removeItem('crm_token')).finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  function loginUser(token, userData) {
    localStorage.setItem('crm_token', token);
    setUser(userData);
  }

  function logout() {
    localStorage.removeItem('crm_token');
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, loginUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
