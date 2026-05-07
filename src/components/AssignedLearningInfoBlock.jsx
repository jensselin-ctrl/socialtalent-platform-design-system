/**
 * AssignedLearningInfoBlock — "Currently assigned learning path / program"
 * info block (Figma node 1724-3179, 18 variants).
 *
 * Self-contained metadata + progress block used inside the home-page
 * Assigned-learning surface. 413px wide content (no card chrome —
 * pair with `HiringBlock` or another shell when used in a card).
 *
 * Variant matrix (2 × 3 × 3 = 18):
 *   - `type`           : 'learningPath' | 'program'
 *   - `state`          : 'start' | 'ongoing' | 'complete'
 *   - modifier (orthogonal — only one at a time per Figma):
 *     - `beta`         : boolean — adds 16×42 `BetaIcon` + 1px
 *                         vertical divider before the due-date meta
 *     - `brand`        : `PresentedByBadge` logo key — when set the
 *                         header swaps to a co-brand layout
 *                         (PresentedByBadge + 40px vertical divider
 *                         + 2-line "My currently / assigned …"
 *                         eyebrow above the H4 title)
 *
 * Atomic composition — no new visual primitives:
 *   • `ProgressBar` — pastel/emerald horizontal bars (`flex-1`
 *     fills the row width left over after the icon + label cluster)
 *   • `ClockIcon` — time-left row leading icon
 *   • `MissionBadgeIcon` (LP) / `LearningPathIcon` (Program) —
 *     units-completed row leading icon
 *   • `BetaIcon` — beta meta badge
 *   • `PresentedByBadge` — co-brand pill in the custom-content layout
 *
 * Props:
 *   type           'learningPath' | 'program'   default: 'learningPath'
 *   state          'start' | 'ongoing' | 'complete'
 *                                                default: 'start'
 *   beta           boolean                       default: false
 *   brand          'ericsson' | 'accenture' |
 *                  'avanade' | 'cloudnova' |
 *                  'equinix'                     default: undefined
 *
 *   title          string             — H4 course / program title
 *   dueDate        ReactNode | string — meta-line text after
 *                                       "Complete before:". Default
 *                                       renders 19th Dec 2023 with
 *                                       a superscript "th"
 *
 *   timeLeft       string  — e.g. "3 hr 25 mins left"; defaults
 *                            per state
 *   timePercent    number 0-100 — defaults per state
 *
 *   unitsTotal     number  — denominator for the units row
 *                            default: 4
 *   unitsCompleted number  — numerator; defaults per state
 *   unitsPercent   number 0-100 — bar fill; defaults per state
 *
 *   width          number  — outer width in px
 *                            default: 413
 *   className      string
 */

import ProgressBar from './ProgressBar'
import PresentedByBadge from './PresentedByBadge'
import {
  ClockIcon,
  MissionBadgeIcon,
  LearningPathIcon,
  BetaIcon,
} from '../Icons'

function ProgressRow({ icon, label, percent }) {
  return (
    <div className="flex gap-[9px] items-center w-full">
      <div className="flex gap-[10px] items-center shrink-0">
        {icon}
        <p className="text-accent font-demibold leading-[20px] text-black whitespace-nowrap">
          {label}
        </p>
      </div>
      <ProgressBar progress={percent} className="flex-1" />
      <p className="text-accent font-demibold leading-[20px] text-black whitespace-nowrap shrink-0">
        {percent}%
      </p>
    </div>
  )
}

const DEFAULT_DUE_DATE = (
  <>
    Complete before: 19
    <sup className="text-[9px] align-baseline">th</sup>
    {' '}Dec 2023
  </>
)

export default function AssignedLearningInfoBlock({
  type = 'learningPath',
  state = 'start',
  beta = false,
  brand,

  title = 'How to write your CV for an internal position',
  dueDate = DEFAULT_DUE_DATE,

  timeLeft,
  timePercent,

  unitsTotal = 4,
  unitsCompleted,
  unitsPercent,

  width = 413,
  className = '',
}) {
  const isProgram = type === 'program'
  const isStart = state === 'start'
  const isComplete = state === 'complete'

  // Per-state defaults so the common case is a one-liner.
  const resolvedTimeLeft = timeLeft ?? (
    isComplete ? '0 mins left' :
    isStart ? '3 hr 25 mins left' :
    '1 hr 55 mins left'
  )
  const resolvedTimePct = timePercent ?? (
    isComplete ? 100 : isStart ? 0 : 47
  )
  const resolvedUnits = unitsCompleted ?? (
    isComplete ? unitsTotal : isStart ? 0 : 2
  )
  const resolvedUnitsPct = unitsPercent ?? (
    isComplete ? 100 : isStart ? 0 : 50
  )

  const eyebrow = isProgram
    ? 'My currently assigned program'
    : 'My currently assigned learning path'

  const unitsNoun = isProgram ? 'Learning Paths' : 'Missions'
  const unitsLabel = `${resolvedUnits}/${unitsTotal} ${unitsNoun} completed`
  const UnitsIcon = isProgram ? LearningPathIcon : MissionBadgeIcon

  return (
    <div
      className={[
        'flex flex-col gap-[36px] items-start',
        className,
      ].filter(Boolean).join(' ')}
      style={{ width: `${width}px` }}
    >
      {/* Header — eyebrow + H4 title + meta line.
          When `brand` is set we swap to the custom-content layout
          where the eyebrow sits next to a `PresentedByBadge` pill +
          1px vertical divider, with the H4 title underneath. */}
      <div className="flex flex-col gap-[6px] items-start w-full">
        {brand ? (
          <div className="flex flex-col gap-[12px] items-start w-full">
            <div className="flex gap-[24px] items-center">
              <PresentedByBadge logo={brand} />
              <div className="w-px h-[40px] bg-black-50" />
              <p className="text-sm-strong font-demibold leading-[18px] text-black-75 whitespace-pre">
                {`My currently\nassigned ${isProgram ? 'program' : 'learning path'}`}
              </p>
            </div>
            <h4 className="text-h4 font-demibold leading-[21.9px] text-black w-full">
              {title}
            </h4>
          </div>
        ) : (
          <>
            <p className="text-sm-strong font-demibold leading-[18px] text-black-75 whitespace-nowrap">
              {eyebrow}
            </p>
            <h4 className="text-h4 font-demibold leading-[21.9px] text-black w-full">
              {title}
            </h4>
          </>
        )}

        {/* Meta line — optional Beta badge + due date.
            Beta and brand modifiers are mutually exclusive per the
            Figma frame, so we only render the badge when `beta` is
            set (the brand variant doesn't show it). */}
        <div className="flex gap-[10px] items-center">
          {beta && (
            <>
              <BetaIcon />
              <div className="w-px h-[15px] bg-black-50" />
            </>
          )}
          <p className="text-sm-strong font-demibold leading-[18px] text-black whitespace-nowrap">
            {dueDate}
          </p>
        </div>
      </div>

      {/* Progress rows — time left + units completed. */}
      <div className="flex flex-col gap-[30px] items-start w-full">
        <ProgressRow
          icon={<ClockIcon size={32} />}
          label={resolvedTimeLeft}
          percent={resolvedTimePct}
        />
        <ProgressRow
          icon={<UnitsIcon size={32} />}
          label={unitsLabel}
          percent={resolvedUnitsPct}
        />
      </div>
    </div>
  )
}
