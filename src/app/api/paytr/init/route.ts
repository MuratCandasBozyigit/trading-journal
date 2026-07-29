import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateMerchantOid } from "@/lib/utils";
import crypto from "crypto";

export async function POST(request: Request) {
  try {
    const { amount } = await request.json();
    if (!amount || amount < 1) {
      return NextResponse.json({ error: "Geçersiz tutar" }, { status: 400 });
    }

    const merchantId = process.env.PAYTR_MERCHANT_ID;
    const merchantKey = process.env.PAYTR_MERCHANT_KEY;
    const merchantSalt = process.env.PAYTR_MERCHANT_SALT;

    if (!merchantId || !merchantKey || !merchantSalt) {
      return NextResponse.json({ error: "PayTR yapılandırması eksik. .env.local dosyasını kontrol edin." }, { status: 503 });
    }

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    const merchantOid = generateMerchantOid();
    const paymentAmount = Math.round(amount * 100);
    const testMode = process.env.PAYTR_TEST_MODE === "1" ? "1" : "0";
    const userIp = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "127.0.0.1";
    const email = user?.email ?? "guest@tradingjournal.app";

    await supabase.from("donations").insert({
      user_id: user?.id ?? null,
      amount,
      currency: "TRY",
      status: "pending",
      merchant_oid: merchantOid,
    });

    const hashStr = [
      merchantId, userIp, merchantOid, email,
      paymentAmount, "card", "0", "0", "TL",
      testMode, "0", merchantSalt,
    ].join("");

    const paytrToken = crypto
      .createHmac("sha256", merchantKey)
      .update(hashStr)
      .digest("base64");

    const formData = new URLSearchParams({
      merchant_id: merchantId,
      user_ip: userIp,
      merchant_oid: merchantOid,
      email,
      payment_amount: String(paymentAmount),
      paytr_token: paytrToken,
      user_basket: Buffer.from(JSON.stringify([["Bağış", amount.toFixed(2), 1]])).toString("base64"),
      debug_on: testMode,
      no_installment: "0",
      max_installment: "0",
      user_name: user?.user_metadata?.full_name ?? "Misafir",
      user_address: "Türkiye",
      user_phone: "05000000000",
      merchant_ok_url: `${process.env.NEXT_PUBLIC_APP_URL}/donate/success`,
      merchant_fail_url: `${process.env.NEXT_PUBLIC_APP_URL}/donate/fail`,
      timeout_limit: "30",
      currency: "TL",
      test_mode: testMode,
    });

    const paytrRes = await fetch("https://www.paytr.com/odeme/api/get-token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formData.toString(),
    });

    const paytrData = await paytrRes.json();

    if (paytrData.status === "success") {
      return NextResponse.json({ token: paytrData.token });
    }

    return NextResponse.json({ error: paytrData.reason ?? "PayTR token alınamadı" }, { status: 400 });
  } catch (err) {
    console.error("PayTR init error:", err);
    return NextResponse.json({ error: "Sunucu hatası" }, { status: 500 });
  }
}
