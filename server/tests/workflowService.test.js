import test from "node:test";
import assert from "node:assert/strict";
import * as workflows from "../src/services/workflowService.js";
test("creates, updates, duplicates, and deletes owner workflows", async () => {
  const owner = "phase-2-owner";
  const created = await workflows.create(owner, { name: "Notify team", description: "", nodes: [{ id: "start" }], edges: [], tags: [], version: 1 });
  assert.equal((await workflows.list(owner)).length, 1);
  const updated = await workflows.update(owner, created.id, { ...created, name: "Notify ops" });
  assert.equal(updated.version, 2);
  assert.match((await workflows.duplicate(owner, created.id)).name, /Copy/);
  await workflows.remove(owner, created.id);
  assert.equal((await workflows.list(owner)).length, 1);
});
