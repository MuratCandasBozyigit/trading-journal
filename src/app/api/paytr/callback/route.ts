import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { verifyPaytrCallback } from "@/lib/paytr";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const merchantOid = formData.get("merchant_oid") as string;
    const status = formData.get("status") as string;
    const totalAmount = formData.get("total_amount") as string;
    const hash = formData.get("hash") as string;

    const merchantKey = process.env.PAYTR_MERCHANT_KEY!;
    const merchantSalt = process.env.PAYTR_MERCHANT_SALT!;

    if (!verifyPaytrCallback(merchantOid, status, totalAmount, hash, merchantKey, merchantSalt)) {
      return new NextResponse("PAYTR notification failed: bad hash", { status: 400 });
    }

    const supabase = await createClient();
    await supabase.from("donations").update({
      status: status === "success" ? "success" : "failed",
      paytr_transaction_id: formData.get("payment_id") as string,
    }).eq("merchant_oid", merchantOid);

    return new NextResponse("OK");
  } catch (err) {
    console.error("PayTR callback error:", err);
    return new NextResponse("ERROR", { status: 500 });
  }
}
