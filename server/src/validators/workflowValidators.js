import { body } from "express-validator";
export const workflowValidators = [
  body("name").trim().isLength({ min: 2, max: 120 }),
  body("description").optional().isString(),
  body("status").optional().isIn(["draft", "active", "paused", "archived"]),
  body("trigger").optional().isObject(),
  body("nodes").isArray(),
  body("edges").isArray(),
  body("tags").optional().isArray(),
  body("version").optional().isInt({ min: 1 }),
];
export const generateValidators = [body("prompt").trim().isLength({ min: 5, max: 2000 })];
