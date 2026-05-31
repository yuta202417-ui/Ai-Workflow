import{api}from"./api";export const listNotifications=async()=>(await api.get("/notifications")).data.data;
