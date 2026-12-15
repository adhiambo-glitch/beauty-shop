import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession, requireAdmin } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const productId = new URL(request.url).searchParams.get("productId");
  const reviews = await prisma.review.findMany({ where: { approved: true, ...(productId ? { productId } : {}) }, include: { user: { select: { name: true } } }, orderBy: { createdAt: "desc" } });
  return NextResponse.json(reviews);
}

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  try {
    const body = z.object({ productId: z.string(), rating: z.number().int().min(1).max(5), title: z.string().max(100).optional(), comment: z.string().min(5).max(1000) }).parse(await request.json());
    const review = await prisma.review.upsert({ where: { userId_productId: { userId: session.sub, productId: body.productId } }, update: { rating: body.rating, title: body.title, comment: body.comment, approved: false }, create: { userId: session.sub, productId: body.productId, rating: body.rating, title: body.title, comment: body.comment } });
    return NextResponse.json(review, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof z.ZodError ? "Invalid review data." : "Could not submit review." }, { status: 400 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    await requireAdmin();
    const body = z.object({ id: z.string(), approved: z.boolean() }).parse(await request.json());
    return NextResponse.json(await prisma.review.update({ where: { id: body.id }, data: { approved: body.approved } }));
  } catch { return NextResponse.json({ error: "Unauthorized or invalid review." }, { status: 403 }); }
}
