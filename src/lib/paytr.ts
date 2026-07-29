import crypto from "crypto";

export function createPaytrToken(params: {
  merchantId: string;
  userIp: string;
  merchantOid: string;
  email: string;
  paymentAmount: number;
  merchantKey: string;
  merchantSalt: string;
  userName?: string;
  userAddress?: string;
  userPhone?: string;
}): string {
  const testMode = process.env.PAYTR_TEST_MODE === "1" ? 1 : 0;
  const fullHashStr = [
    params.merchantId,
    params.userIp,
    params.merchantOid,
    params.email,
    params.paymentAmount,
    "card",
    0,
    0,
    "TL",
    testMode,
    0,
    params.merchantSalt,
  ].join("");

  return crypto
    .createHmac("sha256", params.merchantKey)
    .update(fullHashStr)
    .digest("base64");
}

export function verifyPaytrCallback(
  merchantOid: string,
  status: string,
  totalAmount: string,
  hash: string,
  merchantKey: string,
  merchantSalt: string
): boolean {
  const expected = crypto
    .createHmac("sha256", merchantKey)
    .update(merchantOid + merchantSalt + status + totalAmount)
    .digest("base64");
  return expected === hash;
}
