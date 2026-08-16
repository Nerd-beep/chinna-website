import { requireAdmin } from "@/lib/admin-guard";
import { listSubscribers } from "@/lib/subscribers";
import { NextResponse } from "next/server";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  const subscribers = (await listSubscribers()).filter((s) => s.status === "active");
  const csv = ["email,status,createdAt", ...subscribers.map((s) => `${s.email},${s.status},${s.createdAt}`)].join("\n");
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": "attachment; filename=subscribers.csv",
    },
  });
}
