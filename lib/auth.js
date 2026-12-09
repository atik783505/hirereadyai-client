'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { api, getToken, setToken } from './api';

const AuthContext = createContext({ user: null, loading: true, login: async () => {}, register: async () => {}, logout: () => {}, refresh: async () => {} });

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  async function refresh() {
    if (!getToken()) { setUser(null); setLoading(false); return; }
    try {
      const data = await api('/api/auth/me');
      setUser(data.user);
    } catch (e) {
      setToken(null); setUser(null);
    } finally { setLoading(false); }
  }
  useEffect(() => { refresh(); }, []);

  async function login(email, password) {
    const data = await api('/api/auth/login', { method: 'POST', body: { email, password } });
    setToken(data.token); setUser(data.user);
    return data.user;
  }
  async function register(payload) {
    const data = await api('/api/auth/register', { method: 'POST', body: payload });
    setToken(data.token); setUser(data.user);
    return data.user;
  }
  function logout() { setToken(null); setUser(null); }

  return <AuthContext.Provider value={{ user, loading, login, register, logout, refresh }}>{children}</AuthContext.Provider>;
}

export function useAuth() { return useContext(AuthContext); }
