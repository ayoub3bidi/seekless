import { dir, messages, SHORTCUT } from '../i18n'
import type { Lang } from '../i18n/types'

const PLAYED = '37%'

function Icon({ d, fill = false }: { d: string; fill?: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill={fill ? 'currentColor' : 'none'}
      stroke={fill ? 'none' : 'currentColor'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  )
}

/** The lock button's glyph: the icon without its tile, drawn in currentColor. */
function LockGlyph({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="14 15 36 34" aria-hidden="true">
      <line
        x1="22"
        y1="32"
        x2="42"
        y2="32"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="32" cy="32" r="6.5" fill="currentColor" />
      <path
        d="M23 21 h-3 v22 h3 M41 21 h3 v22 h-3"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
      />
    </svg>
  )
}

/** Mouse pointer with a click ripple around its tip. */
function Cursor({ className, style }: { className: string; style: React.CSSProperties }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      aria-hidden="true"
      style={style}
      className={`${className} absolute overflow-visible`}
    >
      <circle
        className="demo-ripple"
        cx="4"
        cy="4"
        r="12"
        fill="none"
        stroke="#F2A93B"
        strokeWidth="2"
      />
      <path
        d="M4 4 L4 22 L9 17.5 L12.5 25 L15.5 23.6 L12 16.4 L18.5 16 Z"
        fill="#FFF"
        stroke="#14161C"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Key({ label, i, scene = 'demo' }: { label: string; i: number; scene?: 'demo' | 'wel' }) {
  return (
    <span
      style={{ '--i': i } as React.CSSProperties}
      className={`${scene}-key absolute inset-0 flex items-center justify-center rounded-[10px] bg-[#ECEDEF] font-display text-[22px] font-semibold text-ink-tile shadow-[0_4px_0_#A3A7B2]`}
    >
      {label}
    </span>
  )
}

/**
 * A generic video player (no YouTube branding) with SeekLess in it. Two scenes, looped in styles.css:
 * - hero: locked, three blocked seeks (→, 5, a click on the bar);
 * - welcome: the button is pointed out, clicked, turns amber, then → is blocked.
 * Without motion both show the locked state.
 * Players are left-to-right in every language, so the frame stays LTR; only text follows the page.
 */
export function PlayerDemo({
  lang,
  variant = 'hero',
}: {
  lang: Lang
  variant?: 'hero' | 'welcome'
}) {
  const t = messages[lang]
  const welcome = variant === 'welcome'
  return (
    <div
      role="img"
      aria-label={welcome ? t.welcome.demoLabel : t.demoLabel}
      dir="ltr"
      className="relative aspect-video w-full overflow-hidden rounded-2xl border border-graphite-line bg-[linear-gradient(160deg,#252831_0%,#1A1C22_60%,#121318_100%)] text-white select-none"
    >
      {/* The "video": a lecture slide. */}
      <div className="absolute top-[13%] left-[8%] flex w-[48%] flex-col gap-[7%] rounded-lg bg-white/[0.06] p-[4%] aspect-[4/3]">
        <span className="h-[9%] w-3/4 rounded-full bg-white/25" />
        <span className="h-[5%] w-full rounded-full bg-white/12" />
        <span className="h-[5%] w-5/6 rounded-full bg-white/12" />
        <span className="h-[5%] w-2/3 rounded-full bg-white/12" />
        <span className="mt-auto flex h-[34%] items-end gap-[6%]">
          {[40, 65, 50, 85, 70].map((h) => (
            <span key={h} className="flex-1 rounded-t bg-amber/35" style={{ height: `${h}%` }} />
          ))}
        </span>
      </div>

      {/* What the viewer tries: hero, two keys then a click on the bar; welcome, one key. */}
      <div className="absolute top-[30%] right-[13%] size-12 sm:size-14">
        {welcome ? (
          <Key label="→" i={0} scene="wel" />
        ) : (
          <>
            <Key label="→" i={0} />
            <Key label="5" i={1} />
          </>
        )}
      </div>
      {!welcome && (
        <Cursor
          className="demo-cursor bottom-[38px]"
          style={{ '--i': 2, left: '72%' } as React.CSSProperties}
        />
      )}

      {/* SeekLess's hint pill. */}
      <div
        dir={dir(lang)}
        className={`${welcome ? 'wel-hint' : 'demo-hint'} absolute inset-x-0 top-[7%] mx-auto flex w-fit items-center gap-2 rounded-full border border-amber/70 bg-black/70 px-3.5 py-1.5 text-[13px] whitespace-nowrap backdrop-blur-sm`}
      >
        <span className="text-amber">
          <LockGlyph size={14} />
        </span>
        <span>
          {t.demoHint} · <span dir="ltr">{SHORTCUT}</span>
        </span>
      </div>

      {/* Player chrome. */}
      <div className="absolute inset-x-0 bottom-0 h-[38%] bg-linear-to-t from-black/70 to-transparent" />
      <div className="absolute inset-x-3 bottom-[44px] h-1 rounded-full bg-white/25">
        <div
          className={`${welcome ? 'wel-fill' : ''} h-full rounded-full bg-amber`}
          style={{ width: PLAYED }}
        />
        <span
          className={`${welcome ? 'wel-knob' : 'demo-knob'} absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber`}
          style={{ left: PLAYED }}
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 flex h-11 items-center gap-3.5 px-3.5 text-white/90">
        <Icon d="M7 5h3v14H7zM14 5h3v14h-3z" fill />
        <Icon d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7" />
        <span className="text-[13px] whitespace-nowrap tabular-nums">24:16 / 1:05:40</span>
        <span className="flex-1" />
        {welcome ? (
          <span className="relative flex">
            {/* Points the button out: a tag above it and a pulsing ring around it. */}
            <span
              dir={dir(lang)}
              className="wel-tag absolute bottom-full left-1/2 mb-3 -translate-x-1/2 rounded-md bg-amber px-2 py-1 text-xs font-semibold whitespace-nowrap text-ink-tile after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-[5px] after:border-transparent after:border-t-amber"
            >
              {t.welcome.buttonTag}
            </span>
            <span className="wel-ring absolute -inset-1 rounded-lg ring-2 ring-amber" />
            <span className="wel-btn flex h-8 items-center rounded-md px-1.5">
              <LockGlyph size={20} />
            </span>
            <Cursor className="wel-cursor top-1/2 left-1/2" style={{}} />
          </span>
        ) : (
          <span className="flex h-8 items-center rounded-md bg-amber/15 px-1.5 text-amber ring-1 ring-amber/60">
            <LockGlyph size={20} />
          </span>
        )}
        <span className="max-[380px]:hidden">
          <Icon d="M3 6h18v12H3zM10 10.5a2 2 0 1 0 0 3M17 10.5a2 2 0 1 0 0 3" />
        </span>
        <Icon d="M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" />
        <Icon d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
      </div>
    </div>
  )
}
