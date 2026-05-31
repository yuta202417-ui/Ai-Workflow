import mongoose from "mongoose";
const schema = new mongoose.Schema({ execution: { type: String, required: true, index: true }, workflow: String, node: String, agent: String, level: { type: String, enum: ["info", "warning", "error", "success"] }, eventType: String, message: String, metadata: { type: mongoose.Schema.Types.Mixed, default: {} } }, { timestamps: true });
export const ExecutionLog = mongoose.model("ExecutionLog", schema);
