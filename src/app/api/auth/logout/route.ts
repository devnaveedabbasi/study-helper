import { endSession } from "@/server/auth/session";
import { route } from "@/server/http/route";
import { revokeSessions } from "@/server/services/account";

export const POST = route({}, async ({ user }) => {
  await revokeSessions(user.id);
  await endSession();
});
