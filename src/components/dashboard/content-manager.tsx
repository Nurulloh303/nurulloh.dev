"use client";

import { Loader2, Plus, RefreshCcw, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

type ContentType = "projects" | "posts" | "skills" | "services" | "testimonials" | "experiences";

interface ContentManagerProps {
  type: ContentType;
  title: string;
  description: string;
  fields: string[];
}

interface GenericItem {
  id: string;
  [key: string]: unknown;
}

export function ContentManager({ type, title, description, fields }: ContentManagerProps) {
  const [items, setItems] = useState<GenericItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [draft, setDraft] = useState<Record<string, string>>(Object.fromEntries(fields.map((field) => [field, ""])));

  const fetchItems = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/dashboard/content/${type}`);
      const payload = (await response.json()) as { data?: GenericItem[] };
      setItems(payload.data ?? []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type]);

  const addItem = async () => {
    setSaving(true);
    try {
      await fetch(`/api/dashboard/content/${type}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      setDraft(Object.fromEntries(fields.map((field) => [field, ""])));
      await fetchItems();
    } finally {
      setSaving(false);
    }
  };

  const removeItem = async (id: string) => {
    await fetch(`/api/dashboard/content/${type}/${id}`, { method: "DELETE" });
    await fetchItems();
  };

  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-white">{title}</h2>
          <p className="mt-1 text-sm text-slate-300">{description}</p>
        </div>
        <button
          type="button"
          onClick={fetchItems}
          className="inline-flex items-center rounded-full border border-white/20 px-3 py-1.5 text-xs text-slate-200"
        >
          <RefreshCcw className="mr-1.5 h-3.5 w-3.5" /> Refresh
        </button>
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/60 p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">Add new</p>
        <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {fields.map((field) => (
            <label key={field} className="text-xs text-slate-300">
              {field}
              <input
                value={draft[field] ?? ""}
                onChange={(event) => setDraft((state) => ({ ...state, [field]: event.target.value }))}
                className="mt-1 w-full rounded-xl border border-white/15 bg-black/25 px-3 py-2 text-xs text-white outline-none focus:border-cyan-300"
              />
            </label>
          ))}
        </div>
        <button
          type="button"
          onClick={addItem}
          disabled={saving}
          className="mt-4 inline-flex items-center rounded-full border border-cyan-300/40 bg-cyan-500/20 px-4 py-2 text-xs font-semibold text-cyan-100 disabled:opacity-60"
        >
          {saving ? <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> : <Plus className="mr-1.5 h-3.5 w-3.5" />} Add Item
        </button>
      </div>

      <div className="mt-6 space-y-3">
        {loading ? (
          <p className="text-sm text-slate-400">Loading...</p>
        ) : items.length ? (
          items.map((item) => (
            <article key={item.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-white">{String(item.title ?? item.name ?? item.company ?? item.id)}</p>
                <p className="text-xs text-slate-400">ID: {item.id}</p>
              </div>
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                className="inline-flex items-center rounded-full border border-rose-300/30 bg-rose-400/10 px-3 py-1.5 text-xs text-rose-100"
              >
                <Trash2 className="mr-1.5 h-3.5 w-3.5" /> Delete
              </button>
            </article>
          ))
        ) : (
          <p className="text-sm text-slate-400">No records yet.</p>
        )}
      </div>
    </section>
  );
}
