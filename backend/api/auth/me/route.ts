import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ user: null });
  try {
    const user = await prisma.user.findUnique({ where: { id: session.sub }, select: { id: true, name: true, email: true, phone: true, role: true, suspended: true } });
    if (!user || user.suspended) return NextResponse.json({ user: null });
    return NextResponse.json({ user });
  } catch {
    return NextResponse.json({ user: null });
  }
}
