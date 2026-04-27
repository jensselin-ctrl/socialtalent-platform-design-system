/**
 * ScoringBadge — NPS sentiment smiley + optional count label
 * (Figma node 12767-1491 "ScoringComponent").
 *
 * Two variants driven by a single prop:
 *   - `count` omitted (`undefined`) → `Default` variant: just the 32px
 *     `NpsSmileyButton` on its own. Outlined or filled via `selected`.
 *   - `count` supplied             → `panel` variant: smiley + 4px gap
 *     + 14px DemiBold count label. Panel only exists in the *filled*
 *     (selected) state and only when more than one rater has scored
 *     — the minimum displayable count is `2`. Anything below 2 falls
 *     back to the default (smiley-only) variant. `selected` is
 *     ignored in this variant.
 *
 * Hover tooltip (optional on both variants):
 *   pass `users` as a string[] of rater names to surface a Tooltip
 *   (size `"Small"`, ocean bubble) above the badge listing who gave
 *   this score. Names join with ", ". The tooltip fades in on hover
 *   / keyboard focus and is centred over the 32px smiley regardless
 *   of variant — the count label, when present, doesn't pull it
 *   off-axis. Default variant supports tooltips too: a single
 *   selected rater (count = 1, hidden as a panel) can still show
 *   their name on hover.
 *
 * Atomic composition — reuses `NpsSmileyButton` (size `"small"` = 32px)
 * and `Tooltip` (size `"Small"`).
 */

import NpsSmileyButton from './NpsSmileyButton'
import Tooltip from './Tooltip'

export default function ScoringBadge({
  state = 'nonExisting',
  selected = false,
  size = 'small',
  count,
  users,
  onClick,
  ariaLabel,
  className = '',
}) {
  // Panel variant requires count >= 2 (at least two raters sharing
  // the same score). Lower values silently drop back to the
  // smiley-only default variant.
  const numericCount = typeof count === 'number' ? count : Number(count)
  const hasCount =
    count !== undefined &&
    count !== null &&
    count !== '' &&
    !Number.isNaN(numericCount) &&
    numericCount >= 2
  // Panel variant only exists in the filled (selected) state.
  const isFilled = hasCount ? true : selected
  // Tooltip is independent of variant — both default (smiley-only)
  // and panel (smiley + count) can opt in by passing `users`. Useful
  // e.g. when a single rater has scored: the panel hides (count < 2)
  // but the smiley still surfaces who scored on hover.
  const tooltipText =
    Array.isArray(users) && users.length > 0 ? users.join(', ') : null

  const badge = (
    <div
      className={`inline-flex items-center justify-end ${hasCount ? 'gap-[4px]' : ''} ${className}`}
    >
      <NpsSmileyButton
        state={state}
        size={size}
        selected={isFilled}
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

  if (!tooltipText) return badge

  // Hover/focus reveal — wrapper holds the badge + a small Tooltip
  // sitting above the 32px smiley (NOT the whole panel — the count
  // label would offset the tooltip otherwise).
  //
  // Position spec (Figma node 15135-29106 "PanelScoresColsedBlock"):
  //   - tooltip horizontally centred over the 32px smiley → `left-[16px]`
  //   - caret tip sits 4px above the badge → `bottom-[calc(100%-6px)]`
  //     (the Tooltip primitive bakes in its own `pb-[10px]` above the
  //     caret tip, so we overlap the badge top by 6px to land at the
  //     4px gap).
  //   - the 6px overlap also bridges the cursor gap so moving from
  //     badge → tooltip stays inside the hover hit area.
  return (
    <div className="relative inline-flex group focus-within:[&_.scoring-tip]:opacity-100">
      {badge}
      <div className="scoring-tip pointer-events-none absolute left-[16px] bottom-[calc(100%-6px)] -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Tooltip text={tooltipText} size="Small" align="Center" />
      </div>
    </div>
  )
}
