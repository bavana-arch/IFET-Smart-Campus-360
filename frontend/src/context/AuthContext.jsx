import React, { createContext, useContext, useEffect, useState } from 'react';
import { apiRequest } from '../services/apiClient';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('ifet_user');
    try {
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);

  const logout = () => {
    localStorage.removeItem('ifet_jwt_token');
    localStorage.removeItem('ifet_user');
    setUser(null);
  };

  useEffect(() => {
    const token = localStorage.getItem('ifet_jwt_token');
    if (!token) return;
    apiRequest('/api/auth/me')
      .then((me) => {
        setUser(me);
        localStorage.setItem('ifet_user', JSON.stringify(me));
      })
      .catch(() => {
        logout();
      });
  }, []);

  const login = async ({ email, password, role }) => {
    setLoading(true);
    try {
      const res = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password, role }),
      });
      localStorage.setItem('ifet_jwt_token', res.token);
      localStorage.setItem('ifet_user', JSON.stringify(res.user));
      setUser(res.user);
      return res.user;
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
