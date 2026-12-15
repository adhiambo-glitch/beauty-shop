import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/auth";

const schema = z.object({ name: z.string().min(2).max(80), email: z.string().email(), password: z.string().min(8).max(100) });

export async function POST(request: NextRequest) {
  try {
    const body = schema.parse(await request.json());
    const existing = await prisma.user.findUnique({ where: { email: body.email.toLowerCase() } });
    if (existing) return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    const user = await prisma.user.create({ data: { name: body.name, email: body.email.toLowerCase(), passwordHash: await bcrypt.hash(body.password, 12) } });
    await createSession({ id: user.id, email: user.email, role: user.role });
    return NextResponse.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    return NextResponse.json({ error: error instanceof z.ZodError ? "Please check your account details." : "Registration failed." }, { status: 400 });
  }
}
