import { useEffect, useState } from "react";
import { AppShell } from "../components/AppShell";
import { MetricGrid } from "../components/MetricGrid";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { getDashboard } from "../services/workflowService";
import { useAuthStore } from "../store/authStore";

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const [metrics, setMetrics] = useState({});
  useEffect(() => { getDashboard().then(setMetrics).catch(() => {}); }, []);
  return <ProtectedRoute><AppShell><p className="text-sm text-[var(--accent-strong)]">Operator console</p><h1 className="mt-2 text-4xl font-bold">Welcome, {user?.name || "Operator"}</h1><p className="muted mt-3 mb-8 max-w-2xl">Build visual automations and monitor agent activity from one workspace.</p><MetricGrid metrics={metrics} /></AppShell></ProtectedRoute>;
}
