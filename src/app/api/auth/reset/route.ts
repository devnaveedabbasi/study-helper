import { resetInput } from "@/shared/inputs";
import { startSession } from "@/server/auth/session";
import { hit } from "@/server/http/rate-limit";
import { clientIp, publicRoute } from "@/server/http/route";
import { resetPassword } from "@/server/services/account";

export const POST = publicRoute({ body: resetInput }, async ({ body, request }) => {
  await hit("login", `ip:${clientIp(request)}`);
  await hit("login", `email:${body.email}`);
  return startSession(await resetPassword(body));
});
