import { addLog } from "../repositories/executionRepository.js";
import { emitExecutionEvent } from "../config/socket.js";
export async function monitoringAgent({ execution, workflow, node, agent, level = "info", eventType, message, metadata = {} }) { const log=await addLog({ execution: String(execution), workflow: String(workflow), node, agent, level, eventType, message, metadata });emitExecutionEvent(execution,log);return log; }
