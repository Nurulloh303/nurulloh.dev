import { NextResponse } from "next/server";

import {
  type ContentType,
  deleteCollectionItem,
  getCollectionItem,
  updateCollectionItem,
} from "@/lib/store";

function parseType(type: string): ContentType | null {
  const allowed: ContentType[] = ["projects", "posts", "skills", "services", "testimonials", "experiences"];
  return allowed.includes(type as ContentType) ? (type as ContentType) : null;
}

interface Params {
  params: Promise<{ type: string; id: string }>;
}

export async function GET(_: Request, { params }: Params) {
  const { type, id } = await params;
  const contentType = parseType(type);
  if (!contentType) return NextResponse.json({ error: "Unsupported content type" }, { status: 400 });

  const item = await getCollectionItem(contentType, id);
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json({ data: item });
}

export async function PUT(request: Request, { params }: Params) {
  const { type, id } = await params;
  const contentType = parseType(type);
  if (!contentType) return NextResponse.json({ error: "Unsupported content type" }, { status: 400 });

  const payload = (await request.json()) as Record<string, unknown>;
  const updated = await updateCollectionItem(contentType, id, payload);
  return NextResponse.json(updated, { status: updated.ok ? 200 : 400 });
}

export async function DELETE(_: Request, { params }: Params) {
  const { type, id } = await params;
  const contentType = parseType(type);
  if (!contentType) return NextResponse.json({ error: "Unsupported content type" }, { status: 400 });

  const deleted = await deleteCollectionItem(contentType, id);
  return NextResponse.json(deleted, { status: deleted.ok ? 200 : 400 });
}
