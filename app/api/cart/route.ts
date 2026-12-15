import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const session = await getSession();
  const sessionId = request.cookies.get("cart")?.value;
  try {
    const cart = await prisma.cart.findFirst({ where: session?.sub ? { userId: session.sub } : { sessionId }, include: { items: { include: { product: { include: { images: true } } } } } });
    return NextResponse.json(cart?.items ?? []);
  } catch {
    return NextResponse.json([], { status: 200 });
  }
}

const itemSchema = z.object({ productId: z.string(), quantity: z.number().int().positive().max(99), variantId: z.string().optional() });

export async function POST(request: NextRequest) {
  const body = itemSchema.parse(await request.json());
  const session = await getSession();
  let sessionId = request.cookies.get("cart")?.value;
  if (!sessionId) sessionId = crypto.randomUUID();

  try {
    const cart = await prisma.cart.upsert({
      where: session?.sub ? { id: (await prisma.cart.findFirst({ where: { userId: session.sub }, select: { id: true } }))?.id || "new-cart" } : { sessionId },
      update: {},
      create: { userId: session?.sub, sessionId: session?.sub ? undefined : sessionId }
    });
    await prisma.cartItem.upsert({ where: { cartId_productId_variantId: { cartId: cart.id, productId: body.productId, variantId: body.variantId ?? null } }, update: { quantity: { increment: body.quantity } }, create: { cartId: cart.id, productId: body.productId, variantId: body.variantId, quantity: body.quantity } });
    const response = NextResponse.json({ success: true });
    if (!session?.sub) response.cookies.set("cart", sessionId, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 2592000 });
    return response;
  } catch (error) {
    return NextResponse.json({ error: "Could not update cart." }, { status: 400 });
  }
}
