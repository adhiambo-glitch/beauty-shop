import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const { email } = z.object({ email: z.string().email() }).parse(await request.json());
    await prisma.newsletterSubscriber.upsert({ where: { email: email.toLowerCase() }, update: {}, create: { email: email.toLowerCase() } });
    return NextResponse.json({ success: true, message: "Welcome to the Gloss Letter." });
  } catch {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
}
