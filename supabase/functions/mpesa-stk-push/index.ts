import { createClient } from "npm:@supabase/supabase-js@2";

const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type" };
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const { order_id, phone } = await req.json();
    if (!/^254\d{9}$/.test(phone)) return new Response(JSON.stringify({ error: "Use a 254XXXXXXXXX phone number." }), { status: 400, headers: cors });

    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data: order, error } = await supabase.from("orders").select("id, order_number, total_amount, payment_status").eq("id", order_id).single();
    if (error || !order || order.payment_status === "paid") return new Response(JSON.stringify({ error: "Order unavailable." }), { status: 404, headers: cors });

    const key = Deno.env.get("MPESA_CONSUMER_KEY")!, secret = Deno.env.get("MPESA_CONSUMER_SECRET")!;
    const environment = Deno.env.get("MPESA_ENVIRONMENT") === "production" ? "https://api.safaricom.co.ke" : "https://sandbox.safaricom.co.ke";
    const tokenResponse = await fetch(`${environment}/oauth/v1/generate?grant_type=client_credentials`, { headers: { Authorization: `Basic ${btoa(`${key}:${secret}`)}` } });
    const token = await tokenResponse.json();
    if (!tokenResponse.ok) throw new Error("M-Pesa token request failed");

    const timestamp = new Date().toISOString().replace(/[-T:.Z]/g, "").slice(0, 14);
    const shortcode = Deno.env.get("MPESA_SHORTCODE")!, passkey = Deno.env.get("MPESA_PASSKEY")!;
    const password = btoa(`${shortcode}${passkey}${timestamp}`);
    const pushResponse = await fetch(`${environment}/mpesa/stkpush/v1/processrequest`, {
      method: "POST", headers: { Authorization: `Bearer ${token.access_token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ BusinessShortCode: shortcode, Password: password, Timestamp: timestamp, TransactionType: "CustomerPayBillOnline", Amount: Math.round(order.total_amount), PartyA: phone, PartyB: shortcode, PhoneNumber: phone, CallBackURL: Deno.env.get("MPESA_CALLBACK_URL"), AccountReference: order.order_number, TransactionDesc: "Glow & Glam order" })
    });
    const push = await pushResponse.json();
    if (!pushResponse.ok) return new Response(JSON.stringify({ error: push.errorMessage || "STK Push failed." }), { status: 502, headers: cors });

    await supabase.from("payments").update({ transaction_reference: push.CheckoutRequestID, payment_response: push }).eq("order_id", order.id).eq("payment_status", "pending");
    return new Response(JSON.stringify({ success: true, checkout_request_id: push.CheckoutRequestID }), { headers: { ...cors, "Content-Type": "application/json" } });
  } catch (error) {
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "M-Pesa request failed." }), { status: 500, headers: cors });
  }
});
