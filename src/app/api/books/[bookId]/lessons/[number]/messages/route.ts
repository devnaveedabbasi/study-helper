import { messageInput } from "@/shared/inputs";
import { route } from "@/server/http/route";
import { askTutor, listMessages } from "@/server/services/chat";

export const maxDuration = 150;

export const GET = route({}, ({ user, params }) => listMessages(user.id, params.bookId, params.number));
export const POST = route({ body: messageInput }, async ({ user, params, body }) => {
  const stream = await askTutor(user, params.bookId, params.number, body);
  return new Response(stream, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
});
