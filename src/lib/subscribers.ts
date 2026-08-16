import { prisma, withPrisma } from "@/lib/prisma";
import type { Subscriber } from "@/lib/types";

function mapSubscriber(row: {
  id: string;
  email: string;
  status: string;
  createdAt: Date;
  unsubscribedAt: Date | null;
}): Subscriber {
  return {
    id: row.id,
    email: row.email,
    status: row.status === "unsubscribed" ? "unsubscribed" : "active",
    createdAt: row.createdAt.toISOString(),
    unsubscribedAt: row.unsubscribedAt?.toISOString() || null,
  };
}

export async function addSubscriber(email: string): Promise<Subscriber> {
  const normalized = email.toLowerCase().trim();
  const row = await prisma.subscriber.upsert({
    where: { email: normalized },
    create: { email: normalized, status: "active", unsubscribedAt: null },
    update: { status: "active", unsubscribedAt: null },
  });
  return mapSubscriber(row);
}

export async function listSubscribers(): Promise<Subscriber[]> {
  return withPrisma(async (db) => {
    const rows = await db.subscriber.findMany({
      orderBy: { createdAt: "desc" },
    });
    return rows.map(mapSubscriber);
  }, []);
}

export async function listActiveSubscriberEmails(): Promise<string[]> {
  return withPrisma(async (db) => {
    const rows = await db.subscriber.findMany({
      where: { status: "active" },
      select: { email: true },
    });
    return rows.map((r) => r.email);
  }, []);
}

export async function unsubscribeEmail(email: string) {
  const normalized = email.toLowerCase().trim();
  await prisma.subscriber.updateMany({
    where: { email: normalized },
    data: { status: "unsubscribed", unsubscribedAt: new Date() },
  });
}

export async function countActiveSubscribers() {
  return withPrisma((db) => db.subscriber.count({ where: { status: "active" } }), 0);
}
