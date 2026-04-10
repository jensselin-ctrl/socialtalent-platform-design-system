/**
 * ContentMetaRow — Horizontal metadata row for content type cards
 *
 * Shows content type icon + label, duration, sub-content count, points,
 * and an optional BETA or AI badge in a single horizontal row with pipe separators.
 *
 * Props:
 *   type        'learning-path' | 'mission' | 'course'   — content type
 *   duration    string                                    — e.g. '6 hr 35 mins'
 *   count       number                                    — missions (learning-path) or courses (mission)
 *   points      number                                    — XP points (mission + course only)
 *   badge       'none' | 'beta' | 'ai'                   — trailing indicator   default: 'none'
 *   activities  number                                    — activity count shown when badge='ai'
 *   className   string
 *
 * Layout per type:
 *   learning-path  [LP icon] Learning path | [clock] duration | [mission icon] N missions | [badge?]
 *   mission        [mission icon] Mission | [clock] duration | [course icon] N courses | N points | [badge?]
 *   course         [course icon] Course | [clock] duration | N points | [badge?]
 */

import { LearningPathIcon, MissionBadgeIcon, CourseIcon, ClockIcon, AiPoweredIcon, BetaIcon } from '../Icons'

const Pipe = () => <div className="w-px h-[15px] bg-black shrink-0" aria-hidden="true" />

const TYPE_CONFIG = {
  'learning-path': {
    Icon:       LearningPathIcon,
    iconSize:   16,
    label:      'Learning path',
    SubIcon:    MissionBadgeIcon,
    subSize:    12,
    subLabel:   (n) => `${n} mission${n !== 1 ? 's' : ''}`,
    showPoints: false,
  },
  mission: {
    Icon:       MissionBadgeIcon,
    iconSize:   16,
    label:      'Mission',
    SubIcon:    CourseIcon,
    subSize:    12,
    subLabel:   (n) => `${n} course${n !== 1 ? 's' : ''}`,
    showPoints: true,
  },
  course: {
    Icon:       CourseIcon,
    iconSize:   16,
    label:      'Course',
    SubIcon:    null,
    showPoints: true,
  },
}

export default function ContentMetaRow({
  type = 'learning-path',
  duration = '',
  count,
  points,
  badge = 'none',
  activities,
  className = '',
}) {
  const config = TYPE_CONFIG[type] ?? TYPE_CONFIG['learning-path']
  const { Icon, iconSize, label, SubIcon, subSize, subLabel, showPoints } = config

  return (
    <div className={`flex items-center gap-[9px] ${className}`}>

      {/* ── Type icon + label ──────────────────────────────────────────── */}
      <div className="flex items-center gap-[9px] shrink-0">
        <Icon size={iconSize} />
        <span className="text-sm font-demibold text-black-75 leading-[18px] whitespace-nowrap">
          {label}
        </span>
      </div>

      <Pipe />

      {/* ── Duration ──────────────────────────────────────────────────── */}
      <div className="flex items-center gap-[9px] shrink-0">
        <ClockIcon size={12} />
        <span className="text-xs font-medium text-black leading-[16px] whitespace-nowrap">
          {duration}
        </span>
      </div>

      {/* ── Sub-content count (missions for LP, courses for Mission) ──── */}
      {SubIcon && count != null && (
        <>
          <Pipe />
          <div className="flex items-center gap-[9px] shrink-0">
            <SubIcon size={subSize} />
            <span className="text-xs font-medium text-black leading-[16px] whitespace-nowrap">
              {subLabel(count)}
            </span>
          </div>
        </>
      )}

      {/* ── Points ────────────────────────────────────────────────────── */}
      {showPoints && points != null && (
        <>
          <Pipe />
          <span className="text-xs font-medium text-black leading-[16px] whitespace-nowrap shrink-0">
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
          <div className="flex items-center gap-[9px] shrink-0">
            <AiPoweredIcon size={12} />
            {activities != null && (
              <span className="text-xs font-medium text-black leading-[16px] whitespace-nowrap">
                {activities} {activities === 1 ? 'Activity' : 'Activities'}
              </span>
            )}
          </div>
        </>
      )}
    </div>
  )
}
