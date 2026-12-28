import { reviewInput } from "@/shared/inputs";
import { route } from "@/server/http/route";
import { answerReview } from "@/server/services/study";

export const POST = route({ body: reviewInput }, ({ user, params, body }) => answerReview(user, params.id, body.knew));
