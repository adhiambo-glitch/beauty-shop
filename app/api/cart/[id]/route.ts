import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    const { quantity } = z.object({ quantity: z.number().int().min(1).max(99) }).parse(await request.json());
    const item = await prisma.cartItem.findUnique({ where: { id }, include: { product: true } });
    if (!item) return NextResponse.json({ error: "Cart item not found." }, { status: 404 });
    if (item.product.stock < quantity) return NextResponse.json({ error: `Only ${item.product.stock} units available.` }, { status: 409 });
    await prisma.cartItem.update({ where: { id }, data: { quantity } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error instanceof z.ZodError ? "Invalid quantity." : "Could not update item." }, { status: 400 });
  }
}

export async function DELETE(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  await prisma.cartItem.deleteMany({ where: { id } });
  return NextResponse.json({ success: true });
}
