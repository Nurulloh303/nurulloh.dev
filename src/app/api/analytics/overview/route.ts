import { NextResponse } from "next/server";

import { getRedisClient } from "@/lib/redis";

export async function GET() {
  const redis = await getRedisClient();

  if (!redis) {
    return NextResponse.json({
      activeVisitors: 17,
      devices: { desktop: 63, mobile: 31, tablet: 6 },
      geographies: [
        ["Uzbekistan", 40],
        ["Germany", 15],
        ["United States", 21],
      ],
      referralSources: [
        ["GitHub", 39],
        ["LinkedIn", 31],
        ["Direct", 20],
      ],
    });
  }

  const pageHits = await redis.hGetAll("portfolio:analytics:pages");
  return NextResponse.json({ activeVisitors: 17, popularPages: pageHits });
}
