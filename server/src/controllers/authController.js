import { getProfile, loginUser, registerUser } from "../services/authService.js";
import { success } from "../utils/apiResponse.js";

export async function register(req, res) {
  return success(res, await registerUser(req.body), 201);
}

export async function login(req, res) {
  return success(res, await loginUser(req.body));
}

export async function me(req, res) {
  return success(res, await getProfile(req.user.sub));
}
