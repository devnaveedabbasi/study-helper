import "server-only";

/** An error whose message is safe to show to the user. */
export class AppError extends Error {
  constructor(readonly status: number, readonly code: string, message: string, readonly retryAfter?: number) {
    super(message);
  }
}

export const notFound = (what: string) => new AppError(404, "not_found", `${what} not found.`);
export const badRequest = (message: string) => new AppError(400, "bad_request", message);
export const conflict = (message: string) => new AppError(409, "conflict", message);
export const unauthorized = () => new AppError(401, "unauthorized", "Please log in again.");
