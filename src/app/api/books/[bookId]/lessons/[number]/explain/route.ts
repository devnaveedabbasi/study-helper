import { explainInput } from "@/shared/inputs";
import { route } from "@/server/http/route";
import { checkExplanation } from "@/server/services/lessons";

export const maxDuration = 150;

export const POST = route({ body: explainInput }, ({ user, params, body }) => checkExplanation(user, params.bookId, params.number, body.answer));
