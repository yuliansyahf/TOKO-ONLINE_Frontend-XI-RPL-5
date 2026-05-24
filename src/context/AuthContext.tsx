"use client";
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import api from "@/lib/axios";

interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "user";
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");
    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // Kirim sebagai JSON, sesuai dengan Postman
    const res = await api.post("/auth/login", { email, password });
    const { token, user: userData } = res.data; // response: { status: true, token: "...", user: { id, nama_user, email, role } }

    // Mapping dari nama_user (API) ke name (frontend)
    const mappedUser: User = {
      id: userData.id,
      name: userData.nama_user,
      email: userData.email,
      role: userData.role,
    };

    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(mappedUser));
    setToken(token);
    setUser(mappedUser);
  };

  const logout = async () => {
    try {
      await api.get("/logout");
    } catch (_) {
      // ignore server error, tetap logout secara lokal
    }
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}