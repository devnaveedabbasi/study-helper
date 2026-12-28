import { route } from "@/server/http/route";
import { getReviewDeck } from "@/server/services/study";

export const GET = route({}, ({ user }) => getReviewDeck(user));
