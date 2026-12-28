import { uploadInput } from "@/shared/inputs";
import { route } from "@/server/http/route";
import { signUpload } from "@/server/providers/storage";

export const POST = route({ body: uploadInput, limit: "uploads" }, async ({ user, body }) => signUpload(user.id, body.bytes));
