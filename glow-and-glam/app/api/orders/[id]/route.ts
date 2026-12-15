import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession, requireAdmin } from "@/lib/auth";

export async function GET(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  const order = await prisma.order.findFirst({ where: { id, ...(session.role === "CUSTOMER" ? { userId: session.sub } : {}) }, include: { items: true, payments: true } });
  if (!order) return NextResponse.json({ error: "Order not found." }, { status: 404 });
  return NextResponse.json(order);
}

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    await requireAdmin();
    const { id } = await context.params;
    const body = await request.json();
    const allowed = ["PENDING", "PAID", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED", "REFUNDED"] as const;
    if (!allowed.includes(body.status)) return NextResponse.json({ error: "Invalid order status." }, { status: 400 });
    const order = await prisma.$transaction(async (tx) => {
      const updated = await tx.order.update({ where: { id }, data: { status: body.status } });
      if (body.status === "DELIVERED" || body.status === "PAID") {
        const items = await tx.orderItem.findMany({ where: { orderId: id } });
        for (const item of items) {
          await tx.product.update({ where: { id: item.productId }, data: { stock: { decrement: item.quantity } } });
          await tx.inventoryTransaction.create({ data: { productId: item.productId, type: "SALE", quantity: -item.quantity, note: `Order ${updated.number}` } });
        }
      }
      return updated;
    });
    return NextResponse.json(order);
  } catch {
    return NextResponse.json({ error: "Could not update order." }, { status: 403 });
  }
}
