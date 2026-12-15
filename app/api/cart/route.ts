import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

async function getOrCreateCart(request: NextRequest) {
  const session = await getSession();
  if (session?.sub) {
    return prisma.cart.upsert({ where: { id: (await prisma.cart.findFirst({ where: { userId: session.sub }, select: { id: true } }))?.id ?? "guest-cart-placeholder" }, update: {}, create: { userId: session.sub } });
  }
  const sessionId = request.cookies.get("cart")?.value ?? crypto.randomUUID();
  const cart = await prisma.cart.upsert({ where: { sessionId }, update: {}, create: { sessionId } });
  return { cart, sessionId };
}

export async function GET(request: NextRequest) {
  const session = await getSession();
  try {
    let cart;
    if (session?.sub) cart = await prisma.cart.findFirst({ where: { userId: session.sub } });
    else {
      const sessionId = request.cookies.get("cart")?.value;
      if (sessionId) cart = await prisma.cart.findUnique({ where: { sessionId } });
    }
    if (!cart) return NextResponse.json([]);
    const items = await prisma.cartItem.findMany({ where: { cartId: cart.id }, include: { product: { include: { images: true, variants: true } } } });
    return NextResponse.json(items);
  } catch {
    return NextResponse.json([]);
  }
}

const itemSchema = z.object({ productId: z.string(), quantity: z.number().int().positive().max(99), variantId: z.string().optional() });

export async function POST(request: NextRequest) {
  try {
    const body = itemSchema.parse(await request.json());
    const product = await prisma.product.findFirst({ where: { id: body.productId, active: true } });
    if (!product) return NextResponse.json({ error: "Product not found." }, { status: 404 });
    if (product.stock < body.quantity) return NextResponse.json({ error: `Only ${product.stock} units available.` }, { status: 409 });

    const result = await getOrCreateCart(request);
    const cart = "cart" in result ? result.cart : result;
    const existing = await prisma.cartItem.findFirst({ where: { cartId: cart.id, productId: body.productId, variantId: body.variantId ?? null } });
    if (existing) await prisma.cartItem.update({ where: { id: existing.id }, data: { quantity: Math.min(existing.quantity + body.quantity, product.stock) } });
    else await prisma.cartItem.create({ data: { cartId: cart.id, productId: body.productId, variantId: body.variantId, quantity: body.quantity } });

    const response = NextResponse.json({ success: true });
    if ("sessionId" in result) response.cookies.set("cart", result.sessionId, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 2592000 });
    return response;
  } catch (error) {
    return NextResponse.json({ error: error instanceof z.ZodError ? "Invalid cart item." : "Could not update cart." }, { status: 400 });
  }
}
