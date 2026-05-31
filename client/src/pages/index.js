import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { useAuthStore } from "../store/authStore";

export default function HomePage() {
  const router = useRouter();
  const token = useAuthStore((state) => state.token);
  useEffect(() => { if (token) router.replace("/dashboard"); }, [token, router]);

  return <main className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6"><p className="font-bold text-[var(--accent-strong)]">Agentflow_AI</p><h1 className="mt-4 max-w-4xl text-5xl font-bold">Turn operational intent into executable AI workflows.</h1><p className="muted mt-5 max-w-2xl text-lg">Describe an automation, shape it visually, and monitor each agent decision from a modern operator console.</p><div className="mt-8 flex gap-3"><Link href="/register"><button>Start building</button></Link><Link href="/login"><button className="secondary">Operator login</button></Link></div></main>;
}
