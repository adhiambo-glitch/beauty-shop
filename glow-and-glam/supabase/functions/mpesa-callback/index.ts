import { createClient } from "npm:@supabase/supabase-js@2";

Deno.serve(async (req) => {
  try {
    const body = await req.json();
    const callback = body?.Body?.stkCallback;
    if (!callback) return new Response(JSON.stringify({ success: false }), { status: 400 });

    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    if (callback.ResultCode === 0) {
      const items = callback.CallbackMetadata?.Item ?? [];
      const receipt = items.find((item: { Name: string }) => item.Name === "MpesaReceiptNumber")?.Value?.toString() ?? null;
      const { error } = await supabase.rpc("confirm_paid_payment", { p_transaction_reference: callback.CheckoutRequestID, p_receipt: receipt, p_response: body });
      if (error) throw error;
    } else {
      await supabase.from("payments").update({ payment_status: "failed", payment_response: body }).eq("transaction_reference", callback.CheckoutRequestID);
    }
    return new Response(JSON.stringify({ success: true }));
  } catch (error) {
    return new Response(JSON.stringify({ success: false, error: error instanceof Error ? error.message : "Callback processing failed" }), { status: 500 });
  }
});
