import { verifyInput } from "@/shared/inputs";
import { startSession } from "@/server/auth/session";
import { hit } from "@/server/http/rate-limit";
import { clientIp, publicRoute } from "@/server/http/route";
import { verifyEmail } from "@/server/services/account";

export const POST = publicRoute({ body: verifyInput }, async ({ body, request }) => {
  await hit("login", `ip:${clientIp(request)}`);
  await hit("login", `email:${body.email}`);
  return startSession(await verifyEmail(body));
});
