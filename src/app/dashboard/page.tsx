import { Activity, BarChart3, Eye, Globe, Sparkles } from "lucide-react";

import { getDashboardStats } from "@/lib/store";

export default async function DashboardOverviewPage() {
  const stats = await getDashboardStats();

  return (
    <div className="space-y-6">
      <header className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">Admin Panel</p>
        <h1 className="mt-2 text-3xl font-semibold text-white">Enterprise Portfolio Dashboard</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-300">
          Manage content, monitor visitor analytics, optimize SEO metadata, and oversee the premium digital experience.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-3 xl:grid-cols-6">
        {[
          ["Projects", stats.projects],
          ["Posts", stats.posts],
          ["Skills", stats.skills],
          ["Services", stats.services],
          ["Testimonials", stats.testimonials],
          ["Experiences", stats.experiences],
        ].map(([label, value]) => (
          <div key={String(label)} className="rounded-2xl border border-white/10 bg-slate-900/45 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{label}</p>
            <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h2 className="inline-flex items-center text-lg font-semibold text-white">
            <BarChart3 className="mr-2 h-5 w-5 text-cyan-300" /> Visitor Analytics
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            <li className="inline-flex items-center"><Eye className="mr-2 h-4 w-4" /> Visitors today: {stats.traffic.visitorsToday}</li>
            <li className="inline-flex items-center"><Activity className="mr-2 h-4 w-4" /> Active now: {stats.traffic.activeNow}</li>
            <li>Avg engagement: {stats.traffic.avgEngagement}</li>
            <li>Bounce rate: {stats.traffic.bounceRate}</li>
            <li>Top sources: {stats.traffic.topSources.join(", ")}</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h2 className="inline-flex items-center text-lg font-semibold text-white">
            <Sparkles className="mr-2 h-5 w-5 text-cyan-300" /> SEO Monitoring
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            <li className="inline-flex items-center"><Globe className="mr-2 h-4 w-4" /> SEO score: {stats.seo.score}/100</li>
            <li>Indexed pages: {stats.seo.indexedPages}</li>
            <li>Top keywords: {stats.seo.topKeywords.join(", ")}</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
