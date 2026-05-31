export async function plannerAgent({ workflow }) { return { orderedNodes: workflow.nodes.map((node) => node.id), confidence: workflow.nodes.length ? 0.95 : 0.4 }; }
