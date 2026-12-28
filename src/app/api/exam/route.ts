import { examInput } from "@/shared/inputs";
import { route } from "@/server/http/route";
import { deleteExam, getExamPlan, saveExam } from "@/server/services/study";

export const GET = route({}, ({ user }) => getExamPlan(user));
export const PUT = route({ body: examInput }, ({ user, body }) => saveExam(user, body.bookId, body.date));
export const DELETE = route({}, async ({ user }) => {
  await deleteExam(user.id);
});
