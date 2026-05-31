import { createWorkflow, deleteWorkflow, findWorkflow, listWorkflows, updateWorkflow } from "../repositories/workflowRepository.js";
import { listExecutions } from "../repositories/executionRepository.js";

function missing() { const error = new Error("Workflow not found"); error.status = 404; return error; }
export function validateGraph(nodes, edges) {
  const ids = new Set(nodes.map((node) => node.id));
  if (ids.size !== nodes.length) throw Object.assign(new Error("Workflow node IDs must be unique"), { status: 422 });
  if (edges.some((edge) => !ids.has(edge.source) || !ids.has(edge.target))) throw Object.assign(new Error("Workflow edges must reference existing nodes"), { status: 422 });
}
export async function create(owner, input) { validateGraph(input.nodes, input.edges); return createWorkflow({ ...input, owner: String(owner) }); }
export async function list(owner, query) { return listWorkflows(owner, query); }
export async function get(owner, id) { const item = await findWorkflow(id, owner); if (!item) throw missing(); return item; }
export async function update(owner, id, input) { validateGraph(input.nodes, input.edges); const existing=await get(owner,id); const item = await updateWorkflow(id, owner, { ...input, version: existing.version + 1 }); if (!item) throw missing(); return item; }
export async function remove(owner, id) { if (!(await deleteWorkflow(id, owner))) throw missing(); return { id }; }
export async function duplicate(owner, id) { const item = await get(owner, id); const { id: oldId, _id, createdAt, updatedAt, ...copy } = item; return createWorkflow({ ...copy, owner: String(owner), name: `${item.name} Copy`, version: 1 }); }
export async function dashboard(owner) {
  const items = await listWorkflows(owner),executions=await listExecutions(owner),completed=executions.filter(item=>item.status==="COMPLETED").length;
  return { totalWorkflows: items.length, activeWorkflows: items.filter((item) => item.status === "active").length, totalExecutions: executions.length, successRate: executions.length?Math.round(completed/executions.length*100):0, recentWorkflows: items.slice(0, 5) };
}
