import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

const checkoutSchema = z.object({
  fullName: z.string().min(2), email: z.string().email(), phone: z.string().min(9), county: z.string().min(2), town: z.string().min(2), address: z.string().min(5), instructions: z.string().optional(), paymentMethod: z.enum(["MPESA", "CARD", "COD"]), items: z.array(z.object({ productId: z.string(), quantity: z.number().int().positive(), variantId: z.string().optional() })).min(1)
});

export async function POST(request: NextRequest) {
  try {
    const body = checkoutSchema.parse(await request.json());
    const session = await getSession();
    const order = await prisma.$transaction(async (tx) => {
      const products = await tx.product.findMany({ where: { id: { in: body.items.map((item) => item.productId) }, active: true } });
      if (products.length !== body.items.length) throw new Error("One or more products are unavailable.");
      let subtotal = 0;
      const orderItems = body.items.map((item) => {
        const product = products.find((candidate) => candidate.id === item.productId)!;
        if (product.stock < item.quantity) throw new Error(`Only ${product.stock} units of ${product.name} are available.`);
        subtotal += product.price * item.quantity;
        return { productId: product.id, name: product.name, price: product.price, quantity: item.quantity, variantId: item.variantId };
      });
      const setting = await tx.storeSetting.findUnique({ where: { id: "store" } });
      const deliveryFee = subtotal >= 5000 ? 0 : setting?.deliveryFee ?? 350;
      const number = `GG-${Date.now().toString().slice(-8)}-${Math.floor(Math.random() * 900 + 100)}`;
      const created = await tx.order.create({ data: { number, userId: session?.sub, status: body.paymentMethod === "COD" ? "PENDING" : "PENDING", subtotal, deliveryFee, discount: 0, total: subtotal + deliveryFee, fullName: body.fullName, email: body.email, phone: body.phone, county: body.county, town: body.town, address: body.address, instructions: body.instructions, items: { create: orderItems }, payments: { create: { method: body.paymentMethod, status: "PENDING", amount: subtotal + deliveryFee, phone: body.phone } } } });
      return created;
    });
    return NextResponse.json({ orderId: order.id, number: order.number, total: order.total }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof z.ZodError ? "Please check checkout details." : error instanceof Error ? error.message : "Order could not be created." }, { status: 400 });
  }
}

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  const orders = await prisma.order.findMany({ where: { userId: session.sub }, include: { items: true, payments: true }, orderBy: { createdAt: "desc" } });
  return NextResponse.json(orders);
}
