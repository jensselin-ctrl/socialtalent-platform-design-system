/**
 * ScoringBadge — NPS sentiment smiley + optional count label
 * (Figma node 12767-1491 "ScoringComponent").
 *
 * Two variants driven by a single prop:
 *   - `count` omitted (`undefined`) → `Default` variant: just the 32px
 *     `NpsSmileyButton` on its own.
 *   - `count` supplied             → `panel`   variant: smiley + 4px
 *     gap + 14px DemiBold count label to the right.
 *
 * Atomic composition — reuses the existing `NpsSmileyButton` (size
 * `"small"` = 32px) rather than re-implementing the smiley SVGs. All
 * six sentiment states are forwarded via the `state` prop:
 *   "nonExisting" | "sad" | "somewhatSad" | "neutral" |
 *   "somewhatHappy" | "happy"
 *
 * Default state (`nonExisting`) is the blue outlined ring with a
 * diagonal bar — the "no rating" placeholder used in empty insights
 * cells.
 *
 * Props:
 *   state     matches NpsSmileyButton.state                default: "nonExisting"
 *   selected  boolean — outlined (false) vs filled (true)   default: false
 *   size      "small" | "big"                               default: "small"
 *   count     number | string | null — optional trailing
 *             label; when supplied the panel variant renders
 *   onClick   function — forwarded to the smiley button
 *   ariaLabel string  — forwarded to the smiley button
 *   className string
 */

import NpsSmileyButton from './NpsSmileyButton'

export default function ScoringBadge({
  state = 'nonExisting',
  selected = false,
  size = 'small',
  count,
  onClick,
  ariaLabel,
  className = '',
}) {
  const hasCount = count !== undefined && count !== null && count !== ''

  return (
    <div
      className={`inline-flex items-center justify-end ${hasCount ? 'gap-[4px]' : ''} ${className}`}
    >
      <NpsSmileyButton
        state={state}
        size={size}
        selected={selected}
        onClick={onClick}
        ariaLabel={ariaLabel}
      />
      {hasCount && (
        <span className="text-sm-strong font-demibold leading-[18px] text-black whitespace-nowrap">
          {count}
        </span>
      )}
    </div>
  )
}
