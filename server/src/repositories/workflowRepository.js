import { randomUUID } from "node:crypto";
import { getDatabaseMode } from "../config/db.js";
import { Workflow } from "../models/Workflow.js";

const workflows = new Map();
const ownerId = (owner) => String(owner);
const shape = (value) => value.toObject ? { ...value.toObject(), id: String(value._id) } : value;

export async function createWorkflow(data) {
  if (getDatabaseMode() === "mongodb") return shape(await Workflow.create(data));
  const now = new Date();
  const workflow = { id: randomUUID(), status: "draft", trigger: { type: "manual" }, nodes: [], edges: [], tags: [], version: 1, lastExecutionAt: null, ...data, createdAt: now, updatedAt: now };
  workflows.set(workflow.id, workflow);
  return workflow;
}

export async function listWorkflows(owner, query = {}) {
  if (getDatabaseMode() === "mongodb") {
    const filter = { owner: ownerId(owner), ...(query.status ? { status: query.status } : {}) };
    if (query.search) filter.$text = { $search: query.search };
    return (await Workflow.find(filter).sort({ updatedAt: -1 })).map(shape);
  }
  return [...workflows.values()].filter((item) => item.owner === ownerId(owner) && (!query.status || item.status === query.status) && (!query.search || item.name.toLowerCase().includes(query.search.toLowerCase()))).sort((a, b) => b.updatedAt - a.updatedAt);
}

export async function findWorkflow(id, owner) {
  if (getDatabaseMode() === "mongodb") return shape(await Workflow.findOne({ _id: id, owner: ownerId(owner) }));
  const item = workflows.get(id);
  return item?.owner === ownerId(owner) ? item : null;
}

export async function updateWorkflow(id, owner, changes) {
  if (getDatabaseMode() === "mongodb") return shape(await Workflow.findOneAndUpdate({ _id: id, owner: ownerId(owner) }, changes, { new: true, runValidators: true }));
  const item = await findWorkflow(id, owner);
  if (!item) return null;
  const updated = { ...item, ...changes, updatedAt: new Date() };
  workflows.set(id, updated);
  return updated;
}

export async function deleteWorkflow(id, owner) {
  if (getDatabaseMode() === "mongodb") return Boolean(await Workflow.findOneAndDelete({ _id: id, owner: ownerId(owner) }));
  const item = await findWorkflow(id, owner);
  return item ? workflows.delete(id) : false;
}
