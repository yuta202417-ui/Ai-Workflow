import mongoose from "mongoose";

const workflowSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: "" },
  owner: { type: String, required: true, index: true },
  status: { type: String, enum: ["draft", "active", "paused", "archived"], default: "draft" },
  trigger: { type: mongoose.Schema.Types.Mixed, default: { type: "manual" } },
  nodes: { type: [mongoose.Schema.Types.Mixed], default: [] },
  edges: { type: [mongoose.Schema.Types.Mixed], default: [] },
  tags: { type: [String], default: [] },
  version: { type: Number, default: 1 },
  lastExecutionAt: { type: Date, default: null },
}, { timestamps: true });

export const Workflow = mongoose.model("Workflow", workflowSchema);
