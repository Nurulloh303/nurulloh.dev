import { blogPosts, experiences, projects, services, skills, testimonials } from "@/lib/seed-data";
import { prisma } from "@/lib/prisma";
import { readingTime, slugify } from "@/lib/utils";

export type ContentType = "projects" | "posts" | "skills" | "services" | "testimonials" | "experiences";

type ContentItem = { id: string };

const memoryStore: Record<ContentType, ContentItem[]> = {
  projects: [...projects],
  posts: [...blogPosts],
  skills: [...skills],
  services: [...services],
  testimonials: [...testimonials],
  experiences: [...experiences],
};

const prismaModelMap: Record<ContentType, string> = {
  projects: "project",
  posts: "blogPost",
  skills: "skill",
  services: "service",
  testimonials: "testimonial",
  experiences: "experience",
};

const canUseDatabase = Boolean(process.env.DATABASE_URL);

type PrismaModelApi = {
  findMany: (args?: unknown) => Promise<Record<string, unknown>[]>;
  findUnique: (args: unknown) => Promise<Record<string, unknown> | null>;
  create: (args: unknown) => Promise<Record<string, unknown>>;
  update: (args: unknown) => Promise<Record<string, unknown>>;
  delete: (args: unknown) => Promise<Record<string, unknown>>;
};

function getModel(type: ContentType): PrismaModelApi {
  const modelName = prismaModelMap[type];
  return (prisma as unknown as Record<string, PrismaModelApi>)[modelName];
}

function normalize(type: ContentType, payload: Record<string, unknown>) {
  const id = String(payload.id ?? crypto.randomUUID());

  if (type === "projects") {
    const title = String(payload.title ?? "Untitled Project");
    return {
      id,
      title,
      slug: String(payload.slug ?? slugify(title)),
      description: String(payload.description ?? ""),
      url: payload.url ? String(payload.url) : undefined,
      stack: Array.isArray(payload.stack) ? payload.stack.map(String) : [],
      metrics: Array.isArray(payload.metrics) ? payload.metrics.map(String) : [],
      screenshots: Array.isArray(payload.screenshots) ? payload.screenshots.map(String) : [],
      featured: Boolean(payload.featured),
      category: String(payload.category ?? "backend"),
      createdAt: String(payload.createdAt ?? new Date().toISOString()),
    };
  }

  if (type === "posts") {
    const title = String(payload.title ?? "Untitled Post");
    const content = String(payload.content ?? "");
    return {
      id,
      title,
      slug: String(payload.slug ?? slugify(title)),
      excerpt: String(payload.excerpt ?? content.slice(0, 180)),
      content,
      tags: Array.isArray(payload.tags) ? payload.tags.map(String) : [],
      categories: Array.isArray(payload.categories) ? payload.categories.map(String) : [],
      featured: Boolean(payload.featured),
      publishedAt: String(payload.publishedAt ?? new Date().toISOString()),
      readingMinutes: Number(payload.readingMinutes ?? readingTime(content)),
    };
  }

  if (type === "skills") {
    return {
      id,
      name: String(payload.name ?? "Unnamed Skill"),
      level: Number(payload.level ?? 70),
      category: String(payload.category ?? "backend"),
      icon: payload.icon ? String(payload.icon) : undefined,
    };
  }

  if (type === "services") {
    return {
      id,
      title: String(payload.title ?? "Unnamed Service"),
      description: String(payload.description ?? ""),
      bullets: Array.isArray(payload.bullets) ? payload.bullets.map(String) : [],
      icon: String(payload.icon ?? "Server"),
      glow: String(payload.glow ?? "from-cyan-500/35 to-blue-500/20"),
    };
  }

  if (type === "testimonials") {
    return {
      id,
      name: String(payload.name ?? "Anonymous"),
      role: String(payload.role ?? ""),
      company: String(payload.company ?? ""),
      quote: String(payload.quote ?? ""),
      avatar: payload.avatar ? String(payload.avatar) : undefined,
    };
  }

  return {
    id,
    company: String(payload.company ?? ""),
    role: String(payload.role ?? ""),
    period: String(payload.period ?? ""),
    summary: String(payload.summary ?? ""),
    highlights: Array.isArray(payload.highlights) ? payload.highlights.map(String) : [],
    certifications: Array.isArray(payload.certifications) ? payload.certifications.map(String) : [],
  };
}

function prismaData(type: ContentType, payload: Record<string, unknown>) {
  const normalized = normalize(type, payload);
  if (type === "posts") {
    return {
      ...normalized,
      publishedAt: new Date(String(normalized.publishedAt)),
    };
  }

  return normalized;
}

export async function getCollection(type: ContentType) {
  if (!canUseDatabase) return memoryStore[type];
  const model = getModel(type);

  try {
    const data = await model.findMany({ orderBy: { createdAt: "desc" } });
    return data.map((item: Record<string, unknown>) => ({
      ...item,
      createdAt: item.createdAt instanceof Date ? item.createdAt.toISOString() : item.createdAt,
      publishedAt: item.publishedAt instanceof Date ? item.publishedAt.toISOString() : item.publishedAt,
    }));
  } catch {
    return memoryStore[type];
  }
}

export async function getCollectionItem(type: ContentType, id: string) {
  if (!canUseDatabase) return memoryStore[type].find((entry) => String(entry.id) === id) ?? null;
  const model = getModel(type);

  try {
    const item = await model.findUnique({ where: { id } });
    return item ?? null;
  } catch {
    return memoryStore[type].find((entry) => String(entry.id) === id) ?? null;
  }
}

export async function createCollectionItem(type: ContentType, payload: Record<string, unknown>) {
  if (!canUseDatabase) {
    const normalized = normalize(type, payload);
    memoryStore[type].unshift(normalized);
    return { ok: true, data: normalized, warning: "Database unavailable, stored in memory." };
  }
  const model = getModel(type);
  const normalized = normalize(type, payload);

  try {
    const created = await model.create({ data: prismaData(type, payload) });
    return { ok: true, data: created };
  } catch {
    memoryStore[type].unshift(normalized);
    return { ok: true, data: normalized, warning: "Database unavailable, stored in memory." };
  }
}

export async function updateCollectionItem(type: ContentType, id: string, payload: Record<string, unknown>) {
  if (!canUseDatabase) {
    const index = memoryStore[type].findIndex((entry) => String(entry.id) === id);
    if (index === -1) return { ok: false, error: "Item not found" };
    const merged = normalize(type, { ...memoryStore[type][index], ...payload, id });
    memoryStore[type][index] = merged;
    return { ok: true, data: merged, warning: "Database unavailable, updated in memory." };
  }
  const model = getModel(type);

  try {
    const updated = await model.update({ where: { id }, data: prismaData(type, payload) });
    return { ok: true, data: updated };
  } catch {
    const index = memoryStore[type].findIndex((entry) => String(entry.id) === id);
    if (index === -1) return { ok: false, error: "Item not found" };
    const merged = normalize(type, { ...memoryStore[type][index], ...payload, id });
    memoryStore[type][index] = merged;
    return { ok: true, data: merged, warning: "Database unavailable, updated in memory." };
  }
}

export async function deleteCollectionItem(type: ContentType, id: string) {
  if (!canUseDatabase) {
    const next = memoryStore[type].filter((entry) => String(entry.id) !== id);
    if (next.length === memoryStore[type].length) return { ok: false, error: "Item not found" };
    memoryStore[type] = next;
    return { ok: true, warning: "Database unavailable, deleted in memory." };
  }
  const model = getModel(type);

  try {
    await model.delete({ where: { id } });
    return { ok: true };
  } catch {
    const next = memoryStore[type].filter((entry) => String(entry.id) !== id);
    if (next.length === memoryStore[type].length) return { ok: false, error: "Item not found" };
    memoryStore[type] = next;
    return { ok: true, warning: "Database unavailable, deleted in memory." };
  }
}

export async function getDashboardStats() {
  const [allProjects, allPosts, allSkills, allServices, allTestimonials, allExperiences] = await Promise.all([
    getCollection("projects"),
    getCollection("posts"),
    getCollection("skills"),
    getCollection("services"),
    getCollection("testimonials"),
    getCollection("experiences"),
  ]);

  return {
    projects: allProjects.length,
    posts: allPosts.length,
    skills: allSkills.length,
    services: allServices.length,
    testimonials: allTestimonials.length,
    experiences: allExperiences.length,
    traffic: {
      visitorsToday: 1284,
      activeNow: 17,
      avgEngagement: "4m 23s",
      bounceRate: "21%",
      topSources: ["GitHub", "LinkedIn", "Direct", "Awwwards"],
    },
    seo: {
      score: 98,
      indexedPages: 27,
      topKeywords: ["backend architect", "nestjs expert", "system design"],
    },
  };
}
