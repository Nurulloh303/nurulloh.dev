import { NextResponse } from "next/server";

import { type ContentType, createCollectionItem, getCollection } from "@/lib/store";

function parseType(type: string): ContentType | null {
  const allowed: ContentType[] = ["projects", "posts", "skills", "services", "testimonials", "experiences"];
  return allowed.includes(type as ContentType) ? (type as ContentType) : null;
}

interface Params {
  params: Promise<{ type: string }>;
}

function normalizeArrays(payload: Record<string, unknown>) {
  return {
    ...payload,
    stack: typeof payload.stack === "string" ? String(payload.stack).split(",").map((entry) => entry.trim()).filter(Boolean) : payload.stack,
    metrics: typeof payload.metrics === "string" ? String(payload.metrics).split(",").map((entry) => entry.trim()).filter(Boolean) : payload.metrics,
    screenshots: typeof payload.screenshots === "string" ? String(payload.screenshots).split(",").map((entry) => entry.trim()).filter(Boolean) : payload.screenshots,
    tags: typeof payload.tags === "string" ? String(payload.tags).split(",").map((entry) => entry.trim()).filter(Boolean) : payload.tags,
    categories: typeof payload.categories === "string" ? String(payload.categories).split(",").map((entry) => entry.trim()).filter(Boolean) : payload.categories,
    bullets: typeof payload.bullets === "string" ? String(payload.bullets).split(",").map((entry) => entry.trim()).filter(Boolean) : payload.bullets,
    highlights: typeof payload.highlights === "string" ? String(payload.highlights).split(",").map((entry) => entry.trim()).filter(Boolean) : payload.highlights,
    certifications: typeof payload.certifications === "string" ? String(payload.certifications).split(",").map((entry) => entry.trim()).filter(Boolean) : payload.certifications,
  };
}

export async function GET(_: Request, { params }: Params) {
  const { type } = await params;
  const contentType = parseType(type);
  if (!contentType) return NextResponse.json({ error: "Unsupported content type" }, { status: 400 });
  const data = await getCollection(contentType);
  return NextResponse.json({ data });
}

export async function POST(request: Request, { params }: Params) {
  const { type } = await params;
  const contentType = parseType(type);
  if (!contentType) return NextResponse.json({ error: "Unsupported content type" }, { status: 400 });

  const payload = normalizeArrays((await request.json()) as Record<string, unknown>);
  const created = await createCollectionItem(contentType, payload);
  return NextResponse.json(created, { status: created.ok ? 201 : 400 });
}
