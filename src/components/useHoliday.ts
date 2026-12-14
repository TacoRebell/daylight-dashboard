"use client";

import { useEffect, useState } from 'react';
import { getHolidayState, HolidayState } from '@/lib/holiday';

export function useHoliday(enabled: boolean, timezone: string): HolidayState | null {
  // Null until mounted: the date can't be known consistently during SSR.
  const [state, setState] = useState<HolidayState | null>(null);

  useEffect(() => {
    // Development only: /?holidayDate=2026-12-24 previews any date.
    const override = process.env.NODE_ENV !== 'production'
      ? new URLSearchParams(window.location.search).get('holidayDate')
      : null;
    const update = () =>
      setState(enabled ? getHolidayState(timezone, new Date(), override) : null);
    update();
    const timer = setInterval(update, 60000);
    return () => clearInterval(timer);
  }, [enabled, timezone]);

  return state;
}
