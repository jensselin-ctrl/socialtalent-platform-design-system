/**
 * PerformanceCard — Stat card showing a percentage progress circle + description
 *
 * Pear (light green) background card, 240px wide. Top row has a 68px
 * percentage progress badge on the left and an info icon on the right.
 * Below is a short description label.
 *
 * The info icon shows a Big tooltip on hover (4px caret-to-icon gap).
 * Tooltip offset: Tooltip has pb-[10px] below its caret tip, so
 * 4px gap → bottom-[calc(100%-6px)] (4 - 10 = -6).
 *
 * Props:
 *   progress   number   — 0–100 percentage value shown in the ring   default: 0
 *   label      string   — description text below the circle          default: ''
 *   tooltip    string   — text shown in the info icon tooltip         default: ''
 *   className  string
 */

import ProgressBadge from './ProgressBadge'
import Tooltip from './Tooltip'
import { InfoIcon } from '../Icons'

export default function PerformanceCard({ progress = 0, label = '', tooltip = '', className = '' }) {
  return (
    <div className={`w-[240px] bg-pear border border-pistache rounded-[10px] p-[12px] flex flex-col gap-[16px] ${className}`}>
      <div className="flex items-start justify-between w-full">
        <ProgressBadge type="percentage" progress={progress} size={68} />

        {/* Info icon with tooltip */}
        <div className="relative group shrink-0">
          <InfoIcon size={20} className="text-black" />
          {tooltip && (
            <div className="
              absolute left-1/2 -translate-x-1/2
              bottom-[calc(100%-6px)]
              opacity-0 group-hover:opacity-100 transition-opacity
              pointer-events-none z-10 whitespace-nowrap
            ">
              <Tooltip text={tooltip} size="Big" align="Center" />
            </div>
          )}
        </div>
      </div>
      <p className="text-sm font-regular text-black leading-[18px]">
        {label}
      </p>
    </div>
  )
}
