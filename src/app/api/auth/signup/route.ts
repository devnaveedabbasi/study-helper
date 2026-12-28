import { signupInput } from "@/shared/inputs";
import { hit } from "@/server/http/rate-limit";
import { clientIp, publicRoute } from "@/server/http/route";
import { signup } from "@/server/services/account";

export const POST = publicRoute({ body: signupInput }, async ({ body, request }) => {
  await hit("signup", clientIp(request));
  await signup(body);
});
