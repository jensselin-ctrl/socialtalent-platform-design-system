/**
 * PerformanceCard — Stat card (Figma "PerformanceType")
 *
 * Two variants covering both Figma `property1` options:
 *
 * • "percent" — Pear card with a 68px percentage progress ring + info
 *   icon + short description label. Two widths:
 *     size="default" → 240px wide, 14px Regular caption (18px line-height)
 *     size="small"   → 180px wide, 12px Regular caption (14px line-height)
 *
 * • "count"   — Lime 180×116 card with a big DemiBold number + info
 *   icon + small Regular caption. Used on the homepage roles info block.
 *
 * Both variants share the same top row layout (value + info icon) and
 * bottom caption. The info icon shows a Big tooltip on hover (4px
 * caret-to-icon gap) — same tooltip-offset math as IconActionButton.
 *
 * Props:
 *   variant    "percent" | "count"   default: "percent"
 *   size       "default" | "small"   default: "default"   — percent variant only
 *   progress   number  — 0–100 percentage (percent variant)
 *   count      number|string — big value shown (count variant)
 *   label      string  — caption below the value
 *   tooltip    string  — info-icon tooltip text (omit to hide)
 *   className  string
 */

import ProgressBadge from './ProgressBadge'
import Tooltip from './Tooltip'
import { InfoIcon } from '../Icons'

export default function PerformanceCard({
  variant = 'percent',
  size = 'default',
  progress = 0,
  count = 0,
  label = '',
  tooltip = '',
  tone = 'positive',
  className = '',
}) {
  const isCount = variant === 'count'
  const isSmall = size === 'small'

  const cardClasses = isCount
    ? 'w-[180px] h-[116px] bg-lime rounded-[10px] p-[12px] flex flex-col gap-[16px]'
    : isSmall
      ? 'w-[180px] bg-pear border border-pistache rounded-[10px] p-[12px] flex flex-col gap-[16px]'
      : 'w-[240px] bg-pear border border-pistache rounded-[10px] p-[12px] flex flex-col gap-[16px]'

  const labelClasses = isCount || isSmall
    ? 'text-xs font-regular text-black leading-[14px]'
    : 'text-sm font-regular text-black leading-[18px]'

  return (
    <div className={`${cardClasses} ${className}`}>
      <div className="flex items-start justify-between w-full">
        {isCount ? (
          <p className="text-h2 font-demibold text-forest leading-[48px] whitespace-nowrap">
            {count}
          </p>
        ) : (
          <ProgressBadge type="percentage" progress={progress} size={68} tone={tone} />
        )}

        {/* Info icon with tooltip. The wrapper must NOT apply `whitespace-nowrap`
            here — that would propagate to the Tooltip's `<p>` and override its
            max-w wrap (340px Big / 280px Small). z-20 keeps the tooltip above
            neighbouring cards in a horizontal row (e.g. InterviewMetricsBlock). */}
        <div className="relative group shrink-0">
          <InfoIcon size={20} className="text-black" />
          {tooltip && (
            <div className="
              absolute left-1/2 -translate-x-1/2
              bottom-[calc(100%-6px)]
              opacity-0 group-hover:opacity-100 transition-opacity
              pointer-events-none z-20
            ">
              <Tooltip text={tooltip} size="Big" align="Center" />
            </div>
          )}
        </div>
      </div>
      <p className={labelClasses}>
        {label}
      </p>
    </div>
  )
}
