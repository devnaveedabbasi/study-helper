/** Returns the video id, or null when the link is not a YouTube video. */
export function youtubeId(link: string): string | null {
  let url: URL;
  try {
    url = new URL(link.trim());
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^(www|m)\./, "");
  const [, first, second] = url.pathname.split("/");
  const id =
    host === "youtu.be" ? first
    : host !== "youtube.com" ? null
    : first === "watch" ? url.searchParams.get("v")
    : ["shorts", "live", "embed"].includes(first) ? second
    : null;
  return id && /^[\w-]{11}$/.test(id) ? id : null;
}
