/** The Seekless icon: the playhead held in place by two brackets. 64×64 grid. */
export function Logo({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#2A2D36" />
      <line
        x1="10"
        y1="32"
        x2="54"
        y2="32"
        stroke="#4A4E5A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <line
        x1="10"
        y1="32"
        x2="32"
        y2="32"
        stroke="#F2A93B"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="32" cy="32" r="6.5" fill="#F2A93B" />
      <path d="M23 21 h-3 v22 h3 M41 21 h3 v22 h-3" fill="none" stroke="#FFF" strokeWidth="3.5" />
    </svg>
  )
}

export const PATHS = {
  sun: 'M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3 7 7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z',
  moon: 'M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5Z',
}

/** Stroked 24×24 line icon. */
export function Stroke({ d, size, width = 2 }: { d: string; size: number; width?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  )
}
