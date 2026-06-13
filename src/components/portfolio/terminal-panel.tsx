"use client";

import { Terminal } from "lucide-react";
import { useMemo, useState } from "react";

import { blogPosts, projects, skills, terminalHelp } from "@/lib/seed-data";

const commandMap: Record<string, () => string> = {
  help: () => terminalHelp.join("\n"),
  about: () =>
    "Nurulloh Makhmudaliyev\nBackend Developer | Software Engineer | System Architect\nFocus: scalable APIs, distributed systems, and backend reliability.",
  skills: () => skills.map((skill) => `${skill.name.padEnd(18, " ")} ${skill.level}%`).join("\n"),
  projects: () => projects.map((project) => `- ${project.title}: ${project.description}`).join("\n"),
  experience: () =>
    "2024-Present Lead Backend Engineer\n2022-2024 Senior Software Engineer\n2020-2022 Backend Engineer",
  blog: () => blogPosts.map((post) => `- ${post.title} (${post.readingMinutes} min read)`).join("\n"),
  contact: () => "Email: nurulloh@engineer.dev\nTelegram: @nurulloh\nLinkedIn: /in/nurulloh",
  github: () => "https://github.com/nurullohmakhmudaliyev",
  linkedin: () => "https://linkedin.com/in/nurulloh",
  resume: () => "Downloading resume... /resume.pdf",
};

function runCommand(raw: string) {
  const command = raw.trim().toLowerCase();
  if (!command) return "";
  const action = commandMap[command];
  if (!action) {
    return `Command not found: ${command}\nType 'help' to list available commands.`;
  }

  return action();
}

export function TerminalPanel() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([
    "nuru@portfolio:~$ help",
    terminalHelp.join("\n"),
  ]);

  const prompt = useMemo(() => "nuru@portfolio:~$", []);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const output = runCommand(input);
    const full = [`${prompt} ${input}`, output].filter(Boolean);
    setHistory((prev) => [...prev, ...full]);
    setInput("");
  };

  return (
    <section id="terminal" className="mx-auto mt-28 max-w-7xl px-6">
      <div className="rounded-[2rem] border border-cyan-300/20 bg-black/60 p-5 font-mono shadow-[0_20px_90px_rgba(8,145,178,0.25)] backdrop-blur">
        <div className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-cyan-200">
          <Terminal className="h-4 w-4" /> Interactive Terminal Portfolio
        </div>

        <div className="h-80 overflow-y-auto rounded-2xl border border-white/10 bg-slate-950/80 p-4 text-xs text-emerald-300">
          {history.map((line, idx) => (
            <pre key={`${line}-${idx}`} className="whitespace-pre-wrap leading-relaxed">
              {line}
            </pre>
          ))}
        </div>

        <form onSubmit={onSubmit} className="mt-4 flex items-center gap-2 rounded-xl border border-white/15 bg-black/20 px-3 py-2">
          <span className="text-xs text-cyan-200">{prompt}</span>
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            className="w-full bg-transparent text-xs text-emerald-200 outline-none"
            placeholder="Type command (help, about, projects...)"
          />
        </form>
      </div>
    </section>
  );
}
