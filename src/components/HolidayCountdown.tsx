"use client";

import { useHoliday } from './useHoliday';

export function HolidayCountdown({ enabled, timezone }: { enabled: boolean; timezone: string }) {
  const countdown = useHoliday(enabled, timezone)?.countdown;
  if (!countdown) return null;

  return (
    <div className="rounded-full border border-amber-300/40 bg-red-900/40 px-6 py-2 text-xl font-medium uppercase tracking-widest text-amber-100 backdrop-blur-sm">
      {countdown}
    </div>
  );
}
