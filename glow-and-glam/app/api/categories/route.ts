import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  try {
    const categories = await prisma.category.findMany({ where: { active: true }, orderBy: { name: "asc" }, include: { _count: { select: { products: true } } } });
    return NextResponse.json(categories);
  } catch {
    return NextResponse.json([]);
  }
}

const categorySchema = z.object({ name: z.string().min(2).max(80), slug: z.string().regex(/^[a-z0-9-]+$/), description: z.string().max(500).optional(), image: z.string().url().optional(), active: z.boolean().optional() });

export async function POST(request: NextRequest) {
  try {
    await requireAdmin();
    const body = categorySchema.parse(await request.json());
    const category = await prisma.category.create({ data: body });
    return NextResponse.json(category, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof z.ZodError ? "Invalid category data." : "Unauthorized." }, { status: error instanceof z.ZodError ? 400 : 403 });
  }
}
