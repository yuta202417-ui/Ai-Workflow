import { body } from "express-validator";
export const integrationValidators=[body("provider").isIn(["gmail","slack","discord","google-sheets"]),body("accessToken").isString().notEmpty(),body("refreshToken").optional().isString(),body("expiresAt").optional({nullable:true}).isISO8601(),body("enabled").optional().isBoolean()];
