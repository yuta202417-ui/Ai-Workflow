import { api } from "./api";

export async function register(input) {
  return (await api.post("/auth/register", input)).data.data;
}

export async function login(input) {
  return (await api.post("/auth/login", input)).data.data;
}

export async function getProfile() {
  return (await api.get("/auth/me")).data.data;
}
