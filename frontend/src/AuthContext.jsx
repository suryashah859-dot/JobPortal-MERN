import { createContext, useContext, useMemo, useState } from 'react';
import api from './api';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('hirehub_user')); } catch { return null; }
  });
  const login = async (payload, mode = 'login') => {
    const { data } = await api.post(`/auth/${mode}`, payload);
    localStorage.setItem('hirehub_token', data.token);
    localStorage.setItem('hirehub_user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };
  const logout = () => { localStorage.removeItem('hirehub_token'); localStorage.removeItem('hirehub_user'); setUser(null); };
  const value = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
