"use client";

import { useEffect } from 'react';
import { useHoliday } from './useHoliday';

// Deterministic pseudo-random spread, so renders are stable.
const spread = (i: number, step: number) => (i * step) % 1;

const FLAKES = Array.from({ length: 60 }, (_, i) => {
  const duration = 14 + spread(i, 0.7548) * 16;
  return {
    left: `${spread(i, 0.618034) * 100}%`,
    size: 2 + spread(i, 0.4142) * 4,
    opacity: 0.25 + spread(i, 0.3247) * 0.5,
    duration: `${duration}s`,
    delay: `-${spread(i, 0.2361) * duration}s`,
    drift: `${(spread(i, 0.5698) - 0.5) * 120}px`,
  };
});

const BULB_COLORS = ['#f87171', '#fbbf24', '#4ade80', '#fde68a'];
const SPANS = 8;
const BULBS_PER_SPAN = 5;

export function HolidayTheme({ enabled, timezone }: { enabled: boolean; timezone: string }) {
  const active = useHoliday(enabled, timezone) !== null;

  useEffect(() => {
    if (!active) return;
    document.documentElement.dataset.holiday = 'true';
    return () => {
      delete document.documentElement.dataset.holiday;
    };
  }, [active]);

  if (!active) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none">
      {/* Winter scene, painted over the regular background */}
      <div className="fixed inset-0 z-[-1] bg-[url('/holiday-bg.svg')] bg-cover bg-bottom" />

      {/* Snow: above the background, behind the cards */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        {FLAKES.map((f, i) => (
          <span
            key={i}
            className="holiday-flake"
            style={{
              left: f.left,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              animationDuration: f.duration,
              animationDelay: f.delay,
              '--drift': f.drift,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* String lights along the top edge */}
      <div className="fixed inset-x-0 top-0 z-20 flex h-8">
        {Array.from({ length: SPANS }, (_, span) => (
          <div key={span} className="relative flex-1">
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 32" preserveAspectRatio="none">
              <path d="M0 0 Q50 32 100 0" fill="none" stroke="#3f5b4a" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            </svg>
            {Array.from({ length: BULBS_PER_SPAN }, (_, b) => {
              const t = (b + 0.5) / BULBS_PER_SPAN;
              const i = span * BULBS_PER_SPAN + b;
              const color = BULB_COLORS[i % BULB_COLORS.length];
              return (
                <span
                  key={b}
                  className="holiday-bulb"
                  style={{
                    left: `${t * 100}%`,
                    // Height of the wire's curve at this point
                    top: 2 * t * (1 - t) * 32 - 1,
                    backgroundColor: color,
                    boxShadow: `0 0 10px 2px ${color}99`,
                    animationDelay: `-${(i % 7) * 0.6}s`,
                  }}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
