"use client";

import { motion } from "framer-motion";
import { ExternalLink, GitBranch, Star } from "lucide-react";
import { useEffect, useState } from "react";

import { SectionHeading } from "@/components/ui/section-heading";
import type { GitHubSnapshot } from "@/lib/github";

const fallback: GitHubSnapshot = {
  profile: null,
  repos: [],
  starsTotal: 0,
  contributionByWeek: [20, 24, 18, 31, 27, 29, 33, 41, 36, 39, 44, 47],
  languages: {},
};

export function GitHubSection() {
  const [data, setData] = useState<GitHubSnapshot>(fallback);

  useEffect(() => {
    fetch("/api/github")
      .then((response) => response.json())
      .then((payload) => setData(payload))
      .catch(() => setData(fallback));
  }, []);

  const maxContribution = Math.max(...data.contributionByWeek, 1);

  return (
    <section id="github" className="mx-auto mt-28 max-w-7xl px-6">
      <SectionHeading
        eyebrow="GitHub Intelligence"
        title="Live coding activity and engineering momentum"
        description="Repository insights, stars, language profile, and contribution signals powered by GitHub API integration."
      />

      <div className="mt-10 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-xl">
          <h3 className="text-lg font-semibold text-white">Contribution Graph</h3>
          <div className="mt-4 grid grid-cols-12 gap-2">
            {data.contributionByWeek.map((count, index) => (
              <motion.div
                key={`${count}-${index}`}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03 }}
                className="rounded-md"
              >
                <div
                  className="w-full rounded-md bg-gradient-to-t from-cyan-500/30 to-cyan-300"
                  style={{ height: `${24 + (count / maxContribution) * 76}px` }}
                />
              </motion.div>
            ))}
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {data.repos.slice(0, 4).map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-white/10 bg-slate-900/45 p-4 transition hover:border-cyan-300/50"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-semibold text-white">{repo.name}</h4>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </div>
                <p className="mt-2 line-clamp-2 text-xs text-slate-300">{repo.description || "No description"}</p>
                <div className="mt-3 flex gap-3 text-xs text-slate-300">
                  <span className="inline-flex items-center">
                    <Star className="mr-1 h-3.5 w-3.5" /> {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center">
                    <GitBranch className="mr-1 h-3.5 w-3.5" /> {repo.forks_count}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        <aside className="rounded-3xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-xl">
          <h3 className="text-lg font-semibold text-white">Coding Statistics</h3>
          <div className="mt-5 space-y-3 text-sm text-slate-200">
            <p>Total Stars: {data.starsTotal}</p>
            <p>Repositories: {data.repos.length || data.profile?.public_repos || 0}</p>
            <p>Followers: {data.profile?.followers ?? "N/A"}</p>
          </div>

          <div className="mt-6">
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-slate-400">Language Distribution</p>
            <div className="space-y-2">
              {Object.entries(data.languages).map(([language, count]) => (
                <div key={language}>
                  <div className="mb-1 flex items-center justify-between text-xs text-slate-300">
                    <span>{language}</span>
                    <span>{count}</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800">
                    <div className="h-2 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400" style={{ width: `${Math.min(100, count * 12)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
