import { createContext, useContext, useMemo, useState } from 'react';
import { authApi } from '../api/client';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('lumora_token'));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('lumora_user');
    return raw ? JSON.parse(raw) : null;
  });

  const login = ({ token: nextToken, user: nextUser }) => {
    setToken(nextToken);
    setUser(nextUser);
    localStorage.setItem('lumora_token', nextToken);
    localStorage.setItem('lumora_user', JSON.stringify(nextUser));
  };

  const refreshProfile = async () => {
    if (!token) {
      return;
    }

    const response = await authApi.me(token);
    setUser(response.user);
    localStorage.setItem('lumora_user', JSON.stringify(response.user));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('lumora_token');
    localStorage.removeItem('lumora_user');
  };

  const value = useMemo(() => ({ token, user, login, refreshProfile, logout }), [token, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};
