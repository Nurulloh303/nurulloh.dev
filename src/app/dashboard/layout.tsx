import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { authOptions } from "@/lib/auth";

const nav = [
  ["Overview", "/dashboard"],
  ["Projects", "/dashboard/projects"],
  ["Blog", "/dashboard/blog"],
  ["Skills", "/dashboard/skills"],
  ["Services", "/dashboard/services"],
  ["Testimonials", "/dashboard/testimonials"],
  ["Experience", "/dashboard/experience"],
  ["Analytics", "/dashboard/analytics"],
  ["SEO", "/dashboard/seo"],
  ["Media", "/dashboard/media"],
];

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!session?.user) redirect("/auth/signin?callbackUrl=/dashboard");

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-6 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[260px_1fr]">
        <aside className="rounded-3xl border border-white/10 bg-white/[0.03] p-4">
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-cyan-200">NUR Dashboard</p>
          <nav className="space-y-2">
            {nav.map(([label, href]) => (
              <Link key={href} href={href} className="block rounded-xl border border-white/10 px-3 py-2 text-sm text-slate-200 hover:border-cyan-300/40 hover:text-cyan-100">
                {label}
              </Link>
            ))}
          </nav>
        </aside>

        <main>{children}</main>
      </div>
    </div>
  );
}
