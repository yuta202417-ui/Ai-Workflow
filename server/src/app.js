import compression from "compression";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { authRouter } from "./routes/authRoutes.js";
import { healthRouter } from "./routes/healthRoutes.js";
import { workflowRouter } from "./routes/workflowRoutes.js";
import { executionRouter } from "./routes/executionRoutes.js";
import { integrationRouter } from "./routes/integrationRoutes.js";
import { notificationRouter } from "./routes/notificationRoutes.js";

export const app = express();

app.use(helmet());
app.use(cors({ origin: env.clientUrl, credentials: true }));
app.use(compression());
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

app.use("/api/health", healthRouter);
app.use("/api/auth", authRouter);
app.use("/api/workflows", workflowRouter);
app.use("/api/executions", executionRouter);
app.use("/api/integrations", integrationRouter);
app.use("/api/notifications", notificationRouter);
app.use(errorHandler);
