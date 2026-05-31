import { useState } from "react";
export function PromptInputPanel({ onGenerate, loading }) {
  const [prompt, setPrompt] = useState("");
  return <section className="panel mb-5"><h2 className="font-bold">Describe your automation</h2><p className="muted mt-1 text-sm">Example: Extract invoice details, append them to a sheet, and notify Slack.</p><textarea className="mt-4 w-full rounded-xl border border-[var(--line)] bg-[#0b1220] p-3" rows="3" value={prompt} onChange={(event) => setPrompt(event.target.value)} /><button className="mt-3" disabled={loading || prompt.length < 5} onClick={() => onGenerate(prompt)}>{loading ? "Generating..." : "Generate workflow"}</button></section>;
}
