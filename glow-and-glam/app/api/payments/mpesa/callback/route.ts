import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const callback = body.Body?.stkCallback;
  if (!callback) return NextResponse.json({ success: false });

  const payment = await prisma.payment.findUnique({ where: { providerRef: callback.CheckoutRequestID } });
  if (!payment) return NextResponse.json({ success: false });

  if (callback.ResultCode === 0) {
    const receipt = callback.CallbackMetadata?.Item?.find((item: { Name: string; Value: unknown }) => item.Name === "MpesaReceiptNumber")?.Value?.toString();
    await prisma.$transaction(async (tx) => {
      await tx.payment.update({ where: { id: payment.id }, data: { status: "PAID", providerRef: receipt || callback.CheckoutRequestID, rawCallback: body } });
      await tx.order.update({ where: { id: payment.orderId }, data: { status: "PAID" } });
      const items = await tx.orderItem.findMany({ where: { orderId: payment.orderId } });
      for (const item of items) {
        await tx.product.update({ where: { id: item.productId }, data: { stock: { decrement: item.quantity } } });
        await tx.inventoryTransaction.create({ data: { productId: item.productId, type: "SALE", quantity: -item.quantity, note: `M-Pesa payment for order ${payment.orderId}` } });
      }
    });
  } else {
    await prisma.payment.update({ where: { id: payment.id }, data: { status: "FAILED", rawCallback: body } });
  }
  return NextResponse.json({ success: true });
}
