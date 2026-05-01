import "server-only";
import twilio, { type Twilio } from "twilio";

let _client: Twilio | null = null;

function client(): Twilio | null {
  if (_client) return _client;
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const auth = process.env.TWILIO_AUTH_TOKEN;
  if (!sid || !auth) return null;
  _client = twilio(sid, auth);
  return _client;
}

export async function sendOwnerSms(body: string): Promise<{ ok: boolean; reason?: string }> {
  const c = client();
  const from = process.env.TWILIO_FROM_NUMBER;
  const to = process.env.TWILIO_DAD_NUMBER;
  if (!c || !from || !to) {
    console.warn("[twilio] missing env, skipping SMS");
    return { ok: false, reason: "missing-env" };
  }
  try {
    await c.messages.create({ body, from, to });
    return { ok: true };
  } catch (err) {
    console.error("[twilio] send failed", err);
    return { ok: false, reason: "send-failed" };
  }
}
