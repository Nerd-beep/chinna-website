import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createClient() {
  return new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
}

export function getPrisma() {
  if (!process.env.DATABASE_URL) return null;
  const existing = globalForPrisma.prisma;
  if (existing) return existing;
  const client = createClient();
  globalForPrisma.prisma = client;
  return client;
}

export const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop, _receiver) {
    const client = getPrisma();
    if (!client) {
      throw new Error("DATABASE_URL is not set.");
    }
    const value = Reflect.get(client, prop, client);
    return typeof value === "function" ? value.bind(client) : value;
  },
});

export async function withPrisma<T>(fn: (client: PrismaClient) => Promise<T>, fallback: T): Promise<T> {
  const client = getPrisma();
  if (!client) return fallback;
  try {
    return await fn(client);
  } catch (error) {
    console.error("Database query failed", error);
    return fallback;
  }
}
