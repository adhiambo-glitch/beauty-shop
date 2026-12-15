import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({ orderId: z.string(), phone: z.string().regex(/^254\d{9}$/) });

export async function POST(request: NextRequest) {
  try {
    const body = schema.parse(await request.json());
    const consumerKey = process.env.MPESA_CONSUMER_KEY;
    const consumerSecret = process.env.MPESA_CONSUMER_SECRET;
    if (!consumerKey || !consumerSecret) return NextResponse.json({ error: "M-Pesa credentials are not configured." }, { status: 503 });

    const environment = process.env.MPESA_ENVIRONMENT === "production" ? "https://api.safaricom.co.ke" : "https://sandbox.safaricom.co.ke";
    const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString("base64");
    const tokenResponse = await fetch(`${environment}/oauth/v1/generate?grant_type=client_credentials`, { headers: { Authorization: `Basic ${auth}` }, cache: "no-store" });
    if (!tokenResponse.ok) throw new Error("Could not obtain M-Pesa access token.");
    const { access_token } = await tokenResponse.json();

    const timestamp = new Date().toISOString().replace(/[-T:.Z]/g, "").slice(0, 14);
    const password = Buffer.from(`${process.env.MPESA_SHORTCODE}${process.env.MPESA_PASSKEY}${timestamp}`).toString("base64");
    const order = await (await import("@/lib/prisma")).prisma.order.findUnique({ where: { id: body.orderId } });
    if (!order) return NextResponse.json({ error: "Order not found." }, { status: 404 });

    const pushResponse = await fetch(`${environment}/mpesa/stkpush/v1/processrequest`, {
      method: "POST",
      headers: { Authorization: `Bearer ${access_token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ BusinessShortCode: process.env.MPESA_SHORTCODE, Password: password, Timestamp: timestamp, TransactionType: "CustomerPayBillOnline", Amount: order.total, PartyA: body.phone, PartyB: process.env.MPESA_SHORTCODE, PhoneNumber: body.phone, CallBackURL: process.env.MPESA_CALLBACK_URL, AccountReference: order.number, TransactionDesc: "Glow & Glam order" })
    });
    const push = await pushResponse.json();
    if (!pushResponse.ok) return NextResponse.json({ error: push.errorMessage || "Could not initiate M-Pesa payment." }, { status: 502 });

    await (await import("@/lib/prisma")).prisma.payment.updateMany({ where: { orderId: order.id, method: "MPESA" }, data: { providerRef: push.CheckoutRequestID } });
    return NextResponse.json({ success: true, checkoutRequestId: push.CheckoutRequestID });
  } catch (error) {
    return NextResponse.json({ error: error instanceof z.ZodError ? "Enter a valid 254 phone number." : "M-Pesa request failed." }, { status: 400 });
  }
}
