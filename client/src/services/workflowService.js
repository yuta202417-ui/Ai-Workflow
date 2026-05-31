import { api } from "./api";
export const getDashboard = async () => (await api.get("/workflows/dashboard")).data.data;
export const listWorkflows = async () => (await api.get("/workflows")).data.data;
export const getWorkflow = async (id) => (await api.get(`/workflows/${id}`)).data.data;
export const createWorkflow = async (input) => (await api.post("/workflows", input)).data.data;
export const updateWorkflow = async (id, input) => (await api.put(`/workflows/${id}`, input)).data.data;
export const deleteWorkflow = async (id) => (await api.delete(`/workflows/${id}`)).data.data;
export const generateWorkflow = async (prompt) => (await api.post("/workflows/generate", { prompt })).data.data;
