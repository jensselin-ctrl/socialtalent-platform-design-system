/**
 * LeaderboardHeader — 515×169 leaderboard panel header
 *
 * Figma node 1759-1410 ("Full leader board header"). Compact white
 * panel header that titles a leaderboard widget and exposes its two
 * sort-by selectors as side-by-side single-select dropdowns.
 *
 * Layout (515×169 white surface, popups overflow below):
 *   • 28×28 `IconActionButton` with right arrow at (24, 20)
 *     — calls `onHide` (collapses the leaderboard panel)
 *   • H3 "Leaderboard" heading at (24, 68)
 *   • Filter row at (24, 108): two 186px `FilterDropdown` triggers
 *     separated by a 4px gap
 *
 * Each dropdown reuses the canonical `FilterDropdown` (single-select)
 * — closed white + black border + chevron down, open emerald + white
 * text + chevron up, with the standard frost-row popup hanging below
 * the trigger. Open state is coordinated locally so only one panel is
 * open at a time.
 *
 * Props:
 *   metric            string         — selected metric option
 *                                       (default 'Points')
 *   onMetricChange    function       — `(value) => void`
 *   metricOptions     string[]       — defaults: ['Points', 'Minutes']
 *   period            string         — selected period option
 *                                       (default 'Year to date')
 *   onPeriodChange    function       — `(value) => void`
 *   periodOptions     string[]       — defaults:
 *                                       ['Week', 'Month',
 *                                        'Year to date', 'All time']
 *   onHide            function       — called when the arrow is clicked
 *   hideLabel         string         — tooltip + aria-label for the
 *                                       arrow button. default
 *                                       'Hide leaderboard'
 *   className         string
 */

import { useState } from 'react'
import { ArrowRightIcon } from '../Icons'
import FilterDropdown from './FilterDropdown'
import IconActionButton from './IconActionButton'

const DEFAULT_METRICS = ['Points', 'Minutes']
const DEFAULT_PERIODS = ['Week', 'Month', 'Year to date', 'All time']

export default function LeaderboardHeader({
  metric = 'Points',
  onMetricChange,
  metricOptions = DEFAULT_METRICS,
  period = 'Year to date',
  onPeriodChange,
  periodOptions = DEFAULT_PERIODS,
  onHide,
  hideLabel = 'Hide leaderboard',
  className = '',
}) {
  // Local open state — only one dropdown panel may be open at a time.
  // Set to 'metric' | 'period' | null.
  const [openPanel, setOpenPanel] = useState(null)

  return (
    <div
      className={[
        'relative w-[515px] h-[169px] bg-white',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* View arrow — 28×28 IconActionButton at top-left
          (Figma left:24, top:20; the canonical IconActionButton wraps
          a 20px icon in 4px padding to a 28×28 outer box) */}
      <div className="absolute top-[20px] left-[24px]">
        <IconActionButton
          icon={<ArrowRightIcon size={20} />}
          label={hideLabel}
          onClick={onHide}
        />
      </div>

      {/* Heading */}
      <h3 className="absolute top-[68px] left-[24px] text-h3 font-demibold text-black">
        Leaderboard
      </h3>

      {/* Filter row */}
      <div className="absolute top-[108px] left-[24px] flex items-start gap-[4px]">
        <FilterDropdown
          options={metricOptions}
          value={metric}
          onChange={(next) => onMetricChange?.(next)}
          open={openPanel === 'metric'}
          onOpenChange={(next) => setOpenPanel(next ? 'metric' : null)}
          width={186}
        />
        <FilterDropdown
          options={periodOptions}
          value={period}
          onChange={(next) => onPeriodChange?.(next)}
          open={openPanel === 'period'}
          onOpenChange={(next) => setOpenPanel(next ? 'period' : null)}
          width={186}
        />
      </div>
    </div>
  )
}
