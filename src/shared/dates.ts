/** Days are plain text like 2026-12-26, always in the user's own time zone. */
export function dayKey(timeZone?: string, date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
}

const toUtc = (key: string) => new Date(`${key}T00:00:00Z`);

export function addDays(key: string, days: number): string {
  const date = toUtc(key);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export const daysBetween = (from: string, to: string) => Math.round((toUtc(to).getTime() - toUtc(from).getTime()) / 86_400_000);

export const formatDay = (key: string, options: Intl.DateTimeFormatOptions) =>
  toUtc(key).toLocaleDateString("en", { ...options, timeZone: "UTC" });
