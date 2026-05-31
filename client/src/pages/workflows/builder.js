import { useRouter } from "next/router";
import { useState } from "react";
import { AppShell } from "../../components/AppShell";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import { WorkflowEditor } from "../../components/WorkflowEditor";
import { PromptInputPanel } from "../../components/PromptInputPanel";
import { WorkflowList } from "../../components/WorkflowList";
import { createWorkflow, generateWorkflow } from "../../services/workflowService";
export default function BuilderPage() {
  const router = useRouter(); const [saving, setSaving] = useState(false); const [generating, setGenerating] = useState(false); const [draft, setDraft] = useState({ name: "Untitled workflow", nodes: [], edges: [] });
  async function save(input) { setSaving(true); try { const workflow = await createWorkflow(input); router.push(`/workflows/${workflow.id}`); } finally { setSaving(false); } }
  async function generate(prompt) { setGenerating(true); try { setDraft(await generateWorkflow(prompt)); } finally { setGenerating(false); } }
  return <ProtectedRoute><AppShell><h1 className="text-3xl font-bold">Workflow builder</h1><p className="muted mt-2 mb-6">Generate an automation from a prompt or compose it manually.</p><WorkflowList/><PromptInputPanel onGenerate={generate} loading={generating} /><WorkflowEditor initial={draft} onSave={save} saving={saving} /></AppShell></ProtectedRoute>;
}
