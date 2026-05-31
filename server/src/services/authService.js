import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { createUser, findUserByEmail, findUserById, toPublicUser, updateLastLogin } from "../repositories/userRepository.js";

function issueToken(user) {
  return jwt.sign({ sub: String(user._id || user.id), role: user.role, email: user.email }, env.jwtSecret, { expiresIn: "1d" });
}

export async function registerUser(input) {
  if (await findUserByEmail(input.email)) {
    const error = new Error("Email already registered");
    error.status = 409;
    throw error;
  }
  const user = await createUser({ ...input, password: await bcrypt.hash(input.password, 12), role: "operator" });
  return { token: issueToken(user), user: toPublicUser(user) };
}

export async function loginUser(input) {
  const user = await findUserByEmail(input.email, true);
  if (!user || !(await bcrypt.compare(input.password, user.password))) {
    const error = new Error("Invalid credentials");
    error.status = 401;
    throw error;
  }
  await updateLastLogin(user);
  return { token: issueToken(user), user: toPublicUser(user) };
}

export async function getProfile(userId) {
  const user = await findUserById(userId);
  if (!user) {
    const error = new Error("User not found");
    error.status = 404;
    throw error;
  }
  return toPublicUser(user);
}
