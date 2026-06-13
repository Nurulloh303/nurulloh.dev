import { NextResponse } from "next/server";
import { z } from "zod";

import { getRedisClient } from "@/lib/redis";

const schema = z.object({
  event: z.string().min(1),
  page: z.string().min(1),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const redis = await getRedisClient();
  if (redis) {
    await redis.hIncrBy("portfolio:analytics:events", parsed.data.event, 1);
    await redis.hIncrBy("portfolio:analytics:pages", parsed.data.page, 1);
  }

  return NextResponse.json({ ok: true });
}
