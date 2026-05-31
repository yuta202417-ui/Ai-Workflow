import test from "node:test";
import assert from "node:assert/strict";
import { getProfile, loginUser, registerUser } from "../src/services/authService.js";

test("registers and authenticates an operator in memory mode", async () => {
  const email = `operator-${Date.now()}@example.com`;
  const registration = await registerUser({ name: "Test Operator", email, password: "SecurePass123!" });
  assert.equal(registration.user.role, "operator");
  assert.ok(registration.token);
  const login = await loginUser({ email, password: "SecurePass123!" });
  assert.equal(login.user.email, email);
  assert.equal((await getProfile(login.user.id)).name, "Test Operator");
});

test("rejects invalid credentials", async () => {
  await assert.rejects(() => loginUser({ email: "missing@example.com", password: "SecurePass123!" }), /Invalid credentials/);
});
