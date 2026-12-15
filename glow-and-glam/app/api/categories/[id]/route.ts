import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

const schema = z.object({ name: z.string().min(2).optional(), slug: z.string().regex(/^[a-z0-9-]+$/).optional(), description: z.string().max(500).nullable().optional(), image: z.string().url().nullable().optional(), active: z.boolean().optional() });

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try { await requireAdmin(); const { id } = await context.params; const body = schema.parse(await request.json()); return NextResponse.json(await prisma.category.update({ where: { id }, data: body })); }
  catch (error) { return NextResponse.json({ error: error instanceof z.ZodError ? "Invalid category data." : "Unauthorized or category not found." }, { status: 403 }); }
}

export async function DELETE(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try { await requireAdmin(); const { id } = await context.params; await prisma.category.update({ where: { id }, data: { active: false } }); return NextResponse.json({ success: true }); }
  catch { return NextResponse.json({ error: "Unauthorized or category not found." }, { status: 403 }); }
}
