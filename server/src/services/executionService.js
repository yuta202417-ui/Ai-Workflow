import { createExecution, findExecution, listExecutions, listLogs, updateExecution } from "../repositories/executionRepository.js"; import { get } from "./workflowService.js"; import { enqueueExecution } from "../queues/executionQueue.js";
const missing = () => Object.assign(new Error("Execution not found"), { status: 404 });
export async function start(owner, workflowId, input = {}) { const workflow = await get(owner, workflowId); const execution = await createExecution({ owner: String(owner), workflow: workflow.id, workflowSnapshot: workflow, input }); await enqueueExecution(execution); return execution; }
export async function list(owner) { return listExecutions(owner); } export async function detail(owner, id) { const item = await findExecution(id, owner); if (!item) throw missing(); return item; } export async function timeline(owner, id) { await detail(owner, id); return listLogs(id); }
export async function pause(owner, id) { const item = await detail(owner, id); return updateExecution(item.id, { status: "PAUSED" }); }
export async function resume(owner, id) { const item = await detail(owner, id); const resumed = await updateExecution(item.id, { status: "PENDING" }); await enqueueExecution(resumed); return resumed; }
export async function cancel(owner, id) { const item = await detail(owner, id); return updateExecution(item.id, { status: "CANCELLED" }); }
