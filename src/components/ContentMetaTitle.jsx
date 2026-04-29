/**
 * ContentMetaTitle — stacked content type-title + meta block
 * (Figma node 7684-9844 "Title newest content block", 9 variants).
 *
 * Two-line layout used on content cards (e.g. the home-page "Newest
 * released content" widget):
 *
 *   - Row 1: 16px content-type icon + 14px DemiBold black-75 type
 *            label ("Learning path" / "Mission" / "Course").
 *   - Row 2: indented 24px (so it lines up under the start of the
 *            type label, not the leading icon). Holds duration with
 *            a 10px clock, a 1px hairline, then one of three
 *            trailing variants:
 *              * default — sub-content count or points
 *              * beta    — `BetaIcon` chip
 *              * ai      — 12px `AiPoweredIcon` + "Activities" text
 *
 * Trailing default per type (matches `ContentMetaRow`'s
 * sub-content convention):
 *   - learning-path → MissionBadge + "{count} missions"
 *   - mission       → CourseIcon   + "{count} Courses"
 *   - course        → "{points} Points" (no sub-icon)
 *
 * Atomic composition: pure assembly of existing icons —
 * `LearningPathIcon` / `MissionBadgeIcon` / `CourseIcon` /
 * `ClockIcon` / `AiPoweredIcon` / `BetaIcon`. Same icon mapping as
 * `ContentMetaRow` so the two stay in sync visually whenever a
 * card swaps between the inline (one-line) and stacked
 * (two-line) presentations.
 *
 * Width: 261px per Figma — pass `width` to override.
 */

import {
  LearningPathIcon,
  MissionBadgeIcon,
  CourseIcon,
  ClockIcon,
  AiPoweredIcon,
  BetaIcon,
} from '../Icons'

const TYPE_CONFIG = {
  'learning-path': {
    Icon:    LearningPathIcon,
    label:   'Learning path',
    SubIcon: MissionBadgeIcon,
    subWord: 'missions',
  },
  mission: {
    Icon:    MissionBadgeIcon,
    label:   'Mission',
    SubIcon: CourseIcon,
    subWord: 'Courses',
  },
  course: {
    Icon:    CourseIcon,
    label:   'Course',
    SubIcon: null,
    subWord: null,
  },
}

export default function ContentMetaTitle({
  type = 'learning-path',
  duration = '',
  count,
  points,
  badge = 'none', // 'none' | 'beta' | 'ai'
  activitiesLabel = 'Activities',
  width = 261,
  className = '',
}) {
  const config = TYPE_CONFIG[type] ?? TYPE_CONFIG['learning-path']
  const { Icon, label, SubIcon, subWord } = config

  // Trailing element (after duration + hairline). Beta wins over ai
  // wins over default, mirroring ContentMetaRow.
  let trailing = null
  if (badge === 'beta') {
    trailing = <BetaIcon />
  } else if (badge === 'ai') {
    trailing = (
      <>
        <AiPoweredIcon size={12} />
        <span className="text-xxs font-regular leading-[14px] text-black whitespace-nowrap">
          {activitiesLabel}
        </span>
      </>
    )
  } else if (type === 'course' && points != null) {
    trailing = (
      <span className="text-xxs font-regular leading-[14px] text-black whitespace-nowrap">
        {`${points} Points`}
      </span>
    )
  } else if (SubIcon && count != null) {
    trailing = (
      <>
        <SubIcon size={10} />
        <span className="text-xxs font-regular leading-[14px] text-black whitespace-nowrap">
          {`${count} ${subWord}`}
        </span>
      </>
    )
  }

  return (
    <div
      className={`flex flex-col gap-[4px] items-start ${className}`}
      style={{ width }}
    >
      {/* Row 1 — type icon + DemiBold label */}
      <div className="flex gap-[8px] items-center">
        {Icon && <Icon size={16} className="text-black-75" />}
        <p className="text-sm-strong font-demibold leading-[18px] text-black-75 whitespace-nowrap">
          {label}
        </p>
      </div>

      {/* Row 2 — indented 24px to align under the type label */}
      <div className="flex gap-[8px] items-center px-[24px]">
        <ClockIcon size={10} />
        <span className="text-xxs font-regular leading-[14px] text-black whitespace-nowrap">
          {duration}
        </span>
        <span className="w-px h-[12px] bg-black" aria-hidden="true" />
        {trailing}
      </div>
    </div>
  )
}
