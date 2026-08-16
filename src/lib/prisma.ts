import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createClient() {
  return new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
}

function getClient() {
  const existing = globalForPrisma.prisma;
  if (existing?.newsletter && existing.subscriber) {
    return existing;
  }
  const client = createClient();
  globalForPrisma.prisma = client;
  return client;
}

export const prisma = getClient();
