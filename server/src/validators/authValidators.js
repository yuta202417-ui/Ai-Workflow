import { body } from "express-validator";

export const registerValidators = [
  body("name").trim().isLength({ min: 2, max: 100 }).withMessage("Name must contain 2 to 100 characters"),
  body("email").trim().isEmail().normalizeEmail().withMessage("A valid email is required"),
  body("password").isLength({ min: 8, max: 100 }).withMessage("Password must contain 8 to 100 characters"),
];

export const loginValidators = [
  body("email").trim().isEmail().normalizeEmail().withMessage("A valid email is required"),
  body("password").isLength({ min: 8, max: 100 }).withMessage("Password must contain 8 to 100 characters"),
];
