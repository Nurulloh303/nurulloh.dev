"use client";

import { motion } from "framer-motion";
import { Loader2, Mail, Send } from "lucide-react";
import { useState } from "react";

import { contactProfile } from "@/lib/seed-data";

interface FormState {
  name: string;
  email: string;
  message: string;
}

export function ContactSection() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const payload = (await response.json()) as { message?: string };
      setStatus(payload.message ?? "Your message was sent.");
      if (response.ok) {
        setForm({ name: "", email: "", message: "" });
      }
    } catch {
      setStatus("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="mx-auto mt-28 max-w-7xl px-6 pb-28">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-[2rem] border border-white/15 bg-white/[0.04] p-6 backdrop-blur"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-cyan-200">Contact</p>
          <h3 className="mt-3 text-3xl font-semibold text-white">Let’s build the next generation platform.</h3>
          <p className="mt-3 text-sm text-slate-300">
            Available for backend leadership, architecture consulting, and high-impact engineering partnerships.
          </p>

          <div className="mt-6 space-y-3 text-sm text-slate-200">
            <a href={`mailto:${contactProfile.email}`} className="block">
              Email: {contactProfile.email}
            </a>
            <a href={contactProfile.telegram} target="_blank" rel="noreferrer" className="block">
              Telegram
            </a>
            <a href={contactProfile.linkedin} target="_blank" rel="noreferrer" className="block">
              LinkedIn
            </a>
            <a href={contactProfile.github} target="_blank" rel="noreferrer" className="block">
              GitHub
            </a>
            <p className="inline-flex rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 text-xs uppercase tracking-wider text-emerald-200">
              Availability: {contactProfile.availability}
            </p>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
            <iframe
              title="Nurulloh location"
              className="h-52 w-full"
              loading="lazy"
              src="https://www.openstreetmap.org/export/embed.html?bbox=69.1%2C41.2%2C69.4%2C41.4&layer=mapnik"
            />
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          onSubmit={submit}
          className="rounded-[2rem] border border-white/15 bg-slate-900/60 p-6 backdrop-blur"
        >
          <h4 className="text-xl font-semibold text-white">Send a message</h4>
          <div className="mt-5 space-y-4">
            <label className="block text-sm text-slate-300">
              Name
              <input
                className="mt-2 w-full rounded-xl border border-white/15 bg-black/25 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-300"
                value={form.name}
                onChange={(event) => setForm((state) => ({ ...state, name: event.target.value }))}
                required
              />
            </label>

            <label className="block text-sm text-slate-300">
              Email
              <input
                type="email"
                className="mt-2 w-full rounded-xl border border-white/15 bg-black/25 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-300"
                value={form.email}
                onChange={(event) => setForm((state) => ({ ...state, email: event.target.value }))}
                required
              />
            </label>

            <label className="block text-sm text-slate-300">
              Message
              <textarea
                className="mt-2 h-36 w-full rounded-xl border border-white/15 bg-black/25 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-300"
                value={form.message}
                onChange={(event) => setForm((state) => ({ ...state, message: event.target.value }))}
                required
              />
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-6 inline-flex items-center rounded-full border border-cyan-300/50 bg-cyan-500/20 px-5 py-2.5 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-500/30 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
            Send Message
          </button>

          {status ? (
            <p className="mt-4 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-200">
              <Mail className="mr-1.5 h-3.5 w-3.5" /> {status}
            </p>
          ) : null}
        </motion.form>
      </div>
    </section>
  );
}
