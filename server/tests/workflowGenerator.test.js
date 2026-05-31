import test from "node:test";
import assert from "node:assert/strict";
import { deterministicWorkflow } from "../src/services/workflowGeneratorService.js";
test("deterministic workflow builds runnable common automation graphs", () => {
  const graph = deterministicWorkflow("Extract invoice details, append to sheet, and notify Slack");
  assert.deepEqual(graph.nodes.map((item) => item.data.nodeType), ["trigger", "ai", "slack", "sheet"]);
  assert.equal(graph.edges.length, graph.nodes.length - 1);
});
