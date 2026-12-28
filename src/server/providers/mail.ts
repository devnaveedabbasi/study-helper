import "server-only";
import { env } from "../env";
import { AppError } from "../http/errors";

export async function sendMail(to: string, subject: string, text: string): Promise<void> {
  const { RESEND_URL, RESEND_API_KEY, MAIL_FROM } = env();
  const response = await fetch(`${RESEND_URL}/emails`, {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: MAIL_FROM, to, subject, text }),
    signal: AbortSignal.timeout(10_000),
  }).catch(() => null);
  if (response?.ok) return;
  // Only the status: Resend's own message can contain an email address.
  console.warn(`[mail] failed: ${response?.status ?? "no answer"}${response?.status === 403 ? ". Check MAIL_FROM: the test address reaches only your own email." : ""}`);
  throw new AppError(502, "mail_failed", "We could not send the email. Try again in a minute.");
}
