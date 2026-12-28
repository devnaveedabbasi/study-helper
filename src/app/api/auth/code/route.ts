import { after } from "next/server";
import { codeInput } from "@/shared/inputs";
import { hit } from "@/server/http/rate-limit";
import { clientIp, publicRoute } from "@/server/http/route";
import { deliverCode } from "@/server/services/email-codes";

/** The answer is the same, and just as fast, whether the account exists or not. */
export const POST = publicRoute({ body: codeInput }, async ({ body, request }) => {
  await hit("login", `ip:${clientIp(request)}`);
  await hit("emails", body.email);
  after(() => deliverCode(body.email, body.purpose).catch(() => console.warn("[mail] a code was not sent")));
});
