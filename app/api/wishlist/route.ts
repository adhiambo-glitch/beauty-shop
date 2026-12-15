import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  const items = await prisma.wishlist.findMany({ where: { userId: session.sub }, include: { product: { include: { images: true } } } });
  return NextResponse.json(items);
}

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  try {
    const { productId } = z.object({ productId: z.string() }).parse(await request.json());
    const item = await prisma.wishlist.upsert({ where: { userId_productId: { userId: session.sub, productId } }, update: {}, create: { userId: session.sub, productId } });
    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof z.ZodError ? "Invalid product." : "Could not update wishlist." }, { status: 400 });
  }
}
