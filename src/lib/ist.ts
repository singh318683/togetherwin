export const DEFAULT_TIME_ZONE = "Asia/Kolkata";
export const DEFAULT_RESET_HOUR = 9;

export const TIME_ZONE_OPTIONS = [
  { id: "Asia/Kolkata", label: "Asia/Kolkata (IST)", labelHi: "एशिया/कोलकाता (IST)" },
  { id: "America/New_York", label: "America/New_York (ET)", labelHi: "अमेरिका/न्यूयॉर्क (ET)" },
  { id: "America/Chicago", label: "America/Chicago (CT)", labelHi: "अमेरिका/शिकागो (CT)" },
  { id: "America/Los_Angeles", label: "America/Los_Angeles (PT)", labelHi: "अमेरिका/लॉस एंजेलिस (PT)" },
  { id: "Europe/London", label: "Europe/London (UK)", labelHi: "यूरोप/लंदन (UK)" },
  { id: "Europe/Paris", label: "Europe/Paris (CET)", labelHi: "यूरोप/पेरिस (CET)" },
  { id: "Asia/Dubai", label: "Asia/Dubai (GST)", labelHi: "एशिया/दुबई (GST)" },
  { id: "Asia/Singapore", label: "Asia/Singapore (SGT)", labelHi: "एशिया/सिंगापुर (SGT)" },
  { id: "Australia/Sydney", label: "Australia/Sydney (AET)", labelHi: "ऑस्ट्रेलिया/सिडनी (AET)" },
] as const;

export interface ZoneParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
}

export type IstParts = ZoneParts;

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function isValidTimeZone(timeZone: string | undefined | null): timeZone is string {
  if (!timeZone) return false;
  try {
    new Intl.DateTimeFormat("en-GB", { timeZone }).format(new Date());
    return true;
  } catch {
    return false;
  }
}

export function normalizeResetHour(value: unknown): number {
  const hour = typeof value === "number" ? value : Number(value);
  if (!Number.isInteger(hour) || hour < 0 || hour > 23) return DEFAULT_RESET_HOUR;
  return hour;
}

export function getZoneParts(date: Date = new Date(), timeZone = DEFAULT_TIME_ZONE): ZoneParts {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });

  const parts = formatter.formatToParts(date);
  const read = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value ?? "0");

  return {
    year: read("year"),
    month: read("month"),
    day: read("day"),
    hour: read("hour"),
    minute: read("minute"),
    second: read("second"),
  };
}

export function getIstParts(date: Date = new Date()): IstParts {
  return getZoneParts(date, DEFAULT_TIME_ZONE);
}

function shiftCalendarDay(
  year: number,
  month: number,
  day: number,
  delta: number,
): { year: number; month: number; day: number } {
  const utc = new Date(Date.UTC(year, month - 1, day + delta));
  return {
    year: utc.getUTCFullYear(),
    month: utc.getUTCMonth() + 1,
    day: utc.getUTCDate(),
  };
}

export function formatDayId(year: number, month: number, day: number): string {
  return `${year}-${pad(month)}-${pad(day)}`;
}

export function getChallengeDayId(
  date: Date = new Date(),
  timeZone = DEFAULT_TIME_ZONE,
  resetHour = DEFAULT_RESET_HOUR,
): string {
  const parts = getZoneParts(date, timeZone);
  if (parts.hour < resetHour) {
    const previous = shiftCalendarDay(parts.year, parts.month, parts.day, -1);
    return formatDayId(previous.year, previous.month, previous.day);
  }
  return formatDayId(parts.year, parts.month, parts.day);
}

export function getPreviousDayId(dayId: string): string {
  const [year, month, day] = dayId.split("-").map(Number);
  const previous = shiftCalendarDay(year, month, day, -1);
  return formatDayId(previous.year, previous.month, previous.day);
}

export function recentDayIds(dayId: string, count = 7): string[] {
  const ids: string[] = [];
  let current = dayId;
  for (let index = 0; index < count; index += 1) {
    ids.push(current);
    current = getPreviousDayId(current);
  }
  return ids;
}

export function zoneWallTimeToUtc(
  year: number,
  month: number,
  day: number,
  hour: number,
  timeZone = DEFAULT_TIME_ZONE,
  minute = 0,
  second = 0,
): Date {
  const utcGuess = Date.UTC(year, month - 1, day, hour, minute, second);
  const asZone = getZoneParts(new Date(utcGuess), timeZone);
  const displayed = Date.UTC(
    asZone.year,
    asZone.month - 1,
    asZone.day,
    asZone.hour,
    asZone.minute,
    asZone.second,
  );
  const offset = displayed - utcGuess;
  return new Date(utcGuess - offset);
}

export function istWallTimeToUtc(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute = 0,
  second = 0,
): Date {
  return zoneWallTimeToUtc(year, month, day, hour, DEFAULT_TIME_ZONE, minute, second);
}

export function getNextDropAt(
  date: Date = new Date(),
  timeZone = DEFAULT_TIME_ZONE,
  resetHour = DEFAULT_RESET_HOUR,
): Date {
  const parts = getZoneParts(date, timeZone);
  const dropToday = zoneWallTimeToUtc(parts.year, parts.month, parts.day, resetHour, timeZone);
  if (date.getTime() < dropToday.getTime()) {
    return dropToday;
  }
  const tomorrow = shiftCalendarDay(parts.year, parts.month, parts.day, 1);
  return zoneWallTimeToUtc(tomorrow.year, tomorrow.month, tomorrow.day, resetHour, timeZone);
}

export function getMsUntilNextDrop(
  date: Date = new Date(),
  timeZone = DEFAULT_TIME_ZONE,
  resetHour = DEFAULT_RESET_HOUR,
): number {
  return Math.max(0, getNextDropAt(date, timeZone, resetHour).getTime() - date.getTime());
}

export function formatCountdown(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

function localizeClockText(text: string, locale: string): string {
  if (!locale.startsWith("hi")) return text;
  return text.replace(/\bAM\b/gi, "पूर्वाह्न").replace(/\bPM\b/gi, "अपराह्न");
}

export function formatZoneClock(
  date: Date = new Date(),
  timeZone = DEFAULT_TIME_ZONE,
  locale = "en-IN",
): string {
  return localizeClockText(
    new Intl.DateTimeFormat(locale, {
      timeZone,
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(date),
    locale,
  );
}

export function formatIstClock(date: Date = new Date()): string {
  return formatZoneClock(date, DEFAULT_TIME_ZONE);
}

export function formatResetLabel(
  resetHour = DEFAULT_RESET_HOUR,
  timeZone = DEFAULT_TIME_ZONE,
  locale = "en-IN",
): string {
  const stamp = zoneWallTimeToUtc(2026, 1, 15, resetHour, timeZone);
  return localizeClockText(
    new Intl.DateTimeFormat(locale, {
      timeZone,
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(stamp),
    locale,
  );
}

export function formatZoneDateLabel(
  dayId: string,
  timeZone = DEFAULT_TIME_ZONE,
  locale = "en-IN",
): string {
  const [year, month, day] = dayId.split("-").map(Number);
  const utc = zoneWallTimeToUtc(year, month, day, 12, timeZone);
  return new Intl.DateTimeFormat(locale, {
    timeZone,
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(utc);
}

export function formatIstDateLabel(dayId: string): string {
  return formatZoneDateLabel(dayId, DEFAULT_TIME_ZONE);
}

export function timeZoneShortLabel(timeZone: string, locale: "en" | "hi" = "en"): string {
  const match = TIME_ZONE_OPTIONS.find((item) => item.id === timeZone);
  if (!match) return timeZone;
  return locale === "hi" ? match.labelHi : match.label;
}

export function getJustAfterNextDrop(
  date: Date = new Date(),
  timeZone = DEFAULT_TIME_ZONE,
  resetHour = DEFAULT_RESET_HOUR,
): Date {
  return new Date(getNextDropAt(date, timeZone, resetHour).getTime() + 1000);
}

export function parseNowIso(nowIso?: string | null): Date {
  if (!nowIso) return new Date();
  const parsed = new Date(nowIso);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}
