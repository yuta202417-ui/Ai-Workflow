import { nodeCatalog } from "../../utils/nodeCatalog";
export function NodePalette({ onAdd }) {
  return <aside className="panel"><h2 className="font-bold">Node palette</h2><p className="muted mt-1 text-xs">Click or drag a node onto the canvas.</p><div className="mt-4 grid gap-2">{nodeCatalog.map((node) => <button draggable onDragStart={(event)=>event.dataTransfer.setData("application/agentflow-node",JSON.stringify(node))} className="secondary text-left text-sm" key={node.type} onClick={() => onAdd(node)}>{node.label}</button>)}</div></aside>;
}
