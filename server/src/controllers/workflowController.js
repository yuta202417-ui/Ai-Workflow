import * as workflows from "../services/workflowService.js";
import { generateWorkflow } from "../services/workflowGeneratorService.js";
import { success } from "../utils/apiResponse.js";
export async function dashboard(req, res) { return success(res, await workflows.dashboard(req.user.sub)); }
export async function list(req, res) { return success(res, await workflows.list(req.user.sub, req.query)); }
export async function create(req, res) { return success(res, await workflows.create(req.user.sub, req.body), 201); }
export async function get(req, res) { return success(res, await workflows.get(req.user.sub, req.params.id)); }
export async function update(req, res) { return success(res, await workflows.update(req.user.sub, req.params.id, req.body)); }
export async function duplicate(req, res) { return success(res, await workflows.duplicate(req.user.sub, req.params.id), 201); }
export async function remove(req, res) { return success(res, await workflows.remove(req.user.sub, req.params.id)); }
export async function generate(req, res) { return success(res, await generateWorkflow(req.body.prompt)); }
