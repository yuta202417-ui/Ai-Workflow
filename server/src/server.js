import { createServer } from "node:http";
import { app } from "./app.js";
import { connectDatabase } from "./config/db.js";
import { env } from "./config/env.js";
import { createSocketServer } from "./config/socket.js";

await connectDatabase();
const httpServer = createServer(app);
createSocketServer(httpServer);

httpServer.listen(env.port, () => {
  console.log(`Agentflow API listening on http://localhost:${env.port}`);
});
