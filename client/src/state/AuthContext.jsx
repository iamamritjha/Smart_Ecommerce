import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { createHttpClient } from "../api/http.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  });

  const http = useMemo(() => createHttpClient({ getToken: () => token }), [token]);

  useEffect(() => {
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");
  }, [token]);

  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [user]);

  async function signup(payload) {
    const res = await http.post("/api/auth/signup", payload);
    setToken(res.data.token);
    setUser(res.data.user);
  }

  async function login(email, password) {
    const res = await http.post("/api/auth/login", { email, password });
    setToken(res.data.token);
    setUser(res.data.user);
  }

  function logout() {
    setToken("");
    setUser(null);
  }

  const value = useMemo(() => ({ token, user, http, signup, login, logout }), [token, user, http]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

