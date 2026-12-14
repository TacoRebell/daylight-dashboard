// Holiday season: December 15 through January 2 (inclusive), judged by the
// calendar date at the dashboard's primary location.

export interface HolidayState {
  countdown: string | null;
}

function localDate(timezone: string, now: Date): string {
  // en-CA formats as YYYY-MM-DD
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

function days(n: number): string {
  return n === 1 ? '1 day' : `${n} days`;
}

/**
 * Returns null outside the holiday season. `dateOverride` (YYYY-MM-DD) is used
 * to preview the theme on other dates.
 */
export function getHolidayState(
  timezone: string,
  now: Date = new Date(),
  dateOverride?: string | null
): HolidayState | null {
  const date = dateOverride && /^\d{4}-\d{2}-\d{2}$/.test(dateOverride)
    ? dateOverride
    : localDate(timezone, now);
  const [, month, day] = date.split('-').map(Number);

  if (month === 1 && day <= 2) return { countdown: null };
  if (month !== 12 || day < 15) return null;

  if (day < 25) return { countdown: `${days(25 - day)} until Christmas` };
  if (day === 25) return { countdown: 'Christmas is today' };
  return { countdown: `${days(32 - day)} until New Year` };
}
