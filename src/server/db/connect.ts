import "server-only";
import mongoose from "mongoose";
import { env } from "../env";

// Kept on globalThis, so a code reload in development does not open new connections.
const store = globalThis as typeof globalThis & { mongo?: Promise<typeof mongoose> };

export function connectDb() {
  store.mongo ??= mongoose
    .connect(env().MONGODB_URI, { dbName: env().MONGODB_DB, maxPoolSize: 10, serverSelectionTimeoutMS: 30_000 })
    .catch((error) => {
      store.mongo = undefined;
      throw error;
    });
  return store.mongo;
}
