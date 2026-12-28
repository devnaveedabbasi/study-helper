import "server-only";
import { v2 as cloudinary } from "cloudinary";
import { randomUUID } from "node:crypto";
import { MAX_PDF_BYTES, PDF_PART_BYTES } from "@/shared/constants";
import { env } from "../env";
import { badRequest } from "../http/errors";

/** Private PDF files in Cloudinary. Nobody can open them without a signed link. */

const TYPE = { resource_type: "raw", type: "authenticated" } as const;

function client() {
  const e = env();
  cloudinary.config({ cloud_name: e.CLOUDINARY_CLOUD_NAME, api_key: e.CLOUDINARY_API_KEY, api_secret: e.CLOUDINARY_API_SECRET, secure: true });
  return cloudinary;
}

const folder = (userId: string) => `study-helper/${userId}/`;

/** The id ends with the number of parts, like "…/uuid-5". */
const partIds = (id: string) => {
  const count = Number(/-p(\d)$/.exec(id)?.[1] ?? 0);
  return count ? Array.from({ length: count }, (_, i) => `${id}/${i}`) : [id];
};

/** The browser sends the parts straight to Cloudinary, each with its own signed fields. */
export function signUpload(userId: string, bytes: number) {
  const e = env();
  const publicId = `${folder(userId)}${randomUUID()}-p${Math.ceil(bytes / PDF_PART_BYTES)}`;
  const timestamp = Math.floor(Date.now() / 1000);
  return {
    url: `https://api.cloudinary.com/v1_1/${e.CLOUDINARY_CLOUD_NAME}/raw/upload`,
    publicId,
    parts: partIds(publicId).map((public_id) => {
      const fields = { public_id, timestamp, type: TYPE.type };
      return { ...fields, api_key: e.CLOUDINARY_API_KEY, signature: client().utils.api_sign_request(fields, e.CLOUDINARY_API_SECRET) };
    }),
  };
}

async function readPart(id: string): Promise<Buffer> {
  const response = await fetch(client().utils.private_download_url(id, "", TYPE), { signal: AbortSignal.timeout(60_000) }).catch(() => null);
  // Cloudinary's own limit keeps every part small, so memory is safe.
  const bytes = response?.ok ? await response.arrayBuffer().catch(() => null) : null;
  if (!bytes) throw badRequest("Upload the file again.");
  return Buffer.from(bytes);
}

/** Joins the parts in order. */
export async function readFile(userId: string, publicId: string): Promise<Uint8Array> {
  if (!publicId.startsWith(folder(userId))) throw badRequest("Upload the file again.");
  const bytes = Buffer.concat(await Promise.all(partIds(publicId).map(readPart)));
  if (bytes.length > MAX_PDF_BYTES) throw badRequest("This file is too big.");
  return new Uint8Array(bytes);
}

export async function deleteFile(publicId: string) {
  await Promise.all(partIds(publicId).map((id) => client().uploader.destroy(id, TYPE)));
}
