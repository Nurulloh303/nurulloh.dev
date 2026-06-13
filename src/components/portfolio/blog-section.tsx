"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { SectionHeading } from "@/components/ui/section-heading";
import { blogPosts } from "@/lib/seed-data";

export function BlogSection() {
  return (
    <section id="blog" className="mx-auto mt-28 max-w-7xl px-6">
      <SectionHeading
        eyebrow="Engineering Blog"
        title="Architecture insights and backend field notes"
        description="CMS-ready publication system with categories, tags, reading time, and SEO-first article layouts."
      />

      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {blogPosts.map((post, index) => (
          <motion.article
            key={post.id}
            className="group rounded-3xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: index * 0.06 }}
          >
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-white/20 px-2.5 py-1 text-[11px] text-slate-300">
                  #{tag}
                </span>
              ))}
            </div>
            <h3 className="mt-4 text-xl font-semibold text-white">{post.title}</h3>
            <p className="mt-2 text-sm text-slate-300">{post.excerpt}</p>
            <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
              <span>{post.readingMinutes} min read</span>
              <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
            </div>
            <Link
              href={`/blog/${post.slug}`}
              className="mt-5 inline-flex items-center rounded-full border border-white/15 px-3 py-1.5 text-xs uppercase tracking-[0.2em] text-cyan-100 transition hover:border-cyan-300"
            >
              Read article
            </Link>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
