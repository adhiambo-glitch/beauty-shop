import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  try {
    await requireAdmin();
    const [customers, products, orders, pending, lowStock, recent] = await Promise.all([
      prisma.user.count({ where: { role: "CUSTOMER" } }), prisma.product.count(), prisma.order.count(), prisma.order.count({ where: { status: "PENDING" } }), prisma.product.findMany({ where: { active: true, stock: { lt: 10 } }, take: 10, orderBy: { stock: "asc" } }), prisma.order.findMany({ take: 8, orderBy: { createdAt: "desc" }, include: { payments: true } })
    ]);
    const paid = await prisma.order.aggregate({ _sum: { total: true }, where: { status: { in: ["PAID", "PROCESSING", "SHIPPED", "DELIVERED"] } } });
    return NextResponse.json({ sales: paid._sum.total ?? 0, orders, customers, products, pending, lowStock, recent });
  } catch {
    return NextResponse.json({ error: "Unauthorized or unavailable." }, { status: 403 });
  }
}
