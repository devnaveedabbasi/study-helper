import { route } from "@/server/http/route";
import { getProgress } from "@/server/services/study";

export const GET = route({}, ({ user }) => getProgress(user));
