export function MetricGrid({ metrics }) {
  const cards = [["Workflows", metrics.totalWorkflows], ["Active workflows", metrics.activeWorkflows], ["Executions", metrics.totalExecutions], ["Success rate", `${metrics.successRate}%`]];
  return <div className="grid gap-4 md:grid-cols-4">{cards.map(([label, value]) => <div className="panel" key={label}><p className="muted text-sm">{label}</p><p className="mt-2 text-3xl font-bold">{value ?? "-"}</p></div>)}</div>;
}
