import { prisma, withPrisma } from "@/lib/prisma";
import type { Newsletter, NewsletterStatus } from "@/lib/types";

type NewsletterRow = {
  id: string;
  subject: string;
  previewText: string;
  content: string;
  status: string;
  scheduledAt: Date | null;
  sentAt: Date | null;
  recipientCount: number;
  deliveredCount: number;
  failedCount: number;
  createdAt: Date;
  updatedAt: Date;
};

export function toNewsletter(row: NewsletterRow): Newsletter {
  return {
    id: row.id,
    subject: row.subject,
    previewText: row.previewText,
    content: row.content,
    status: row.status as NewsletterStatus,
    scheduledAt: row.scheduledAt?.toISOString() || null,
    sentAt: row.sentAt?.toISOString() || null,
    recipientCount: row.recipientCount,
    deliveredCount: row.deliveredCount,
    failedCount: row.failedCount,
    lastError: null,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export async function listNewsletters() {
  return withPrisma(async (db) => {
    const rows = await db.newsletter.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        deliveries: {
          orderBy: { sentAt: "desc" },
          take: 1,
          select: { error: true, status: true },
        },
      },
    });
    return rows.map((row) => {
      const item = toNewsletter(row);
      const latest = row.deliveries[0];
      item.lastError = latest?.status === "failed" ? latest.error : null;
      return item;
    });
  }, []);
}

export async function getNewsletter(id: string) {
  const row = await prisma.newsletter.findUnique({ where: { id } });
  return row ? toNewsletter(row) : null;
}

export async function saveNewsletter(input: {
  id?: string;
  subject: string;
  previewText?: string;
  content?: string;
  status?: NewsletterStatus;
  scheduledAt?: string | null;
}) {
  const data = {
    subject: input.subject.trim() || "Untitled",
    previewText: input.previewText?.trim() || "",
    content: input.content || "",
    status: input.status || "draft",
    scheduledAt: input.scheduledAt ? new Date(input.scheduledAt) : null,
  };

  const row = input.id
    ? await prisma.newsletter.update({ where: { id: input.id }, data })
    : await prisma.newsletter.create({ data });

  return toNewsletter(row);
}

export async function deleteNewsletter(id: string) {
  await prisma.newsletter.delete({ where: { id } });
}

export async function markNewsletterSent(
  id: string,
  stats: { recipientCount: number; deliveredCount: number; failedCount: number }
) {
  const row = await prisma.newsletter.update({
    where: { id },
    data: {
      status: "sent",
      sentAt: new Date(),
      recipientCount: stats.recipientCount,
      deliveredCount: stats.deliveredCount,
      failedCount: stats.failedCount,
    },
  });
  return toNewsletter(row);
}

export async function listDueScheduledNewsletters() {
  return withPrisma(async (db) => {
    const rows = await db.newsletter.findMany({
      where: {
        status: "scheduled",
        scheduledAt: { lte: new Date() },
      },
      orderBy: { scheduledAt: "asc" },
    });
    return rows.map(toNewsletter);
  }, []);
}

export async function countNewsletters() {
  return withPrisma((db) => db.newsletter.count(), 0);
}
