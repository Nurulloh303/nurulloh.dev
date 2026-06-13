export default function SeoDashboardPage() {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
      <h1 className="text-2xl font-semibold text-white">SEO Management</h1>
      <p className="mt-2 text-sm text-slate-300">
        Manage metadata, Open Graph values, Twitter cards, and structured data fields.
      </p>

      <form className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="text-sm text-slate-300">
          Meta Title
          <input className="mt-2 w-full rounded-xl border border-white/15 bg-black/25 px-3 py-2 text-white outline-none" defaultValue="Nurulloh Makhmudaliyev | Backend Developer" />
        </label>
        <label className="text-sm text-slate-300">
          Meta Description
          <input className="mt-2 w-full rounded-xl border border-white/15 bg-black/25 px-3 py-2 text-white outline-none" defaultValue="Premium backend developer portfolio with systems architecture case studies." />
        </label>
        <label className="text-sm text-slate-300 md:col-span-2">
          Open Graph Image URL
          <input className="mt-2 w-full rounded-xl border border-white/15 bg-black/25 px-3 py-2 text-white outline-none" defaultValue="/og-image.png" />
        </label>
      </form>
    </section>
  );
}
