/**
 * InsightsRow — interview-performance insights table row (Figma node
 * 15831-3518 "UserBlocksInsights").
 *
 * Two shape variants:
 *   - `variant="header"` — pear-filled column header row. Each cell pairs
 *     the label with a small up/down sort indicator.
 *   - `variant="row"`   — data row. Two colour schemes (green / grey) each
 *     with a native CSS hover state (frost → pear / black-5 → black-10).
 *
 * Data rows carry three text cells (feedback type / severity / date per
 * Figma, but fully configurable via `cells` + `columnWidths`) followed by
 * a right-aligned 200px action slot with a small emerald "View" CTA +
 * trailing `ShowIcon`.
 *
 * Intended usage — stack rows inside a flex column to build the full
 * insights table:
 *
 *   <div className="flex flex-col w-[1216px]">
 *     <InsightsRow variant="header" cells={['Feedback type', 'Severity Guidance:', 'Date']} />
 *     <InsightsRow colour="green" cells={['Confidential…', 'Critical', '23 Feb 2026']} onCta={…} />
 *     <InsightsRow colour="grey"  cells={['Confidential…', 'Critical', '23 Feb 2026']} onCta={…} />
 *     …
 *   </div>
 *
 * Atomic composition — reuses `SortButton` (Figma "Secont filter custom")
 * in every header cell and `ShowIcon` from the icon library in the data-row
 * View CTA. No new SVG asset ships with this component.
 *
 * Props:
 *   variant         "header" | "row"                          default: "row"
 *   colour          "green" | "grey"                          default: "green"   (data rows only)
 *   cells           string[]                                  — 3 text cells
 *   columnWidths    number[]                                  default: [400, 140, 140]
 *   actionWidth     number                                    default: 200
 *
 *   // Data row action CTA
 *   ctaLabel        string                                    default: "View"
 *   ctaIcon         ReactNode                                 default: <ShowIcon size={12} />
 *   onCta           function
 *
 *   // Header row sort
 *   sortable        boolean[] | boolean                       default: true (all columns)
 *   onSort          function — `(index: number) => void`
 *
 *   className       string
 */

import { ShowIcon } from '../Icons'
import SortButton from './SortButton'

const COLOUR_TOKENS = {
  green: { base: 'bg-frost',   hover: 'hover:bg-pear' },
  grey:  { base: 'bg-black-5', hover: 'hover:bg-black-10' },
}

// Emerald View CTA — 12px DemiBold white on emerald, 4px radius, trailing
// 12px eye icon. Matches Figma node 15831-23626 exactly.
function ViewCta({ label, icon, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        shrink-0 inline-flex items-center justify-center gap-[12px]
        bg-emerald rounded-[4px] px-[16px] py-[8px]
        text-xs-strong font-demibold text-white leading-[14px] whitespace-nowrap
        hover:bg-leaf transition-colors
      "
    >
      {label}
      <span className="shrink-0 inline-flex size-[12px] items-center justify-center">
        {icon}
      </span>
    </button>
  )
}

export default function InsightsRow({
  variant = 'row',
  colour = 'green',
  cells = [],
  columnWidths = [400, 140, 140],
  actionWidth = 200,

  ctaLabel = 'View',
  ctaIcon,
  onCta,

  sortable = true,
  sortState,
  onSort,

  className = '',
}) {
  const isHeader = variant === 'header'
  const tokens = COLOUR_TOKENS[colour] ?? COLOUR_TOKENS.green

  // Header uses pear bg + black-75 label text per Figma. Data rows use
  // colour-tokened bg + black text and swap to a darker tint on hover.
  const shellBg = isHeader
    ? 'bg-pear'
    : `${tokens.base} ${tokens.hover} transition-colors`

  const textColour = isHeader ? 'text-black-75' : 'text-black'

  const resolvedIcon = ctaIcon ?? <ShowIcon size={12} />

  return (
    <div
      className={`
        flex items-center justify-between w-full
        px-[24px] py-[16px] rounded-[5px]
        ${isHeader ? 'h-[60px]' : ''}
        ${shellBg} ${className}
      `}
    >
      {cells.map((cell, i) => {
        const isSortable = isHeader && (Array.isArray(sortable) ? sortable[i] !== false : sortable)
        const cellWidth = columnWidths[i] ?? 140
        if (isHeader && isSortable) {
          const perCellState = Array.isArray(sortState) ? sortState[i] : (sortState ?? 'none')
          return (
            <div key={`cell-${i}`} className="shrink-0" style={{ width: cellWidth }}>
              <SortButton label={cell} state={perCellState} onClick={() => onSort?.(i)} />
            </div>
          )
        }
        return (
          <div
            key={`cell-${i}`}
            className="shrink-0 flex items-center"
            style={{ width: cellWidth }}
          >
            <span className={`text-xs-strong font-demibold leading-[14px] ${textColour} ${isHeader ? 'whitespace-nowrap' : ''}`}>
              {cell}
            </span>
          </div>
        )
      })}

      {/* Right-aligned action column — matches Figma's 200px reserved slot. */}
      <div
        className="flex items-center justify-end shrink-0"
        style={{ width: actionWidth }}
      >
        {!isHeader && <ViewCta label={ctaLabel} icon={resolvedIcon} onClick={onCta} />}
      </div>
    </div>
  )
}
