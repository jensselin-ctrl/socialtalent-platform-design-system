/**
 * ExploreBlock — Right-side action block for Learn/Explore content cards
 * (Figma node 16486-37929 "Progress explore block", 6 variants =
 * 3 contentType × 2 variation).
 *
 *   contentType: 'lp' | 'mission' | 'course'
 *   variation:   'default' | 'myContent'
 *
 * Variant matrix:
 *   - lp / default     → View CTA + 2 progress circles, no trailing action
 *   - mission / default → View CTA + 2 progress circles + DotsMenu (right)
 *   - course / default → View CTA + 1 progress circle  + DotsMenu (right)
 *   - lp      / myContent → View CTA + 2 circles + Remove (X) IconActionButton
 *   - mission / myContent → View CTA + 2 circles + Remove (X) IconActionButton
 *   - course  / myContent → View CTA + 1 circle  + Remove (X) IconActionButton
 *
 * Atomic composition:
 *   - `ProgressCircle`  (lime ring + emerald arc) — shared base for both circles
 *   - `ClockIcon`       (time circle)
 *   - `MissionBadgeIcon` (lp sub-circle: counts missions)
 *   - `CourseIcon`       (mission sub-circle: counts courses)
 *   - `Button`          — outlined emerald View CTA
 *   - `DotsMenu`        — default Mission/Course owner action menu
 *   - `IconActionButton` + `XIcon` — myContent Remove action
 *
 * The two inner badge presentations (`TimeBadge`, `CountBadge`) are private
 * sub-components — same shape as `ProgressBadge` but parametrised so the
 * sub-circle can swap its icon (MissionBadge for LP, Course for Mission)
 * without touching the shared ProgressBadge primitive.
 */

import ProgressCircle from './ProgressCircle'
import Button from './Button'
import DotsMenu from './DotsMenu'
import IconActionButton from './IconActionButton'
import { ClockIcon, MissionBadgeIcon, CourseIcon, XIcon } from '../Icons'

// ── Inner badge sub-components ────────────────────────────────────────────
// Same geometry as the existing `ProgressBadge` (68px ProgressCircle + 16px
// icon + 10px DemiBold label). Kept private here so the LP/Mission sub
// circle can pick its own icon (MissionBadge vs Course) without expanding
// `ProgressBadge`'s API for a single caller.

function TimeBadge({ progress = 0, label }) {
  return (
    <div className="relative inline-block size-[68px]">
      <ProgressCircle progress={progress} size={68} />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 text-black">
        <ClockIcon size={16} />
        <span className="text-xxs font-demibold leading-[14px]">
          {label ?? `${progress}%`}
        </span>
      </div>
    </div>
  )
}

function CountBadge({ progress = 0, label = '0/5', icon }) {
  return (
    <div className="relative inline-block size-[68px]">
      <ProgressCircle progress={progress} size={68} />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 text-black">
        {icon}
        <span className="text-xxs font-demibold leading-[14px]">{label}</span>
      </div>
    </div>
  )
}

// ── Default action-menu options per Figma spec ───────────────────────────

const MISSION_MENU_OPTIONS = [
  'Add this mission to a learning path',
  'Create new course',
]
const COURSE_MENU_OPTIONS = [
  'Create new course',
  'Give feedback',
]

// ── Main component ───────────────────────────────────────────────────────

export default function ExploreBlock({
  contentType = 'lp',
  variation = 'default',
  // Time circle
  timeProgress = 0,
  timeLabel,
  // Sub-content circle (LP/Mission only)
  subProgress = 0,
  subCurrent = 0,
  subTotal = 5,
  subLabel,
  // CTA
  ctaLabel,
  onView,
  // Default-mode owner actions (mission / course)
  missionMenuOptions = MISSION_MENU_OPTIONS,
  courseMenuOptions = COURSE_MENU_OPTIONS,
  onMenuSelect,
  // myContent remove action
  onRemove,
  className = '',
}) {
  const isLp      = contentType === 'lp'
  const isMission = contentType === 'mission'
  const isCourse  = contentType === 'course'
  const isMy      = variation === 'myContent'

  // Course only ever shows the time circle. LP + Mission also show a
  // sub-content count circle (missions in LP, courses in Mission).
  const showSubCircle = isLp || isMission

  const defaultViewLabel =
    isLp      ? 'View learning path' :
    isMission ? 'View mission'       :
                'View course'
  const viewLabel = ctaLabel ?? defaultViewLabel

  const subIcon = isLp
    ? <MissionBadgeIcon size={16} />
    : <CourseIcon size={16} />
  const resolvedSubLabel = subLabel ?? `${subCurrent}/${subTotal}`

  // Fixed 176 px CTA across every variant so the View pill lines up
  // vertically when blocks are stacked / placed side-by-side. The Figma
  // source uses `w-full` on a couple of variants (mission/default and
  // lp/myContent) only because their parent flexes have different widths;
  // the unified 236 px row used below makes that distinction unnecessary.
  const cta = (
    <Button variant="secondary" onClick={onView} className="w-[176px]">
      {viewLabel}
    </Button>
  )

  // Cluster: View CTA stacked above the row of progress circles.
  // Wrapped in `h-full justify-center` so it vertically centres inside
  // the 189 px row even when the trailing slot (dots / X) is anchored
  // to the top via the outer `items-start`. Matches the Figma source
  // where every variant uses an inner `flex-col h-full justify-center`
  // wrapper around the CTA + circles.
  const cluster = (
    <div className="flex flex-col h-full justify-center">
      <div className="flex flex-col gap-[24px] items-center">
        {cta}
        <div className="flex gap-[40px]">
          <TimeBadge progress={timeProgress} label={timeLabel} />
          {showSubCircle && (
            <CountBadge progress={subProgress} label={resolvedSubLabel} icon={subIcon} />
          )}
        </div>
      </div>
    </div>
  )

  // Trailing action: Remove (myContent) or DotsMenu (default mission/course).
  let trailing = null
  if (isMy) {
    trailing = (
      <IconActionButton
        size="normal"
        icon={<XIcon size={20} />}
        label="Remove"
        onClick={onRemove}
      />
    )
  } else if (isMission || isCourse) {
    const options = isMission ? missionMenuOptions : courseMenuOptions
    trailing = (
      <div className="size-[40px] shrink-0">
        <DotsMenu options={options} onSelect={onMenuSelect} size={40} />
      </div>
    )
  }

  // Unified 236 px row for every variant — cluster pinned left, trailing
  // slot pinned right (or empty for `lp/default`). Keeps the View CTA at
  // the same x-position across all 6 variants when they're stacked or
  // placed in a grid, so columns/rows align without per-variant tweaks.
  return (
    <div className={`flex h-[189px] w-[236px] items-start justify-between ${className}`}>
      {cluster}
      {trailing}
    </div>
  )
}
