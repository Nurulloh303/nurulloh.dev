import type { Metadata } from "next";
import Link from "next/link";

import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { backendCurriculum } from "@/lib/backend-curriculum";
import { siteConfig } from "@/lib/site-config";
import type { CurriculumCodeExample, CurriculumMonth, CurriculumTopic } from "@/types/curriculum";

export const metadata: Metadata = {
  title: "8 oylik Backend kursi",
  description:
    "Python, SQL, PostgreSQL, Django va Django REST Framework bo'yicha 0 dan boshlab o'rganiladigan 8 oylik backend dasturlash dars rejasi.",
  keywords: [
    "backend kurs",
    "python kursi",
    "django kursi",
    "django rest framework",
    "postgresql",
    "sql",
    "backend dasturlash",
  ],
  alternates: {
    canonical: `${siteConfig.url}/kurs/backend`,
  },
  openGraph: {
    title: "8 oylik Backend Dasturlash kursi",
    description:
      "0 dan boshlab Python, PostgreSQL, Django va DRF orqali backend o'rganish uchun oyma-oy, misollar bilan tuzilgan reja.",
    url: `${siteConfig.url}/kurs/backend`,
    type: "article",
  },
};

const quickStats = [
  { label: "Davomiylik", value: backendCurriculum.duration },
  { label: "Oylar", value: `${backendCurriculum.months.length} modul` },
  { label: "Yo'nalish", value: "Python + Django" },
  { label: "Daraja", value: "0 dan boshlab" },
];

export default function BackendCurriculumPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.18),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(99,102,241,0.15),transparent_28%),linear-gradient(180deg,#020617,#0f172a_55%,#020617)]" />

      <section className="mx-auto max-w-7xl px-6 pb-10 pt-20">
        <Link href="/" className="text-sm font-medium text-cyan-300 transition hover:text-cyan-100">
          ← Bosh sahifaga qaytish
        </Link>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300/90">Backend kurs</p>
            <h1 className="mt-5 text-balance bg-gradient-to-r from-white via-cyan-100 to-indigo-200 bg-clip-text text-4xl font-semibold leading-tight text-transparent md:text-6xl">
              {backendCurriculum.title}
            </h1>
            <p className="mt-6 max-w-3xl text-pretty text-lg leading-8 text-slate-300">{backendCurriculum.subtitle}</p>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-400">{backendCurriculum.audience}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              {backendCurriculum.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-cyan-300/25 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-100"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <GlassCard className="p-0">
            <div className="grid grid-cols-2 divide-x divide-y divide-white/10 border-b border-white/10 sm:grid-cols-4 sm:divide-y-0">
              {quickStats.map((stat) => (
                <div key={stat.label} className="p-5">
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-500">{stat.label}</p>
                  <p className="mt-3 text-lg font-semibold text-white">{stat.value}</p>
                </div>
              ))}
            </div>
            <div className="p-6">
              <h2 className="text-xl font-semibold text-white">Kurs yakunida nimalar qilasiz?</h2>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-300">
                <li>• Python bilan toza backend mantiq yozasiz.</li>
                <li>• SQL va PostgreSQLda real schema, query va transaction ishlatasiz.</li>
                <li>• Django admin, auth, model va migrationlarni tushunasiz.</li>
                <li>• DRF orqali auth, permission, pagination va testli REST API qurasiz.</li>
              </ul>
            </div>
          </GlassCard>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <SectionHeading
          eyebrow="Yo'l xaritasi"
          title="5 oy Python va database, 3 oy Django va DRF"
          description="Har oy nazariya, amaliy kod, natija va uy vazifasi bilan mayda bo'laklarga ajratilgan."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {backendCurriculum.phases.map((phase) => (
            <GlassCard key={phase.id}>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
                  {phase.period}
                </span>
                <span className="text-sm text-slate-400">Oylar: {phase.months.join(", ")}</span>
              </div>
              <h3 className="mt-5 text-2xl font-semibold text-white">{phase.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{phase.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {phase.stack.map((item) => (
                  <span key={item} className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200">
                    {item}
                  </span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-10 lg:grid-cols-[280px_1fr]">
        <aside className="lg:sticky lg:top-8 lg:h-fit">
          <nav className="rounded-3xl border border-white/15 bg-white/[0.05] p-5 backdrop-blur-xl" aria-label="Kurs mundarijasi">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">Mundarija</p>
            <ol className="mt-5 space-y-2">
              {backendCurriculum.months.map((month) => (
                <li key={month.slug}>
                  <a
                    href={`#${month.slug}`}
                    className="block rounded-2xl px-3 py-3 text-sm text-slate-300 transition hover:bg-cyan-400/10 hover:text-cyan-100"
                  >
                    <span className="text-cyan-300">{month.number}-oy.</span> {month.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="space-y-10">
          {backendCurriculum.months.map((month) => (
            <MonthSection key={month.slug} month={month} />
          ))}
        </div>
      </section>
    </main>
  );
}

function MonthSection({ month }: { month: CurriculumMonth }) {
  return (
    <article id={month.slug} className="scroll-mt-8 rounded-[2rem] border border-white/15 bg-white/[0.04] p-6 shadow-2xl shadow-slate-950/40 md:p-8">
      <div className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">{month.number}-oy</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">{month.title}</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">{month.summary}</p>
        </div>
        <span className="w-fit rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs text-slate-300">
          {month.topics.length} mavzu
        </span>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <InfoPanel title="Oy maqsadi" text={month.goal} />
        <InfoPanel title="Oy yakuniy ishi" text={month.deliverable} />
      </div>

      <div className="mt-8 space-y-6">
        {month.topics.map((topic, index) => (
          <TopicSection key={topic.title} topic={topic} index={index + 1} />
        ))}
      </div>
    </article>
  );
}

function InfoPanel({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-950/40 p-5">
      <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-300">{text}</p>
    </div>
  );
}

function TopicSection({ topic, index }: { topic: CurriculumTopic; index: number }) {
  return (
    <section className="rounded-3xl border border-white/10 bg-slate-900/45 p-5">
      <div className="flex items-start gap-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cyan-300/30 bg-cyan-400/10 text-sm font-semibold text-cyan-100">
          {index}
        </span>
        <div>
          <h3 className="text-xl font-semibold text-white">{topic.title}</h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">{topic.explanation}</p>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <h4 className="text-sm font-semibold text-cyan-200">Mayda qadamlar</h4>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
            {topic.steps.map((step) => (
              <li key={step} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 rounded-2xl bg-cyan-400/10 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">Uy vazifasi</p>
            <p className="mt-2 text-sm leading-6 text-slate-200">{topic.practice}</p>
          </div>
        </div>

        <div className="space-y-4">
          {topic.examples.map((example) => (
            <CodeExampleCard key={example.title} example={example} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CodeExampleCard({ example }: { example: CurriculumCodeExample }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/80">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <h4 className="text-sm font-semibold text-white">{example.title}</h4>
        <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-slate-300">
          {example.language}
        </span>
      </div>
      <pre className="overflow-x-auto p-4 text-sm leading-6 text-cyan-50">
        <code>{example.code}</code>
      </pre>
      <div className="border-t border-white/10 bg-white/[0.03] p-4 text-sm leading-7 text-slate-300">
        <p>{example.explanation}</p>
        {example.result ? <p className="mt-2 text-cyan-200">Natija: {example.result}</p> : null}
      </div>
    </div>
  );
}
