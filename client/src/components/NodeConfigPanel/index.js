export function NodeConfigPanel({ node, onChange }) {
  if (!node) return <aside className="panel"><h2 className="font-bold">Configuration</h2><p className="muted mt-3 text-sm">Select a node to edit its settings.</p></aside>;
  return <aside className="panel"><h2 className="font-bold">Configuration</h2><label className="muted mt-4 block text-sm">Label<input className="mt-2" value={node.data.label} onChange={(event) => onChange({ ...node, data: { ...node.data, label: event.target.value } })} /></label><label className="muted mt-4 block text-sm">Value<input className="mt-2" value={node.data.value || ""} onChange={(event) => onChange({ ...node, data: { ...node.data, value: event.target.value } })} /></label></aside>;
}
