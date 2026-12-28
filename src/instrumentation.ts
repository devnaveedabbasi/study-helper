/** Connects to the database when the server starts, so the first visitor does not wait for it. */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { connectDb } = await import("./server/db/connect");
  connectDb().catch((error: Error) => console.error("[db]", error.name));
}
