/**
 * WeeklyGoalBlock — Header block showing weekly learning-goal progress
 *
 * Figma node 1724-2915. 411×65 frost pill with:
 *   • 14px DemiBold "Weekly Goal" label on the left
 *   • Centred 218px progress bar (pastel track, emerald fill) with
 *     `0 min` / `30 min` scale labels below
 *   • 24px `GoalIcon` target glyph on the right
 *
 * Figma ships three variants — Start (0% fill), Ongoing (partial fill),
 * Complete (100% fill) — all produced here by setting `current` against
 * `target`: 0 / ~half / full.
 *
 * Props
 *   label     string   — block label. Default: "Weekly Goal"
 *   current   number   — completed progress (same unit as `target`).
 *                         Default: 0
 *   target    number   — target goal. Default: 30
 *   unit      string   — unit shown after the scale numbers. Default: "min"
 *   icon      ReactNode — trailing icon. Default: <GoalIcon size={24} />
 *   className string
 *
 * Usage
 *   <WeeklyGoalBlock current={0} target={30} />      // Start
 *   <WeeklyGoalBlock current={15} target={30} />     // Ongoing
 *   <WeeklyGoalBlock current={30} target={30} />     // Complete
 */

import { GoalIcon } from '../Icons'

export default function WeeklyGoalBlock({
  label = 'Weekly Goal',
  current = 0,
  target = 30,
  unit = 'min',
  icon,
  className = '',
}) {
  const safeTarget = target > 0 ? target : 1
  const clampedCurrent = Math.max(0, Math.min(current, safeTarget))
  const pct = (clampedCurrent / safeTarget) * 100

  const resolvedIcon = icon ?? <GoalIcon size={24} />

  return (
    <div
      className={[
        // 411×65 pill with frost bg and 5px radius, matching Figma.
        'w-[411px] h-[65px] bg-frost rounded-[5px]',
        'flex items-center',
        // 24px / 23px horizontal padding approximates the Figma
        // insets (5.84% / 5.6% of 411px).
        'pl-[24px] pr-[23px]',
        className,
      ].filter(Boolean).join(' ')}
      role="group"
      aria-label={`${label}: ${clampedCurrent} of ${target} ${unit}`}
    >
      <div className="flex items-center gap-[20px] w-full">
        {/* Label */}
        <span className="text-sm-strong font-demibold text-black leading-[18px] whitespace-nowrap">
          {label}
        </span>

        {/* Progress column — 218px wide: track + scale labels below */}
        <div className="flex flex-col gap-[4px] w-[218px]">
          <div
            className="relative h-[16px] bg-pastel rounded-[16px] overflow-hidden"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={target}
            aria-valuenow={clampedCurrent}
          >
            <div
              className="absolute inset-y-0 left-0 bg-emerald rounded-[16px] transition-[width] duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xxs font-demibold text-black leading-[14px]">
              0 {unit}
            </span>
            <span className="text-xxs font-demibold text-black leading-[14px]">
              {target} {unit}
            </span>
          </div>
        </div>

        {/* Trailing goal icon */}
        <span className="shrink-0 size-[24px] flex items-center justify-center text-black ml-auto">
          {resolvedIcon}
        </span>
      </div>
    </div>
  )
}
