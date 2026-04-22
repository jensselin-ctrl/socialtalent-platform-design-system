/**
 * WeeklyGoalCard — Weekly goal block + streak summary
 *
 * Figma node 1752-4608 ("Weekly goal on its own"). Composes
 * `WeeklyGoalBlock` (411×65 frost pill showing goal progress) with
 * a two-up streak row below (Current streak / Best streak) — each
 * streak card is a 40px frost pill with an 18px DemiBold count and
 * a 12px Medium caption, sharing the 411px column width with an
 * 8px gap.
 *
 * Props
 *   label              string   — weekly-goal label. Default: "Weekly Goal"
 *   current            number   — current progress. Default: 0
 *   target             number   — target goal. Default: 30
 *   unit               string   — progress scale unit. Default: "min"
 *   icon               ReactNode — custom goal icon
 *   currentStreak      number   — current-streak count. Default: 0
 *   bestStreak         number   — best-streak count. Default: 0
 *   currentStreakLabel string   — Default: "Current streak"
 *   bestStreakLabel    string   — Default: "Best streak"
 *   className          string
 *
 * Usage
 *   <WeeklyGoalCard current={15} target={30} currentStreak={2} bestStreak={5} />
 */

import WeeklyGoalBlock from './WeeklyGoalBlock'

function StreakPill({ count, label }) {
  return (
    <div className="flex-1 min-w-0 h-[40px] bg-frost rounded-[5px] px-[40px] py-[8px] flex items-center justify-center">
      <div className="flex items-center justify-center gap-[6px] whitespace-nowrap">
        <span className="text-h4 font-demibold text-black leading-[21.9px]">
          {count}
        </span>
        <span className="text-xs font-medium text-black leading-[14px]">
          {label}
        </span>
      </div>
    </div>
  )
}

export default function WeeklyGoalCard({
  label = 'Weekly Goal',
  current = 0,
  target = 30,
  unit = 'min',
  icon,
  currentStreak = 0,
  bestStreak = 0,
  currentStreakLabel = 'Current streak',
  bestStreakLabel = 'Best streak',
  className = '',
}) {
  return (
    <div
      className={[
        // 411px column with an 8px stack gap — matches Figma.
        'w-[411px] flex flex-col gap-[8px]',
        className,
      ].filter(Boolean).join(' ')}
    >
      <WeeklyGoalBlock
        label={label}
        current={current}
        target={target}
        unit={unit}
        icon={icon}
      />

      <div className="flex items-start gap-[8px] w-full">
        <StreakPill count={currentStreak} label={currentStreakLabel} />
        <StreakPill count={bestStreak} label={bestStreakLabel} />
      </div>
    </div>
  )
}
