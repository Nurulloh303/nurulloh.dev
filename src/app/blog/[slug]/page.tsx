import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { marked } from "marked";

import { blogPosts } from "@/lib/seed-data";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((entry) => entry.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((entry) => entry.slug === slug);

  if (!post) notFound();

  const html = await marked.parse(post.content);

  return (
    <main className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="text-4xl font-semibold text-white">{post.title}</h1>
      <p className="mt-3 text-slate-300">{post.excerpt}</p>
      <article className="prose prose-invert mt-10" dangerouslySetInnerHTML={{ __html: html }} />
    </main>
  );
}
