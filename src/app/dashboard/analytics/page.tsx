import { getDashboardStats } from "@/lib/store";

export default async function AnalyticsDashboardPage() {
  const stats = await getDashboardStats();

  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
      <h1 className="text-2xl font-semibold text-white">Visitor Analytics</h1>
      <p className="mt-2 text-sm text-slate-300">Real-time visitor metrics, traffic sources, and engagement overview.</p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4 text-sm text-slate-200">
          <p>Active now: {stats.traffic.activeNow}</p>
          <p className="mt-2">Visitors today: {stats.traffic.visitorsToday}</p>
          <p className="mt-2">Avg engagement: {stats.traffic.avgEngagement}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4 text-sm text-slate-200">
          <p>Top sources</p>
          <ul className="mt-2 space-y-1">
            {stats.traffic.topSources.map((source) => (
              <li key={source}>• {source}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
