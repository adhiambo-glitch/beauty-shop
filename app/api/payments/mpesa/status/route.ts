import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const checkoutRequestId = new URL(request.url).searchParams.get("checkoutRequestId");
  if (!checkoutRequestId) return NextResponse.json({ error: "Missing checkout request ID." }, { status: 400 });
  const payment = await prisma.payment.findUnique({ where: { providerRef: checkoutRequestId }, include: { order: true } });
  if (!payment) return NextResponse.json({ status: "PENDING" });
  return NextResponse.json({ status: payment.status, orderId: payment.orderId, orderNumber: payment.order.number });
}
