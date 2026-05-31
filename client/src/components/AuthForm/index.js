import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { login, register } from "../../services/authService";
import { useAuthStore } from "../../store/authStore";

export function AuthForm({ mode }) {
  const router = useRouter();
  const setSession = useAuthStore((state) => state.setSession);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const values = Object.fromEntries(new FormData(event.currentTarget));
    try {
      setSession(await (mode === "register" ? register(values) : login(values)));
      router.push("/dashboard");
    } catch (requestError) {
      setError(requestError.response?.data?.error?.message || "Unable to authenticate");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="panel flex w-full max-w-md flex-col gap-4" onSubmit={submit}>
      <p className="text-sm font-bold text-[var(--accent-strong)]">Agentflow_AI</p>
      <h1 className="text-3xl font-bold">{mode === "register" ? "Create operator account" : "Operator login"}</h1>
      {mode === "register" && <input name="name" placeholder="Full name" required />}
      <input name="email" type="email" placeholder="Email address" required />
      <input name="password" type="password" placeholder="Password (8+ characters)" minLength="8" required />
      {error && <p className="text-red-300">{error}</p>}
      <button type="submit" disabled={loading}>{loading ? "Please wait..." : mode === "register" ? "Register" : "Log in"}</button>
      <p className="muted text-sm">{mode === "register" ? "Already registered?" : "New to Agentflow?"} <Link className="text-[var(--accent-strong)]" href={mode === "register" ? "/login" : "/register"}>{mode === "register" ? "Log in" : "Create an account"}</Link></p>
    </form>
  );
}
