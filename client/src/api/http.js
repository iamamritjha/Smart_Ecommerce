import axios from "axios";

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

export function createHttpClient({ getToken }) {
  const http = axios.create({
    baseURL: API_BASE_URL,
    timeout: 20_000,
  });

  http.interceptors.request.use((config) => {
    const token = getToken?.();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });

  return http;
}

