import { lessonPatchInput } from "@/shared/inputs";
import { route } from "@/server/http/route";
import { getLesson, updateLesson } from "@/server/services/lessons";

export const GET = route({}, ({ user, params }) => getLesson(user.id, params.bookId, params.number));
export const PATCH = route({ body: lessonPatchInput }, ({ user, params, body }) => updateLesson(user.id, params.bookId, params.number, body));
