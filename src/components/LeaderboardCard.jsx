/**
 * LeaderboardCard — vertical leaderboard widget (My progress page)
 *
 * Figma node 1789-2384 ("Leaderboard block / My progress", 2 variants:
 * Default / Hover-with-dropdown-open). 411×461 card composing the
 * pieces already in the design system:
 *   - 18px DemiBold "Leaderboard" H4 heading
 *   - 186px `FilterDropdown` (single-select) for the period
 *   - 5 stacked `LeaderboardBlock` rows (`type="myProgress"`)
 *   - Bottom-right "Full leaderboard" link (12px Regular,
 *     `text-link` blue)
 *
 * Layout (matches Figma to the px):
 *   • Header row at top:22, left:22, right:16
 *     — H4 left, FilterDropdown right (justify-between)
 *   • Row stack at top:87, left:16, right:16 — 5 × 60px rows,
 *     8px gap between them = 332px tall column
 *   • "Full leaderboard" link at bottom:14, right:22
 *
 * The header H4 is inset 6px further from the left edge than the
 * row stack so the FilterDropdown's right edge aligns with the row
 * stack's right edge (calculated from the Figma `+3px` shift).
 *
 * Period selection drives the popup label only — the leaderboard
 * data is unchanged (callers wire `onPeriodChange` to refetch).
 *
 * Props:
 *   entries          { rank, name, points, state }[]
 *                                   default: the Figma sample of 5
 *   period           string         default: 'Year to date'
 *   onPeriodChange   function       — `(value) => void`
 *   periodOptions    string[]       default:
 *                                     ['Week', 'Month',
 *                                      'Year to date', 'All time']
 *   onViewFull       function       — fired by the Full leaderboard
 *                                     link
 *   fullLinkLabel    string         default: 'Full leaderboard'
 *   className        string
 */

import { useState } from 'react'
import FilterDropdown from './FilterDropdown'
import LeaderboardBlock from './LeaderboardBlock'

const DEFAULT_PERIODS = ['Week', 'Month', 'Year to date', 'All time']

const DEFAULT_ENTRIES = [
  { rank: 1, name: 'Annabel Ferdinand', points: 298, state: 'up' },
  { rank: 2, name: 'Sandra Stapleton',  points: 298, state: 'neutral' },
  { rank: 3, name: 'George Bryan',      points: 298, state: 'up' },
  { rank: 4, name: 'Lee Flanagan',      points: 298, state: 'down' },
  { rank: 5, name: 'Me',                points: 298, state: 'up' },
]

export default function LeaderboardCard({
  entries = DEFAULT_ENTRIES,
  period = 'Year to date',
  onPeriodChange,
  periodOptions = DEFAULT_PERIODS,
  onViewFull,
  fullLinkLabel = 'Full leaderboard',
  className = '',
}) {
  const [open, setOpen] = useState(false)

  return (
    <div
      className={[
        'relative w-[411px] h-[461px] bg-white rounded-[20px]',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Header — H4 + period FilterDropdown.
          The FilterDropdown panel is overlay-positioned and z-stacks
          above the row stack, so we render the header AFTER the rows
          in DOM order so its z-index naturally wins. */}
      <div className="absolute left-[22px] right-[16px] top-[22px] flex items-center justify-between z-10">
        <h4 className="text-h4 font-demibold text-black leading-[21.9px]">
          Leaderboard
        </h4>
        <FilterDropdown
          options={periodOptions}
          value={period}
          onChange={(next) => { onPeriodChange?.(next); setOpen(false) }}
          open={open}
          onOpenChange={setOpen}
          width={186}
        />
      </div>

      {/* Row stack — 5 × 60px myProgress rows with 8px gaps */}
      <div className="absolute left-[16px] right-[16px] top-[87px] flex flex-col items-start gap-[8px]">
        {entries.map((entry, i) => (
          <LeaderboardBlock
            key={`${entry.rank}-${entry.name}-${i}`}
            type="myProgress"
            state={entry.state}
            rank={entry.rank}
            name={entry.name}
            points={entry.points}
          />
        ))}
      </div>

      {/* Full leaderboard link — bottom-right, link blue, 12px Regular */}
      <button
        type="button"
        onClick={onViewFull}
        className="absolute right-[22px] bottom-[14px] text-xs font-regular text-link leading-[14px] whitespace-nowrap"
      >
        {fullLinkLabel}
      </button>
    </div>
  )
}
