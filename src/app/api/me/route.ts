import { saveProfileInput } from "@/shared/inputs";
import { route } from "@/server/http/route";
import { saveProfile } from "@/server/services/account";

export const PATCH = route({ body: saveProfileInput }, ({ user, body }) => saveProfile(user.id, body.profile));
