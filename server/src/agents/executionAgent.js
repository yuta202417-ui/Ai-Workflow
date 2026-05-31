import { providers } from "../integrations/providerIntegrations.js"; import { credential } from "../services/integrationService.js";
const providerFor={email:"gmail",slack:"slack",discord:"discord",sheet:"google-sheets"};
export async function executionAgent({ owner,node,input }) { const provider=providerFor[node.data?.nodeType]; if(provider)return providers[provider].execute({credential:await credential(owner,provider),node,input}); return { node: node.id, nodeType: node.data?.nodeType, value: node.data?.value || input, executed: true }; }
