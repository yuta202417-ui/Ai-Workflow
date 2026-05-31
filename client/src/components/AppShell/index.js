import { Bell, Blocks, Cable, Gauge, LogOut, PlayCircle, Settings } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useAuthStore } from "../../store/authStore";
import { useState } from "react";
import { NotificationDrawer } from "../NotificationDrawer";

const links = [
  ["/dashboard", "Dashboard", Gauge],
  ["/workflows/builder", "Workflows", Blocks],
  ["/executions", "Executions", PlayCircle],
  ["/integrations", "Integrations", Cable],
  ["/settings", "Settings", Settings],
];

export function AppShell({ children }) {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);
  const [notificationsOpen,setNotificationsOpen]=useState(false);

  return (
    <div className="min-h-screen md:grid md:grid-cols-[240px_1fr]">
      <aside className="border-b border-[var(--line)] bg-[#0b1220] p-5 md:border-b-0 md:border-r">
        <Link href="/dashboard" className="text-xl font-bold text-[var(--accent-strong)]">Agentflow_AI</Link>
        <p className="muted mt-1 text-xs">Operator Console</p>
        <nav className="mt-8 flex gap-2 overflow-auto md:flex-col">
          {links.map(([href, label, Icon]) => (
            <Link key={href} href={href} className={`flex items-center gap-2 rounded-lg px-3 py-2 ${router.pathname === href ? "bg-[var(--surface-soft)]" : "muted"}`}>
              <Icon size={17} /> {label}
            </Link>
          ))}
        </nav>
        <button className="secondary mt-8 flex items-center gap-2" onClick={() => { logout(); router.push("/login"); }}><LogOut size={16} /> Log out</button>
      </aside>
      <div>
        <header className="flex h-16 items-center justify-end border-b border-[var(--line)] px-6"><button className="secondary p-2" aria-label="Notifications" onClick={()=>setNotificationsOpen(true)}><Bell size={18} /></button></header>
        <NotificationDrawer open={notificationsOpen} onClose={()=>setNotificationsOpen(false)}/>
        <main className="p-6 lg:p-10">{children}</main>
      </div>
    </div>
  );
}
