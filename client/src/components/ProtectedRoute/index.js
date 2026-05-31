import { useRouter } from "next/router";
import { useEffect } from "react";
import { useAuth } from "../../hooks/useAuth";

export function ProtectedRoute({ children }) {
  const router = useRouter();
  const { token, ready } = useAuth();

  useEffect(() => {
    if (ready && !token) router.replace("/login");
  }, [ready, token, router]);

  if (!ready || !token) return <main className="flex min-h-screen items-center justify-center"><p className="muted">Loading operator console...</p></main>;
  return children;
}
