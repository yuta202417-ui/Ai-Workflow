import { failure } from "../utils/apiResponse.js";

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  if (error.status >= 500 || !error.status) console.error(error);
  return failure(res, error.message || "Internal server error", error.status || 500);
}
