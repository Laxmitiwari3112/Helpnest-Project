'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { API_BASE_URL } from '@/config/api';

export type UserRole = 'customer' | 'worker' | null;

type User = {
  name: string;
  role: UserRole;
};

interface AuthContextType {
  isLoggedIn: boolean;
  userRole: UserRole;
  userName: string;
  token: string | null;
  mounted: boolean;
  login: (token: string) => Promise<User | null>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [userName, setUserName] = useState('');
  const [token, setToken] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  // 🔥 SINGLE SOURCE OF TRUTH
  const loadUser = async (token: string) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!data.success) throw new Error();

      const user = data.data;

      setUserName(user.name);
      setUserRole(user.role);
      setToken(token);
      setIsLoggedIn(true);

      localStorage.setItem('helpnest-token', token);

      return user;
    } catch {
      logout();
      return null;
    }
  };

  // 🔁 On app load
  useEffect(() => {
    const init = async () => {
      const storedToken = localStorage.getItem('helpnest-token');

      if (storedToken) {
        await loadUser(storedToken);
      }

      setMounted(true); // ✅ only after auth check
    };

    init();
  }, []);

  const login = async (token: string) => {
    return await loadUser(token);
  };

  const logout = () => {
    setUserName('');
    setUserRole(null);
    setIsLoggedIn(false);
    setToken(null);
    localStorage.removeItem('helpnest-token');
  };

  if (!mounted) return null;

  return (
    <AuthContext.Provider
      value={{ isLoggedIn, userRole, userName, token, login, logout, mounted }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}