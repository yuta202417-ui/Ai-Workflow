import { getDatabaseMode } from "../config/db.js";
import { env } from "../config/env.js";
import { success } from "../utils/apiResponse.js";
import { getQueueMode } from "../queues/executionQueue.js";

export function health(req, res) {
  return success(res, {
    service: "agentflow-ai-api",
    status: "ok",
    uptimeSeconds: Math.round(process.uptime()),
    database: getDatabaseMode(),
    environment: env.nodeEnv,
    queue: getQueueMode(),
  });
}
