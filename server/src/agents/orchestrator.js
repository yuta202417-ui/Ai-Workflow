import { executionAgent } from "./executionAgent.js"; import { monitoringAgent } from "./monitoringAgent.js"; import { plannerAgent } from "./plannerAgent.js"; import { recoveryAgent } from "./recoveryAgent.js"; import { validationAgent } from "./validationAgent.js";
import { updateExecution } from "../repositories/executionRepository.js";
import { create as notify } from "../services/notificationService.js";
export async function langGraphAvailability() { try { await import("@langchain/langgraph"); return "available"; } catch { return "not-installed"; } }
export async function orchestrate(execution) {
  const startedAt = new Date(); const langGraph = await langGraphAvailability(); let current = await updateExecution(execution.id, { status: "RUNNING", startedAt, langGraph });
  try {
    const plan = await plannerAgent({ workflow: current.workflowSnapshot }); await monitoringAgent({ execution: current.id, workflow: current.workflow, agent: "planner", eventType: "PLAN_READY", message: "Planner created execution order", metadata: plan });
    let output = current.input;
    for (const id of plan.orderedNodes) {
      current = await updateExecution(current.id, { currentNode: id }); if (current.status === "PAUSED" || current.status === "CANCELLED") return current;
      const node = current.workflowSnapshot.nodes.find((item) => item.id === id); await monitoringAgent({ execution: current.id, workflow: current.workflow, node: id, agent: "execution", eventType: "NODE_STARTED", message: `Executing ${node.data?.label || id}` });
      output = await executionAgent({ owner:current.owner,node, input: output }); const validation = await validationAgent({ node, output:{...output,executed:true} });
      await monitoringAgent({ execution: current.id, workflow: current.workflow, node: id, agent: "validation", level: "success", eventType: "NODE_VALIDATED", message: "Node output validated", metadata: validation });
    }
    const completedAt = new Date(); current = await updateExecution(current.id, { status: "COMPLETED", output, completedAt, durationMs: completedAt - startedAt, currentNode: null }); await monitoringAgent({ execution: current.id, workflow: current.workflow, agent: "monitoring", level: "success", eventType: "EXECUTION_COMPLETED", message: "Workflow completed" });await notify({owner:current.owner,workflow:current.workflow,execution:current.id,type:"success",title:"Workflow completed",message:"Your automation completed successfully."}); return current;
  } catch (error) { const recovery = recoveryAgent(error),retryCount=current.retryCount||0;if(recovery.action==="retry_with_backoff"&&retryCount<3){current=await updateExecution(current.id,{status:"RETRYING",retryCount:retryCount+1,error:{message:error.message,...recovery}});await monitoringAgent({execution:current.id,workflow:current.workflow,agent:"recovery",level:"warning",eventType:recovery.classification,message:"Retry scheduled with backoff",metadata:{...recovery,retryCount:retryCount+1}});setTimeout(()=>orchestrate(current),1000*2**retryCount);return current} current = await updateExecution(current.id, { status: "FAILED", error: { message: error.message, ...recovery } }); await monitoringAgent({ execution: current.id, workflow: current.workflow, agent: "recovery", level: "error", eventType: recovery.classification, message: error.message, metadata: recovery });await notify({owner:current.owner,workflow:current.workflow,execution:current.id,type:"failure",title:"Workflow failed",message:error.message}); return current; }
}
