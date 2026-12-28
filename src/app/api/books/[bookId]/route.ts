import { route } from "@/server/http/route";
import { deleteBook, getBook } from "@/server/services/books";

export const GET = route({}, ({ user, params }) => getBook(user.id, params.bookId));
export const DELETE = route({}, ({ user, params }) => deleteBook(user.id, params.bookId));
