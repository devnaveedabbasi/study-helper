import { outlineInput } from "@/shared/inputs";
import { route } from "@/server/http/route";
import { saveOutline } from "@/server/services/books";

export const PUT = route({ body: outlineInput }, ({ user, params, body }) => saveOutline(user.id, params.bookId, body.items, body.approve));
