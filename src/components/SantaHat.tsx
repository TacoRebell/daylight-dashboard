export function SantaHat({ className }: { className?: string }) {
  return (
    // Stretches to whatever box it is given, so it can span the whole clock
    <svg aria-hidden="true" viewBox="0 0 300 110" preserveAspectRatio="none" className={className}>
      {/* Cone, flopping over to the right */}
      <path d="M22 86C45 38 100 6 165 6C225 6 262 36 270 86Z" fill="#dc2626" />
      <path d="M165 6C235 0 286 24 292 66L274 68C262 46 232 34 196 36Z" fill="#b91c1c" />
      {/* Fur trim and bobble */}
      <rect x="4" y="80" width="284" height="28" rx="14" fill="#f8fafc" />
      <circle cx="284" cy="68" r="15" fill="#f8fafc" />
    </svg>
  );
}
