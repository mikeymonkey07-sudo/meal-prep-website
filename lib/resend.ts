import "server-only";
import { Resend } from "resend";

let _client: Resend | null = null;

function client(): Resend | null {
  if (_client) return _client;
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  _client = new Resend(key);
  return _client;
}

export async function sendCustomerEmail(args: {
  to: string;
  subject: string;
  html: string;
  text: string;
}): Promise<{ ok: boolean; reason?: string }> {
  const c = client();
  const from = process.env.RESEND_FROM_EMAIL ?? "orders@goodeats.example";
  if (!c) {
    console.warn("[resend] missing env, skipping email");
    return { ok: false, reason: "missing-env" };
  }
  try {
    await c.emails.send({
      from: `Good Eats <${from}>`,
      to: args.to,
      subject: args.subject,
      html: args.html,
      text: args.text,
      replyTo: from,
    });
    return { ok: true };
  } catch (err) {
    console.error("[resend] send failed", err);
    return { ok: false, reason: "send-failed" };
  }
}
