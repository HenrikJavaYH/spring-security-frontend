/*'use client';

import React, { createContext, useContext, useEffect, useState } from "react";
import { apiFetch } from "../../_utils/apiFetch";

type User = { username: string; roles?: unknown[] } | null;

interface AuthContextValue {
  user: User;
  loading: boolean;
  refreshUser: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = async () => {
    setLoading(true);
    try {
      const res = await apiFetch("/me");
      if (!res || res.status === 401) {
        setUser(null);
        setLoading(false);
        return;
      }
      const data = await res.json();
      setUser({ username: data.username, roles: data.roles });
    } catch (e) {
      console.error("refreshUser failed", e);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await apiFetch("/auth/logout", { method: "POST" });
    } catch (e) {
      console.error("logout error", e);
    } finally {
      setUser(null);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, refreshUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
}*/
