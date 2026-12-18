import * as copy from "@/lib/copy/es";
import { SITE_LOCALE } from "@/lib/site";

const relative = new Intl.RelativeTimeFormat(SITE_LOCALE, {
  numeric: "always",
});

/** Seconds per unit, largest first; months count as 30 days. */
const UNITS = [
  ["month", 2_592_000],
  ["week", 604_800],
  ["day", 86_400],
  ["hour", 3_600],
  ["minute", 60],
] as const;

/** Relative time for admin timestamps ("hace 3 días"); weeks stop at 4. */
export function formatRelativeDate(date: Date): string {
  const seconds = Math.max(0, (Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return copy.admin.justNow;
  const [unit, size] =
    seconds >= 35 * 86_400
      ? UNITS[0]
      : UNITS.slice(1).find(([, s]) => seconds >= s)!;
  return relative.format(-Math.floor(seconds / size), unit);
}
