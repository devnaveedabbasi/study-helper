import "server-only";
import mongoose from "mongoose";
import { env } from "../env";

// Kept on globalThis, so a code reload in development does not open new connections.
const store = globalThis as typeof globalThis & { mongo?: Promise<typeof mongoose> };

export function connectDb() {
  store.mongo ??= mongoose
    .connect(env().MONGODB_URI, {
      dbName: env().MONGODB_DB,
      serverSelectionTimeoutMS: 30_000,
      // On a weak network a new connection sometimes never opens. Give up early and try another, and keep a few open.
      connectTimeoutMS: 5000,
      minPoolSize: 3,
      maxPoolSize: 10,
    })
    .catch((error) => {
      store.mongo = undefined;
      throw error;
    });
  return store.mongo;
}
