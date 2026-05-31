import { randomUUID } from "node:crypto";
import { getDatabaseMode } from "../config/db.js";
import { Execution } from "../models/Execution.js"; import { ExecutionLog } from "../models/ExecutionLog.js";
const executions = new Map(); const logs = [];
const shape = (value) => value.toObject ? { ...value.toObject(), id: String(value._id) } : value;
export async function createExecution(data) { if (getDatabaseMode() === "mongodb") return shape(await Execution.create(data)); const item = { id: randomUUID(), status: "PENDING", retryCount: 0, input: {}, output: {}, ...data, createdAt: new Date(), updatedAt: new Date() }; executions.set(item.id, item); return item; }
export async function updateExecution(id, changes) { if (getDatabaseMode() === "mongodb") return shape(await Execution.findByIdAndUpdate(id, changes, { new: true })); const item = executions.get(id); if (!item) return null; const updated = { ...item, ...changes, updatedAt: new Date() }; executions.set(id, updated); return updated; }
export async function findExecution(id, owner) { if (getDatabaseMode() === "mongodb") return shape(await Execution.findOne({ _id: id, owner: String(owner) })); const item = executions.get(id); return item?.owner === String(owner) ? item : null; }
export async function listExecutions(owner) { if (getDatabaseMode() === "mongodb") return (await Execution.find({ owner: String(owner) }).sort({ createdAt: -1 })).map(shape); return [...executions.values()].filter((item) => item.owner === String(owner)).sort((a, b) => b.createdAt - a.createdAt); }
export async function addLog(data) { if (getDatabaseMode() === "mongodb") return shape(await ExecutionLog.create(data)); const item = { id: randomUUID(), ...data, createdAt: new Date() }; logs.push(item); return item; }
export async function listLogs(execution) { if (getDatabaseMode() === "mongodb") return (await ExecutionLog.find({ execution: String(execution) }).sort({ createdAt: 1 })).map(shape); return logs.filter((item) => item.execution === String(execution)); }
