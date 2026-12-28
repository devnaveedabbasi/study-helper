import { loginInput } from "@/shared/inputs";
import { startSession } from "@/server/auth/session";
import { hit } from "@/server/http/rate-limit";
import { clientIp, publicRoute } from "@/server/http/route";
import { login } from "@/server/services/account";

export const POST = publicRoute({ body: loginInput }, async ({ body, request }) => {
  await hit("login", `ip:${clientIp(request)}`);
  await hit("login", `email:${body.email}`);
  const user = await login(body);
  return user && startSession(user);
});
