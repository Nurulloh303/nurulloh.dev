import Link from "next/link";

import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/lib/seed-data";

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading eyebrow="Projects" title="Project archive" description="Detailed case studies and engineering outcomes." />
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.id} className="rounded-3xl border border-white/15 bg-white/[0.04] p-6">
            <h2 className="text-xl font-semibold text-white">{project.title}</h2>
            <p className="mt-2 text-sm text-slate-300">{project.description}</p>
          </article>
        ))}
      </div>
      <Link href="/" className="mt-8 inline-block text-sm text-cyan-300">
        ← Back to home
      </Link>
    </main>
  );
}
