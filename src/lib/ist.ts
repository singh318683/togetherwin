const IST = "Asia/Kolkata";
const DROP_HOUR = 9;

export interface IstParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
}

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function getIstParts(date: Date = new Date()): IstParts {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: IST,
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

export function getChallengeDayId(date: Date = new Date()): string {
  const parts = getIstParts(date);
  if (parts.hour < DROP_HOUR) {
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

export function istWallTimeToUtc(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute = 0,
  second = 0,
): Date {
  const utcGuess = Date.UTC(year, month - 1, day, hour, minute, second);
  const asIst = getIstParts(new Date(utcGuess));
  const displayed = Date.UTC(
    asIst.year,
    asIst.month - 1,
    asIst.day,
    asIst.hour,
    asIst.minute,
    asIst.second,
  );
  const offset = displayed - utcGuess;
  return new Date(utcGuess - offset);
}

export function getNextDropAt(date: Date = new Date()): Date {
  const parts = getIstParts(date);
  const dropToday = istWallTimeToUtc(parts.year, parts.month, parts.day, DROP_HOUR);
  if (date.getTime() < dropToday.getTime()) {
    return dropToday;
  }
  const tomorrow = shiftCalendarDay(parts.year, parts.month, parts.day, 1);
  return istWallTimeToUtc(tomorrow.year, tomorrow.month, tomorrow.day, DROP_HOUR);
}

export function getMsUntilNextDrop(date: Date = new Date()): number {
  return Math.max(0, getNextDropAt(date).getTime() - date.getTime());
}

export function formatCountdown(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

export function formatIstClock(date: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: IST,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

export function formatIstDateLabel(dayId: string): string {
  const [year, month, day] = dayId.split("-").map(Number);
  const utc = istWallTimeToUtc(year, month, day, 12);
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: IST,
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(utc);
}

export function getJustAfterNextDrop(date: Date = new Date()): Date {
  return new Date(getNextDropAt(date).getTime() + 1000);
}

export function parseNowIso(nowIso?: string | null): Date {
  if (!nowIso) return new Date();
  const parsed = new Date(nowIso);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}
