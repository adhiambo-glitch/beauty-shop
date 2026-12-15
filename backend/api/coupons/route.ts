import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const code = new URL(request.url).searchParams.get("code")?.trim().toUpperCase();
  const subtotal = Number(new URL(request.url).searchParams.get("subtotal") || 0);
  if (!code) return NextResponse.json({ error: "Coupon code is required." }, { status: 400 });
  const coupon = await prisma.coupon.findUnique({ where: { code } });
  if (!coupon || !coupon.active || (coupon.expiresAt && coupon.expiresAt < new Date()) || (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) || subtotal < coupon.minimum) return NextResponse.json({ valid: false, error: "Coupon is invalid or no longer available." }, { status: 400 });
  const discount = coupon.type === "PERCENT" ? Math.round(subtotal * coupon.value / 100) : coupon.value;
  return NextResponse.json({ valid: true, code: coupon.code, discount: Math.min(discount, subtotal) });
}

export async function POST(request: NextRequest) {
  try {
    await requireAdmin();
    const body = z.object({ code: z.string().min(3).max(30), type: z.enum(["PERCENT", "FIXED"]), value: z.number().int().positive(), minimum: z.number().int().nonnegative().default(0), usageLimit: z.number().int().positive().nullable().optional(), expiresAt: z.string().datetime().nullable().optional(), active: z.boolean().optional() }).parse(await request.json());
    const coupon = await prisma.coupon.create({ data: { code: body.code.toUpperCase(), type: body.type, value: body.value, minimum: body.minimum, usageLimit: body.usageLimit, expiresAt: body.expiresAt ? new Date(body.expiresAt) : null, active: body.active } });
    return NextResponse.json(coupon, { status: 201 });
  } catch (error) { return NextResponse.json({ error: error instanceof z.ZodError ? "Invalid coupon data." : "Unauthorized." }, { status: 403 }); }
}
