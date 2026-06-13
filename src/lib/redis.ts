import { createClient } from "redis";

let redisClient: ReturnType<typeof createClient> | null = null;

export async function getRedisClient() {
  if (!process.env.REDIS_URL) return null;

  if (!redisClient) {
    redisClient = createClient({ url: process.env.REDIS_URL });
    redisClient.on("error", () => {
      // silent in cloud env
    });
  }

  if (!redisClient.isOpen) await redisClient.connect();
  return redisClient;
}
