import "server-only";
import type { Photo } from "@/shared/types";

/** Finds the main photo of a Wikipedia article, only when its license allows reuse. */

const FREE = /^(CC0|Public domain|CC BY(-SA)? \d)/;
const clean = (html = "") => html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#0?39;/g, "'").replace(/\s+/g, " ").trim();

type Page = { title: string; pageimage?: string; imageinfo?: { thumburl: string; descriptionurl: string; mime: string; width: number; extmetadata: Record<string, { value: string }> }[] };

async function query(params: Record<string, string>): Promise<Page | undefined> {
  const url = `https://en.wikipedia.org/w/api.php?${new URLSearchParams({ action: "query", format: "json", formatversion: "2", redirects: "1", ...params })}`;
  const response = await fetch(url, { headers: { "User-Agent": "study-app/1.0" }, signal: AbortSignal.timeout(8000) });
  if (!response.ok) return undefined;
  return ((await response.json()) as { query?: { pages?: Page[] } }).query?.pages?.[0];
}

/** A missing photo never stops a lesson, so every problem returns null. */
export async function findPhoto(title: string): Promise<Photo | null> {
  if (!title.trim()) return null;
  try {
    const article = await query({ titles: title, prop: "pageimages", piprop: "name" });
    if (!article?.pageimage) return null;
    const file = await query({ titles: `File:${article.pageimage}`, prop: "imageinfo", iiprop: "url|size|mime|extmetadata", iiurlwidth: "1280" });
    const info = file?.imageinfo?.[0];
    const license = info?.extmetadata.LicenseShortName?.value ?? "";
    if (!info || info.mime !== "image/jpeg" || info.width < 800 || !FREE.test(license)) return null;
    return {
      // Without the tracking part after "?".
      src: info.thumburl.split("?")[0],
      alt: article.title,
      credit: {
        title: file!.title.replace(/^File:/, ""),
        author: clean(info.extmetadata.Artist?.value).replace(/\S+@\S+/g, "").trim().slice(0, 80) || "Unknown",
        license,
        licenseUrl: info.extmetadata.LicenseUrl?.value ?? info.descriptionurl,
        page: info.descriptionurl,
      },
    };
  } catch {
    return null;
  }
}
