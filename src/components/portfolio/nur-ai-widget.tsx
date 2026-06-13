"use client";

import { Bot, SendHorizonal, Sparkles, User } from "lucide-react";
import { useState } from "react";

interface Message {
  role: "user" | "assistant";
  text: string;
}

export function NurAiWidget() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hi, I am NUR AI. Ask me about projects, skills, experience, or how to hire Nurulloh.",
    },
  ]);

  const ask = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!value.trim() || loading) return;

    const userText = value.trim();
    setMessages((state) => [...state, { role: "user", text: userText }]);
    setValue("");
    setLoading(true);

    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText, context: "portfolio" }),
      });
      const payload = (await response.json()) as { answer?: string };
      setMessages((state) => [...state, { role: "assistant", text: payload.answer ?? "I can help with portfolio navigation." }]);
    } catch {
      setMessages((state) => [...state, { role: "assistant", text: "NUR AI is temporarily unavailable. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[65]">
      {open ? (
        <div className="mb-3 w-[340px] rounded-3xl border border-white/20 bg-slate-950/92 p-4 shadow-[0_24px_100px_rgba(15,23,42,0.8)] backdrop-blur">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-white">NUR AI</p>
              <p className="text-xs text-cyan-200">Personal portfolio assistant</p>
            </div>
            <Sparkles className="h-4 w-4 text-cyan-200" />
          </div>

          <div className="h-64 space-y-3 overflow-y-auto rounded-2xl border border-white/10 bg-black/30 p-3">
            {messages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3 py-2 text-xs ${
                    message.role === "user" ? "bg-cyan-500/30 text-cyan-50" : "bg-white/10 text-slate-100"
                  }`}
                >
                  <p className="mb-1 inline-flex items-center gap-1 text-[10px] uppercase tracking-wide text-slate-300">
                    {message.role === "user" ? <User className="h-3 w-3" /> : <Bot className="h-3 w-3" />}
                    {message.role}
                  </p>
                  <p className="leading-relaxed">{message.text}</p>
                </div>
              </div>
            ))}
            {loading ? <p className="text-xs text-slate-400">NUR AI is typing...</p> : null}
          </div>

          <form onSubmit={ask} className="mt-3 flex items-center gap-2">
            <input
              value={value}
              onChange={(event) => setValue(event.target.value)}
              className="h-10 w-full rounded-xl border border-white/15 bg-black/25 px-3 text-xs text-white outline-none focus:border-cyan-300"
              placeholder="Ask about projects or experience"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/40 bg-cyan-500/20 text-cyan-100"
              aria-label="Send to NUR AI"
            >
              <SendHorizonal className="h-4 w-4" />
            </button>
          </form>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((state) => !state)}
        className="ml-auto inline-flex h-14 w-14 items-center justify-center rounded-full border border-cyan-300/40 bg-cyan-500/20 text-cyan-100 shadow-[0_0_45px_rgba(56,189,248,0.45)] transition hover:scale-105"
        aria-label="Toggle NUR AI widget"
      >
        <Bot className="h-6 w-6" />
      </button>
    </div>
  );
}
