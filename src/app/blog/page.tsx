import Link from "next/link";

import { SectionHeading } from "@/components/ui/section-heading";
import { blogPosts } from "@/lib/seed-data";

export default function BlogPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading eyebrow="Blog" title="Engineering articles" description="Categories, tags, search and SEO-ready article templates." />

      <div className="mt-10 space-y-4">
        {blogPosts.map((item) => (
          <article key={item.id} className="rounded-3xl border border-white/15 bg-white/[0.04] p-6">
            <h2 className="text-xl font-semibold text-white">{item.title}</h2>
            <p className="mt-2 text-sm text-slate-300">{item.excerpt}</p>
            <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
              <span>{item.readingMinutes} min read</span>
              <Link href={`/blog/${item.slug}`} className="text-cyan-300">
                Read more
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
