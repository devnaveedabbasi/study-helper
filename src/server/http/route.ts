import "server-only";
import type { ZodType } from "zod";
import { requireUser, type SessionUser } from "../auth/session";
import { AppError, badRequest } from "./errors";
import { hit, type LimitName } from "./rate-limit";

type Params = Record<string, string>;
type Input<B, U> = { body: B; user: U; params: Params; request: Request };
type Options<B> = { body?: ZodType<B>; limit?: LimitName };

/** Pages on other websites must not change data with the user's cookie. */
function checkOrigin(request: Request) {
  if (request.method === "GET") return;
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host) throw new AppError(403, "wrong_origin", "This request is not allowed.");
}

async function readBody<B>(request: Request, schema: ZodType<B>): Promise<B> {
  const result = schema.safeParse(await request.json().catch(() => null));
  if (!result.success) throw badRequest(result.error.issues[0].message);
  return result.data;
}

function failure(error: unknown): Response {
  if (error instanceof AppError) {
    const headers = error.retryAfter ? { "Retry-After": String(error.retryAfter) } : undefined;
    return Response.json({ error: { code: error.code, message: error.message } }, { status: error.status, headers });
  }
  console.error("[api]", error instanceof Error ? `${error.name}: ${error.message}` : "unknown error");
  return Response.json({ error: { code: "server_error", message: "Something went wrong. Try again." } }, { status: 500 });
}

function build<B, U>(options: Options<B>, getUser: () => Promise<U>, run: (input: Input<B, U>) => Promise<unknown>) {
  return async (request: Request, context: { params: Promise<Params> }): Promise<Response> => {
    try {
      checkOrigin(request);
      const user = await getUser();
      const id = (user as SessionUser | null)?.id;
      const allowed = id ? hit("api", id) : undefined;
      // Reading changes nothing, so it does not wait for the count. Over the limit, the answer is thrown away.
      if (request.method !== "GET") await allowed;
      const body = (options.body ? await readBody(request, options.body) : undefined) as B;
      if (id && options.limit) await hit(options.limit, id);
      const [data] = await Promise.all([run({ body, user, params: await context.params, request }), allowed]);
      return data instanceof Response ? data : Response.json({ data: data ?? null }, { headers: { "Cache-Control": "no-store" } });
    } catch (error) {
      return failure(error);
    }
  };
}

/** For logged-in users. Checks origin, login, limits and input, and turns errors into one shape. */
export const route = <B = undefined>(options: Options<B>, run: (input: Input<B, SessionUser>) => Promise<unknown>) => build(options, requireUser, run);

/** The same without a login. */
export const publicRoute = <B = undefined>(options: Options<B>, run: (input: Input<B, null>) => Promise<unknown>) => build(options, async () => null, run);

/** The host sets this header. Without a host in front, everyone shares one count. */
export const clientIp = (request: Request) => request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
