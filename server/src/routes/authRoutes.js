import { Router } from "express";
import { login, me, register } from "../controllers/authController.js";
import { requireAuth } from "../middleware/auth.js";
import { authRateLimit } from "../middleware/rateLimit.js";
import { validate } from "../middleware/validate.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { loginValidators, registerValidators } from "../validators/authValidators.js";

export const authRouter = Router();

authRouter.post("/register", authRateLimit, registerValidators, validate, asyncHandler(register));
authRouter.post("/login", authRateLimit, loginValidators, validate, asyncHandler(login));
authRouter.get("/me", requireAuth, asyncHandler(me));
