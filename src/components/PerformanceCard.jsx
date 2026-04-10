/**
 * PerformanceCard — Stat card showing a percentage progress circle + description
 *
 * Pear (light green) background card, 240px wide. Top row has a 68px
 * percentage progress badge on the left and an info icon on the right.
 * Below is a short description label.
 *
 * Props:
 *   progress   number   — 0–100 percentage value shown in the ring   default: 0
 *   label      string   — description text below the circle          default: ''
 *   className  string
 */

import ProgressBadge from './ProgressBadge'
import { InfoIcon } from '../Icons'

export default function PerformanceCard({ progress = 0, label = '', className = '' }) {
  return (
    <div className={`w-[240px] bg-pear border border-pistache rounded-[10px] p-[12px] flex flex-col gap-[16px] ${className}`}>
      <div className="flex items-start justify-between w-full">
        <ProgressBadge type="percentage" progress={progress} size={68} />
        <InfoIcon size={20} className="text-black shrink-0" />
      </div>
      <p className="text-sm font-regular text-black leading-[18px]">
        {label}
      </p>
    </div>
  )
}
