import { route } from "@/server/http/route";
import { openNextLesson } from "@/server/services/lessons";

export const POST = route({}, ({ user, params }) => openNextLesson(user.id, params.bookId, params.number));
