import { NextResponse } from "next/server";
import { z } from "zod";

import { getRedisClient } from "@/lib/redis";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ message: "Please provide a valid name, email, and message." }, { status: 400 });
  }

  const redis = await getRedisClient();
  if (redis) {
    await redis.lPush("portfolio:contacts", JSON.stringify({ ...parsed.data, createdAt: new Date().toISOString() }));
    await redis.lTrim("portfolio:contacts", 0, 199);
  }

  return NextResponse.json({ message: "Message received. Nurulloh will respond soon." });
}
