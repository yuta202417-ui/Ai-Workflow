import { env } from "../config/env.js";
import { validateGraph } from "./workflowService.js";

const node = (id, label, nodeType, index, value = "") => ({ id, type: "default", position: { x: 80 + index * 220, y: 160 }, data: { label, nodeType, value } });
const edge = (source, target) => ({ id: `${source}-${target}`, source, target, animated: true });

export function deterministicWorkflow(prompt) {
  const text = prompt.toLowerCase();
  const nodes = [node("trigger-1", "Manual trigger", "trigger", 0)];
  if (text.includes("invoice")) nodes.push(node("ai-1", "Extract invoice details", "ai", nodes.length));
  if (text.includes("email") || text.includes("gmail")) nodes.push(node("email-1", "Send email", "email", nodes.length));
  if (text.includes("slack")) nodes.push(node("slack-1", "Post to Slack", "slack", nodes.length));
  if (text.includes("discord")) nodes.push(node("discord-1", "Post to Discord", "discord", nodes.length));
  if (text.includes("sheet") || text.includes("spreadsheet")) nodes.push(node("sheet-1", "Append sheet row", "sheet", nodes.length));
  if (nodes.length === 1) nodes.push(node("ai-1", "AI transform", "ai", 1));
  return { name: prompt.slice(0, 70), description: prompt, nodes, edges: nodes.slice(1).map((item, index) => edge(nodes[index].id, item.id)), tags: ["generated"], version: 1, generationProvider: "deterministic" };
}

async function requestJson(url, headers, body) {
  const response = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body), signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`AI provider failed: ${response.status}`);
  return response.json();
}

async function openRouter(prompt) {
  if (!env.openRouterApiKey) return null;
  const response = await requestJson("https://openrouter.ai/api/v1/chat/completions", { Authorization: `Bearer ${env.openRouterApiKey}` }, { model: "openrouter/auto", response_format: { type: "json_object" }, messages: [{ role: "system", content: "Return a JSON workflow with name, description, nodes, edges, tags, version. Nodes require id, type default, position {x,y}, data {label,nodeType,value}. Edges require id, source, target." }, { role: "user", content: prompt }] });
  return JSON.parse(response.choices[0].message.content);
}

async function gemini(prompt) {
  if (!env.geminiApiKey) return null;
  const response = await requestJson(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${env.geminiApiKey}`, {}, { contents: [{ parts: [{ text: `Return JSON only. Generate a React Flow workflow with name, description, nodes, edges, tags, version for: ${prompt}` }] }], generationConfig: { responseMimeType: "application/json", temperature: 0 } });
  return JSON.parse(response.candidates[0].content.parts[0].text);
}

export async function generateWorkflow(prompt) {
  let graph;
  try { graph = await openRouter(prompt); if (graph) graph.generationProvider = "openrouter"; } catch {}
  try { if (!graph) { graph = await gemini(prompt); if (graph) graph.generationProvider = "gemini"; } } catch {}
  if (!graph) graph = deterministicWorkflow(prompt);
  validateGraph(graph.nodes, graph.edges);
  return graph;
}
