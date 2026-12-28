import { quizInput } from "@/shared/inputs";
import { route } from "@/server/http/route";
import { submitQuiz } from "@/server/services/lessons";

export const POST = route({ body: quizInput }, ({ user, params, body }) => submitQuiz(user, params.bookId, params.number, body.version, body.choices));
