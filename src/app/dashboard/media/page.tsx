export default function MediaDashboardPage() {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
      <h1 className="text-2xl font-semibold text-white">Media Management</h1>
      <p className="mt-2 text-sm text-slate-300">UploadThing-ready asset library for image and video management.</p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4">
          <p className="text-sm text-slate-200">Image Upload</p>
          <p className="mt-1 text-xs text-slate-400">Use /api/uploadthing endpoint with UploadThing client widgets.</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4">
          <p className="text-sm text-slate-200">Video Upload</p>
          <p className="mt-1 text-xs text-slate-400">Store previews and featured case-study media assets.</p>
        </div>
      </div>
    </section>
  );
}
