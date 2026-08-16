import { prisma, withPrisma } from "@/lib/prisma";
import type { ContactMessage } from "@/lib/types";

function toContactMessage(row: {
  id: string;
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: Date;
}): ContactMessage {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    company: row.company,
    subject: row.subject,
    message: row.message,
    read: row.read,
    createdAt: row.createdAt.toISOString(),
  };
}

export async function createVisitorMessage(input: {
  name: string;
  email: string;
  company?: string;
  subject: string;
  message: string;
}) {
  const row = await prisma.message.create({
    data: {
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      company: input.company?.trim() || "",
      subject: input.subject.trim(),
      message: input.message.trim(),
    },
  });
  return toContactMessage(row);
}

export async function listVisitorMessages() {
  return withPrisma(async (db) => {
    const rows = await db.message.findMany({
      orderBy: { createdAt: "desc" },
    });
    return rows.map(toContactMessage);
  }, []);
}

export async function markVisitorMessageRead(id: string) {
  await prisma.message.update({
    where: { id },
    data: { read: true },
  });
}

export async function countVisitorMessages() {
  return withPrisma((db) => db.message.count(), 0);
}
