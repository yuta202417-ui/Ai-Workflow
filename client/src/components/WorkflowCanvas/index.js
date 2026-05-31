import { addEdge, Background, Controls, ReactFlow } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
export function WorkflowCanvas({ nodes, edges, setNodes, setEdges, onSelect, onDrop }) {
  return <div onDragOver={(event)=>event.preventDefault()} onDrop={onDrop} className="h-[560px] overflow-hidden rounded-2xl border border-[var(--line)] bg-[#0b1220]"><ReactFlow nodes={nodes} edges={edges} onNodesChange={(changes) => setNodes((current) => changes.reduce((items, change) => change.type === "position" && change.position ? items.map((node) => node.id === change.id ? { ...node, position: change.position } : node) : items, current))} onEdgesChange={() => {}} onConnect={(connection) => setEdges((current) => addEdge(connection, current))} onNodeClick={(event, node) => onSelect(node.id)} fitView><Background /><Controls /></ReactFlow></div>;
}
