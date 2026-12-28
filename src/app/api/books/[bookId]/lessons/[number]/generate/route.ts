import { generateInput } from "@/shared/inputs";
import { route } from "@/server/http/route";
import { generateLesson } from "@/server/services/lessons";

export const maxDuration = 300;

export const POST = route({ body: generateInput }, ({ user, params, body }) => generateLesson(user, params.bookId, params.number, body.have));
