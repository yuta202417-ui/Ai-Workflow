import { useEffect, useState } from "react";
import { NodeConfigPanel } from "../NodeConfigPanel";
import { NodePalette } from "../NodePalette";
import { WorkflowCanvas } from "../WorkflowCanvas";
export function WorkflowEditor({ initial, onSave, saving }) {
  const [name, setName] = useState(initial.name || "Untitled workflow");
  const [nodes, setNodes] = useState(initial.nodes || []);
  const [edges, setEdges] = useState(initial.edges || []);
  const [selectedId, setSelectedId] = useState(null);
  useEffect(() => { setName(initial.name || "Untitled workflow"); setNodes(initial.nodes || []); setEdges(initial.edges || []); }, [initial]);
  const selected = nodes.find((node) => node.id === selectedId);
  function addNode(item,position) { const id = `${item.type}-${Date.now()}`; setNodes((current) => [...current, { id, type: "default", position: position||{ x: 100 + current.length * 40, y: 80 + current.length * 50 }, data: { label: item.label, nodeType: item.type, value: "" } }]); setSelectedId(id); }
  function drop(event){event.preventDefault();const value=event.dataTransfer.getData("application/agentflow-node");if(value)addNode(JSON.parse(value),{x:event.nativeEvent.offsetX,y:event.nativeEvent.offsetY})}
  return <><div className="mb-4 flex gap-3"><input value={name} onChange={(event) => setName(event.target.value)} /><button onClick={() => onSave({ ...initial, name, nodes, edges, description: initial.description || "", tags: initial.tags || [], version: initial.version || 1 })}>{saving ? "Saving..." : "Save workflow"}</button></div><div className="grid gap-4 xl:grid-cols-[210px_1fr_240px]"><NodePalette onAdd={addNode} /><WorkflowCanvas nodes={nodes} edges={edges} setNodes={setNodes} setEdges={setEdges} onSelect={setSelectedId} onDrop={drop}/><NodeConfigPanel node={selected} onChange={(changed) => setNodes((current) => current.map((node) => node.id === changed.id ? changed : node))} /></div></>;
}
