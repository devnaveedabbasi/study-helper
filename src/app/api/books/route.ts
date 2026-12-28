import { createBookInput } from "@/shared/inputs";
import { route } from "@/server/http/route";
import { createBook, listBooks } from "@/server/services/books";

export const maxDuration = 300;

export const GET = route({}, ({ user }) => listBooks(user.id));
export const POST = route({ body: createBookInput }, ({ user, body }) => createBook(user.id, body));
