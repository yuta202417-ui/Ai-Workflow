import { Server } from "socket.io";
import { env } from "./env.js";
let io;

export function createSocketServer(httpServer) {
  io = new Server(httpServer, { cors: { origin: env.clientUrl, credentials: true } });
  io.on("connection", (socket) => {
    socket.emit("system:ready", { message: "Agentflow real-time layer connected" });
    socket.on("execution:subscribe", (executionId) => socket.join(`execution:${executionId}`));
  });
  return io;
}
export function emitExecutionEvent(executionId, event) { io?.to(`execution:${executionId}`).emit("execution:event", event); }
export function emitUserNotification(owner, notification) { io?.to(`user:${owner}`).emit("notification:new", notification); }
