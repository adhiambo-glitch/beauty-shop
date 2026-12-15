import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  try {
    const product = await prisma.product.findFirst({ where: { OR: [{ id }, { slug: id }], active: true }, include: { category: true, images: { orderBy: { sort: "asc" } }, variants: true, reviews: { where: { approved: true }, include: { user: { select: { name: true } } } } } });
    if (!product) return NextResponse.json({ error: "Product not found." }, { status: 404 });
    return NextResponse.json(product);
  } catch {
    return NextResponse.json({ error: "Product unavailable." }, { status: 500 });
  }
}

const updateSchema = z.object({ name: z.string().min(2).optional(), slug: z.string().min(2).optional(), description: z.string().min(10).optional(), price: z.number().int().positive().optional(), compareAt: z.number().int().positive().nullable().optional(), categoryId: z.string().optional(), stock: z.number().int().nonnegative().optional(), featured: z.boolean().optional(), bestseller: z.boolean().optional(), active: z.boolean().optional() });

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    await requireAdmin();
    const { id } = await context.params;
    const body = updateSchema.parse(await request.json());
    const product = await prisma.product.update({ where: { id }, data: body });
    return NextResponse.json(product);
  } catch (error) {
    return NextResponse.json({ error: error instanceof z.ZodError ? "Invalid product data." : "Unauthorized or product not found." }, { status: 400 });
  }
}

export async function DELETE(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    await requireAdmin();
    const { id } = await context.params;
    await prisma.product.update({ where: { id }, data: { active: false } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Unauthorized or product not found." }, { status: 403 });
  }
}
