import { SHORTCUT } from '../i18n'

const kbdLight = 'border-line bg-bg text-ink'
const kbdDark = 'border-track bg-graphite text-white'

/** A keycap: printed key labels stay Latin and left-to-right in every language. */
export function Kbd({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <kbd
      dir="ltr"
      className={`inline-flex h-6 min-w-6 items-center justify-center rounded-md border border-b-2 px-1.5 font-sans text-[13px] leading-none font-semibold ${dark ? kbdDark : kbdLight}`}
    >
      {children}
    </kbd>
  )
}

/** Numbered step cards; `{shortcut}` in a body becomes the shortcut's keycap. */
export function Steps({
  steps,
  className,
}: {
  steps: { title: string; body: string }[]
  className: string
}) {
  return (
    <ol className={className}>
      {steps.map((s, i) => {
        const [before, after] = s.body.split('{shortcut}')
        return (
          <li
            key={s.title}
            className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-6"
          >
            <span className="flex size-9 items-center justify-center rounded-full bg-step font-semibold text-step-text">
              {i + 1}
            </span>
            <h3 className="text-lg font-semibold">{s.title}</h3>
            <p className="text-[15px] leading-[1.6] text-muted">
              {before}
              {after !== undefined && (
                <>
                  <Kbd>{SHORTCUT}</Kbd>
                  {after}
                </>
              )}
            </p>
          </li>
        )
      })}
    </ol>
  )
}
