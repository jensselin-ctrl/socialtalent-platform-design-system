/**
 * ContentMetaRow — Horizontal metadata row for content type cards
 *
 * Shows content type icon + label, duration, sub-content count, points,
 * and an optional BETA or AI badge in a single horizontal row with pipe separators.
 *
 * Two sizes + a compact home-page "practice" type:
 *   size="normal"   — full-width content cards (16px type icon, 14px DemiBold label, 9px gap)
 *   size="compact"  — home-page practice blocks (Figma node 15729-2184): 12px icons, 12px Medium
 *                     black-75 type label, 8px gap, "Activities" text without a count
 *   type="practice" — just clock + duration (used by the home-page Practice variant)
 *
 * Props:
 *   type        'learning-path' | 'mission' | 'course' | 'practice'  — content type
 *   size        'normal' | 'compact'                                  default: 'normal'
 *   duration    string                                                — e.g. '6 hr 35 mins'
 *   count       number                                                — missions (learning-path) or courses (mission)
 *   points      number                                                — XP points (mission + course only)
 *   badge       'none' | 'beta' | 'ai'                                default: 'none'
 *   activities  number | string                                       — numeric → "N Activities"; string → literal label (e.g. "Activities"); omit → AI icon only
 *   className   string
 *
 * Layout per type (size="normal"):
 *   learning-path  [LP icon] Learning path | [clock] duration | [mission icon] N missions | [badge?]
 *   mission        [mission icon] Mission | [clock] duration | [course icon] N courses | N points | [badge?]
 *   course         [course icon] Course | [clock] duration | N points | [badge?]
 *   practice       [clock] duration
 */

import { LearningPathIcon, MissionBadgeIcon, CourseIcon, ClockIcon, AiPoweredIcon, BetaIcon } from '../Icons'

const Pipe = () => <div className="w-px h-[15px] bg-black shrink-0" aria-hidden="true" />

const TYPE_CONFIG = {
  'learning-path': {
    Icon:       LearningPathIcon,
    label:      'Learning path',
    SubIcon:    MissionBadgeIcon,
    subLabel:   (n) => `${n} mission${n !== 1 ? 's' : ''}`,
    showPoints: false,
  },
  mission: {
    Icon:       MissionBadgeIcon,
    label:      'Mission',
    SubIcon:    CourseIcon,
    subLabel:   (n) => `${n} course${n !== 1 ? 's' : ''}`,
    showPoints: true,
  },
  course: {
    Icon:       CourseIcon,
    label:      'Course',
    SubIcon:    null,
    showPoints: true,
  },
  practice: {
    Icon:       null,
    label:      null,
    SubIcon:    null,
    showPoints: false,
  },
}

export default function ContentMetaRow({
  type = 'learning-path',
  size = 'normal',
  duration = '',
  count,
  points,
  badge = 'none',
  activities,
  className = '',
}) {
  const config = TYPE_CONFIG[type] ?? TYPE_CONFIG['learning-path']
  const { Icon, label, SubIcon, subLabel, showPoints } = config

  const isCompact = size === 'compact'

  // Size-dependent tokens
  const rowGap    = isCompact ? 'gap-[8px]' : 'gap-[9px]'
  const typeIconSize = isCompact ? 12 : 16
  const subIconSize  = 12
  const typeLabelClass = isCompact
    ? 'text-xs font-medium text-black-75 leading-[14px] whitespace-nowrap'
    : 'text-sm font-demibold text-black-75 leading-[18px] whitespace-nowrap'
  const metaLabelClass = isCompact
    ? 'text-xs font-medium text-black leading-[14px] whitespace-nowrap'
    : 'text-xs font-medium text-black leading-[16px] whitespace-nowrap'

  const renderActivities = () => {
    if (activities == null) return null
    if (typeof activities === 'string') return activities
    return `${activities} ${activities === 1 ? 'Activity' : 'Activities'}`
  }

  return (
    <div className={`flex items-center ${rowGap} ${className}`}>

      {/* ── Type icon + label ──────────────────────────────────────────── */}
      {Icon && (
        <>
          <div className={`flex items-center ${rowGap} shrink-0`}>
            <Icon size={typeIconSize} />
            {label && <span className={typeLabelClass}>{label}</span>}
          </div>
          <Pipe />
        </>
      )}

      {/* ── Duration ──────────────────────────────────────────────────── */}
      <div className={`flex items-center ${rowGap} shrink-0`}>
        <ClockIcon size={12} />
        <span className={metaLabelClass}>
          {duration}
        </span>
      </div>

      {/* ── Sub-content count (missions for LP, courses for Mission) ──── */}
      {SubIcon && count != null && (
        <>
          <Pipe />
          <div className={`flex items-center ${rowGap} shrink-0`}>
            <SubIcon size={subIconSize} />
            <span className={metaLabelClass}>
              {subLabel(count)}
            </span>
          </div>
        </>
      )}

      {/* ── Points ────────────────────────────────────────────────────── */}
      {showPoints && points != null && (
        <>
          <Pipe />
          <span className={`${metaLabelClass} shrink-0`}>
            {points} points
          </span>
        </>
      )}

      {/* ── Badge ─────────────────────────────────────────────────────── */}
      {badge === 'beta' && (
        <>
          <Pipe />
          <BetaIcon />
        </>
      )}
      {badge === 'ai' && (
        <>
          <Pipe />
          <div className={`flex items-center ${rowGap} shrink-0`}>
            <AiPoweredIcon size={12} />
            {activities != null && (
              <span className={metaLabelClass}>
                {renderActivities()}
              </span>
            )}
          </div>
        </>
      )}
    </div>
  )
}
