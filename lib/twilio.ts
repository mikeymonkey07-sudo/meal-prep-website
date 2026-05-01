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

async function send(
  to: string | undefined,
  body: string,
  who: string,
): Promise<{ ok: boolean; reason?: string }> {
  const c = client();
  const from = process.env.TWILIO_FROM_NUMBER;
  if (!c || !from || !to) {
    console.warn(`[twilio] missing env or recipient, skipping ${who} SMS`);
    return { ok: false, reason: "missing-env" };
  }
  try {
    await c.messages.create({ body, from, to });
    return { ok: true };
  } catch (err) {
    console.error(`[twilio] ${who} send failed`, err);
    return { ok: false, reason: "send-failed" };
  }
}

export function sendOwnerSms(body: string) {
  return send(process.env.TWILIO_DAD_NUMBER, body, "owner");
}

export function sendCustomerSms(toRaw: string, body: string) {
  return send(toRaw.replace(/[^+\d]/g, "") || undefined, body, "customer");
}
