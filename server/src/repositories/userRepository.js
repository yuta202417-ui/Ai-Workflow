import { randomUUID } from "node:crypto";
import { getDatabaseMode } from "../config/db.js";
import { User } from "../models/User.js";

const users = new Map();

function publicShape(user) {
  const value = user.toObject ? user.toObject() : user;
  const { password, ...safeUser } = value;
  return { ...safeUser, id: String(value._id || value.id) };
}

export async function findUserByEmail(email, includePassword = false) {
  if (getDatabaseMode() === "mongodb") {
    const query = User.findOne({ email: email.toLowerCase() });
    return includePassword ? query.select("+password") : query;
  }
  return [...users.values()].find((user) => user.email === email.toLowerCase()) || null;
}

export async function findUserById(id) {
  if (getDatabaseMode() === "mongodb") return User.findById(id);
  return users.get(id) || null;
}

export async function createUser(data) {
  if (getDatabaseMode() === "mongodb") return User.create(data);
  const user = { id: randomUUID(), ...data, email: data.email.toLowerCase(), role: data.role || "operator", lastLoginAt: null, createdAt: new Date(), updatedAt: new Date() };
  users.set(user.id, user);
  return user;
}

export async function updateLastLogin(user) {
  if (getDatabaseMode() === "mongodb") {
    user.lastLoginAt = new Date();
    return user.save();
  }
  user.lastLoginAt = new Date();
  user.updatedAt = new Date();
  users.set(user.id, user);
  return user;
}

export function toPublicUser(user) {
  return publicShape(user);
}
