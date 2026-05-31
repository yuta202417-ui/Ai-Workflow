import mongoose from "mongoose";
const schema = new mongoose.Schema({
  workflow: { type: String, required: true, index: true }, owner: { type: String, required: true, index: true },
  workflowSnapshot: { type: mongoose.Schema.Types.Mixed, required: true }, status: { type: String, enum: ["PENDING", "RUNNING", "COMPLETED", "FAILED", "RETRYING", "PAUSED", "CANCELLED"], default: "PENDING" },
  currentNode: { type: String, default: null }, input: { type: mongoose.Schema.Types.Mixed, default: {} }, output: { type: mongoose.Schema.Types.Mixed, default: {} },
  error: { type: mongoose.Schema.Types.Mixed, default: null }, retryCount: { type: Number, default: 0 }, startedAt: Date, completedAt: Date, durationMs: Number, langGraph: String,
}, { timestamps: true });
export const Execution = mongoose.model("Execution", schema);
