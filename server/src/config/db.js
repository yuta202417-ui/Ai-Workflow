import mongoose from "mongoose";
import { env } from "./env.js";

let databaseMode = "memory";

export async function connectDatabase() {
  if (!env.mongoUri) {
    console.warn("MONGODB_URI is not configured. Using in-memory development storage.");
    return databaseMode;
  }
  try {
    await mongoose.connect(env.mongoUri, { serverSelectionTimeoutMS: 5000 });
    databaseMode = "mongodb";
    console.log("MongoDB connected.");
  } catch (error) {
    console.warn(`MongoDB unavailable (${error.message}). Using in-memory development storage.`);
  }
  return databaseMode;
}

export function getDatabaseMode() {
  return databaseMode;
}
