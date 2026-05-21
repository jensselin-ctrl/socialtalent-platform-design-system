import { useState } from 'react'
import {
  MissionBadgeIcon,
  CourseIcon,
  ClockIcon,
  AiPoweredIcon,
  DropdownArrowDownIcon,
  DropdownArrowUpIcon,
} from '../Icons'
import InfoBar from './InfoBar'
import Presenter from './Presenter'
import CourseDetailsBlock from './CourseDetailsBlock'
import hollyImg from '../prototype-images/HollyFawcett.png'

/**
 * MissionDetailsBlock — content-information mission-details accordion row
 *
 * Figma node 9420-12731 — "Content information pop up / Mission block".
 * 1280px outer width with two full-width 1px black hairline rules. Closed
 * renders the eyebrow meta + title + 40px arrow-down. Open expands an 80px
 * body row (description + Skills covered + "This mission contains N courses"
 * caption on the left, Presenters include column on the right), then a
 * stacked column of `CourseDetailsBlock type="insideMission"` cards below.
 *
 * Three type variants × open/closed = 6 Figma variants:
 *   type="default"    → legacy eyebrow "Mission N | clock | course count | points | AI activities" (Montserrat values)
 *   type="new"        → small forest "New ⭐" InfoBar + 24px divider + canonical "Mission" meta (TT Hoves Pro values, no points)
 *   type="refreshed"  → small pear "Refreshed" InfoBar + 24px divider + canonical "Mission" meta
 *
 * Props:
 *   type           'default' | 'new' | 'refreshed'        default 'default'
 *   open           boolean                                 controlled
 *   defaultOpen    boolean                                 default false
 *   missionNumber  number | string                         default 1 (legacy eyebrow only)
 *   duration       string                                  default '45 mins'
 *   courseCount    number                                  default 2
 *   points         number                                  default 200 (legacy eyebrow only)
 *   activities     number                                  default 4   (legacy eyebrow only)
 *   title          string                                  default Figma copy
 *   description    string                                  default Figma copy
 *   skills         string[]                                default Figma seed (3 pills)
 *   coursesLabel   string                                  default "This mission contains {courseCount} courses"
 *   presenters     Array<{name, role, src, alt}>           — forwarded to Presenter; defaults seeded
 *   courses        Array<CourseDetailsBlockProps>          — nested course rows (type forced to insideMission)
 *   onToggle       (next: boolean) => void
 *   className      string
 */

const DEFAULT_TITLE = 'How to Screen Anyone for any Job'
const DEFAULT_DESCRIPTION =
  'Join Glen Cathey in the mission "How to Screen Anyone for Any Job," ' +
  'where you’ll master the art of evaluating candidates. This mission ' +
  'guides you through the essentials of understanding job needs and ' +
  'engaging effectively with potential candidates. You’ll learn to craft ' +
  'impactful questions and listen deeply, using tools like ChatGPT to ' +
  'enhance your screening process.'
const DEFAULT_SKILLS = ['Funnel Analytics', 'Strategic Sourcing', 'Efficiency Optimization']

const MONTSERRAT_VALUE = {
  fontFamily: 'Montserrat, sans-serif',
  fontWeight: 500,
  fontSize: '12px',
  lineHeight: '16px',
}

const Pipe = () => <div aria-hidden="true" className="w-px h-[15px] bg-black shrink-0" />

const SkillTag = ({ children }) => (
  <span className="inline-flex items-start bg-pistache border border-pistache rounded-[12.5px] px-[16px] py-[4px] text-sm font-regular text-black whitespace-nowrap leading-[18px]">
    {children}
  </span>
)

function LegacyMissionMetaRow({ missionNumber, duration, courseCount, points, activities }) {
  return (
    <div className="flex items-center gap-[9px] shrink-0">
      <div className="flex items-center gap-[9px] shrink-0">
        <MissionBadgeIcon size={16} />
        <span className="text-sm font-demibold text-black-75 leading-[18px] whitespace-nowrap">
          Mission {missionNumber}
        </span>
        <Pipe />
        <ClockIcon size={12} />
        <span className="text-black whitespace-nowrap" style={MONTSERRAT_VALUE}>{duration}</span>
        <Pipe />
        <CourseIcon size={12} />
        <span className="text-black whitespace-nowrap" style={MONTSERRAT_VALUE}>
          {courseCount} {courseCount === 1 ? 'course' : 'courses'}
        </span>
        <Pipe />
        <span className="text-black whitespace-nowrap" style={MONTSERRAT_VALUE}>{points} points</span>
      </div>
      <Pipe />
      <AiPoweredIcon size={12} />
      <span className="text-black whitespace-nowrap" style={MONTSERRAT_VALUE}>
        {activities} {activities === 1 ? 'Activity' : 'Activities'}
      </span>
    </div>
  )
}

function SpecialMissionMetaRow({ infoBarType, duration, courseCount }) {
  return (
    <div className="flex items-center gap-[16px] shrink-0">
      <InfoBar type={infoBarType} size="small" />
      <div aria-hidden="true" className="w-px h-[24px] bg-black shrink-0" />
      <div className="flex items-center gap-[9px] shrink-0">
        <MissionBadgeIcon size={16} />
        <span className="text-sm font-demibold text-black-75 leading-[18px] whitespace-nowrap">
          Mission
        </span>
        <Pipe />
        <ClockIcon size={12} />
        <span className="text-xs font-regular text-black leading-[14px] whitespace-nowrap">
          {duration}
        </span>
        <Pipe />
        <AiPoweredIcon size={12} />
        <span className="text-xs font-regular text-black leading-[14px] whitespace-nowrap">
          {courseCount} {courseCount === 1 ? 'course' : 'courses'}
        </span>
      </div>
    </div>
  )
}

const DEFAULT_PRESENTERS = [
  { name: 'Holly Fawcett', role: 'SocialTalent Expert', src: hollyImg, alt: 'Holly Fawcett' },
]

export default function MissionDetailsBlock({
  type = 'default',
  open,
  defaultOpen = false,
  missionNumber = 1,
  duration = '45 mins',
  courseCount = 2,
  points = 200,
  activities = 4,
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  skills = DEFAULT_SKILLS,
  coursesLabel,
  presenters = DEFAULT_PRESENTERS,
  courses,
  onToggle,
  className = '',
}) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen)
  const isOpen = open ?? uncontrolledOpen

  const handleToggle = () => {
    const next = !isOpen
    if (open === undefined) setUncontrolledOpen(next)
    onToggle?.(next)
  }

  const isDefault = type === 'default'
  const infoBarType = type === 'refreshed' ? 'refreshed' : 'new'

  const ArrowIcon = isOpen ? DropdownArrowUpIcon : DropdownArrowDownIcon
  const resolvedCoursesLabel =
    coursesLabel ?? `This mission contains ${courseCount} ${courseCount === 1 ? 'course' : 'courses'}`

  const header = (
    <div className="flex flex-col gap-[12px] items-start shrink-0">
      {isDefault
        ? <LegacyMissionMetaRow {...{ missionNumber, duration, courseCount, points, activities }} />
        : <SpecialMissionMetaRow {...{ infoBarType, duration, courseCount }} />
      }
      <p className="text-h4 font-demibold text-black leading-[21.9px] w-[596px]">
        {title}
      </p>
    </div>
  )

  return (
    <div className={`flex flex-col items-center gap-[22px] w-[1280px] ${className}`}>
      <div aria-hidden="true" className="h-px bg-black w-[1280px]" />

      <div className={`flex w-[1216px] ${isOpen ? 'items-end justify-between' : 'items-center gap-[581px]'}`}>
        {/* Left section */}
        <div className="flex flex-col gap-[12px] items-start shrink-0">
          {/* Header + body wrap */}
          <div className="flex flex-col gap-[12px] items-start shrink-0">
            {header}

            {isOpen && (
              <div className="flex gap-[80px] items-start shrink-0 w-[1136px]">
                {/* Description + Skills + "This mission contains N courses" */}
                <div className="flex flex-col gap-[60px] items-start shrink-0">
                  <div className="flex flex-col gap-[32px] items-start w-full">
                    <p className="text-body font-regular text-black leading-[20px] w-[596px]">
                      {description}
                    </p>

                    <div className="flex flex-col gap-[20px] items-start w-full">
                      <p className="text-accent font-demibold text-black leading-[20px] whitespace-nowrap">
                        Skills covered
                      </p>
                      <div className="flex flex-wrap gap-[12px] items-start w-full">
                        {skills.map((s) => (
                          <SkillTag key={s}>{s}</SkillTag>
                        ))}
                      </div>
                    </div>
                  </div>

                  <p className="text-h4 font-demibold text-black leading-[21.9px] w-[596px]">
                    {resolvedCoursesLabel}
                  </p>
                </div>

                {/* Presenters include */}
                <div className="flex flex-col gap-[24px] items-start shrink-0">
                  <p className="text-h4 font-demibold text-black leading-[21.9px] whitespace-nowrap">
                    Presenters include
                  </p>
                  {presenters.map((p, i) => (
                    <Presenter key={p.name ?? i} {...p} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Nested course blocks (open only) */}
          {isOpen && Array.isArray(courses) && courses.length > 0 && (
            <div className="flex flex-col items-start shrink-0">
              {courses.map((c, i) => (
                <CourseDetailsBlock key={i} {...c} type="insideMission" />
              ))}
            </div>
          )}
        </div>

        {/* Toggle arrow */}
        <button
          type="button"
          aria-label={isOpen ? 'Collapse mission details' : 'Expand mission details'}
          aria-expanded={isOpen}
          onClick={handleToggle}
          className="shrink-0 size-[40px] flex items-center justify-center cursor-pointer text-black"
        >
          <ArrowIcon size={24} />
        </button>
      </div>

      <div aria-hidden="true" className="h-px bg-black w-[1280px]" />
    </div>
  )
}
