import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { AppShell } from "../../components/AppShell";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import { WorkflowEditor } from "../../components/WorkflowEditor";
import { deleteWorkflow, getWorkflow, updateWorkflow } from "../../services/workflowService";
import { executeWorkflow } from "../../services/executionService";
export default function WorkflowPage() {
  const router = useRouter(); const [workflow, setWorkflow] = useState(null); const [saving, setSaving] = useState(false);
  useEffect(() => { if (router.query.id) getWorkflow(router.query.id).then(setWorkflow); }, [router.query.id]);
  async function save(input) { setSaving(true); try { setWorkflow(await updateWorkflow(workflow.id, input)); } finally { setSaving(false); } }
  if (!workflow) return <ProtectedRoute><AppShell><p className="muted">Loading workflow...</p></AppShell></ProtectedRoute>;
  return <ProtectedRoute><AppShell><div className="mb-5 flex justify-between"><div><h1 className="text-3xl font-bold">{workflow.name}</h1><p className="muted">Version {workflow.version}</p></div><div className="flex gap-2"><button onClick={async()=>{await executeWorkflow(workflow.id); router.push("/executions");}}>Run</button><button className="secondary" onClick={async () => { await deleteWorkflow(workflow.id); router.push("/workflows/builder"); }}>Delete</button></div></div><WorkflowEditor initial={workflow} onSave={save} saving={saving} /></AppShell></ProtectedRoute>;
}
