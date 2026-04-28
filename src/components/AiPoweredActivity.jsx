/**
 * AiPoweredActivity — "AI powered activity" badge
 * (Figma node 4794-8028 + 13967-1739, 2 variants: Default / beta).
 *
 * 32px `AiPoweredIcon` + a two-line 12px DemiBold "Ai powered /
 * activity" label, with an optional `BetaIcon` chip on the right.
 *
 * Atomic composition: pure assembly — `AiPoweredIcon` + `BetaIcon`
 * from the icon library. Label kept as two stacked `<p>` lines per
 * Figma so it wraps the same way at any container width without
 * relying on CSS soft-wrap.
 */

import { AiPoweredIcon, BetaIcon } from '../Icons'

export default function AiPoweredActivity({
  beta = false,
  label = 'Ai powered\nactivity',
  iconSize = 32,
  className = '',
}) {
  // Split on newline so callers can pass a custom 1- or 2-line label
  // without re-implementing the stacked-paragraph layout.
  const lines = label.split('\n')
  return (
    <div className={`inline-flex items-center gap-[16px] ${className}`}>
      <AiPoweredIcon size={iconSize} />
      <div className="text-xs-strong font-demibold leading-[14px] text-black whitespace-nowrap">
        {lines.map((line, i) => (
          <p key={i} className="leading-[14px]">{line}</p>
        ))}
      </div>
      {beta && <BetaIcon />}
    </div>
  )
}
