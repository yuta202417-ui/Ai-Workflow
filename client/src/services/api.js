import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const session = JSON.parse(localStorage.getItem("agentflow-session") || "{}");
    if (session.state?.token) config.headers.Authorization = `Bearer ${session.state.token}`;
  }
  return config;
});
