import { NextResponse } from "next/server";
import { unsubscribeEmail } from "@/lib/subscribers";

export async function GET(req: Request) {
  const email = new URL(req.url).searchParams.get("email");
  if (!email) {
    return NextResponse.json({ error: "Missing email." }, { status: 400 });
  }
  await unsubscribeEmail(email);
  return new NextResponse("You've been unsubscribed from Chinna's newsletter.", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
