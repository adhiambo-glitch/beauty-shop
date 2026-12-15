import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || undefined;
  const search = searchParams.get("search") || undefined;
  const page = Math.max(1, Number(searchParams.get("page") || 1));
  const pageSize = 12;
  try {
    const where = {
      active: true,
      ...(category ? { category: { slug: category } } : {}),
      ...(search ? { OR: [{ name: { contains: search, mode: "insensitive" as const } }, { description: { contains: search, mode: "insensitive" as const } }] } : {})
    };
    const [items, total] = await prisma.$transaction([
      prisma.product.findMany({ where, include: { category: true, images: { orderBy: { sort: "asc" } } }, skip: (page - 1) * pageSize, take: pageSize, orderBy: { createdAt: "desc" } }),
      prisma.product.count({ where })
    ]);
    return NextResponse.json({ items, page, pageSize, total, pages: Math.ceil(total / pageSize) });
  } catch {
    return NextResponse.json({ items: [], page: 1, pageSize, total: 0, pages: 0, error: "Database unavailable" });
  }
}

const productSchema = z.object({ name: z.string().min(2), slug: z.string().min(2), description: z.string().min(10), price: z.number().int().positive(), categoryId: z.string(), stock: z.number().int().nonnegative(), compareAt: z.number().int().positive().optional(), featured: z.boolean().optional(), bestseller: z.boolean().optional(), active: z.boolean().optional() });

export async function POST(request: NextRequest) {
  try {
    await requireAdmin();
    const body = productSchema.parse(await request.json());
    const product = await prisma.product.create({ data: body });
    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof z.ZodError ? "Invalid product data." : "Unauthorized or database unavailable." }, { status: 400 });
  }
}
