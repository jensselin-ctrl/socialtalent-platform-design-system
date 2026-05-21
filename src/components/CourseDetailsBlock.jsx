import { useState } from 'react'
import {
  CourseIcon,
  ClockIcon,
  AiPoweredIcon,
  DropdownArrowDownIcon,
  DropdownArrowUpIcon,
} from '../Icons'
import InfoBar from './InfoBar'
import Presenter from './Presenter'

/**
 * CourseDetailsBlock — content-information course-details accordion row
 *
 * Figma node 9423-13142 — "Content information pop up / Course block".
 * Collapsible course row inside the content-information pop up.
 *
 *   type="big"            — 1280px outer / 1216px content column (top-level page card)
 *   type="insideMission"  — 1136px outer / 1072px content column (nested inside a mission card)
 *
 * Two state attributes — `open` and `newTag` — produce 8 Figma variants:
 *   closed              → eyebrow ("Course N" or New chip + "Course") + meta + title + arrow-down
 *   open                → same header + 80px body row (description + Skills covered + Presenters include) + arrow-up
 *
 * When `newTag` is true the eyebrow swaps to a small forest "New ⭐"
 * `InfoBar size="small"` + 24px hairline divider + canonical `Course` meta
 * row (TT Hoves Pro values); otherwise the eyebrow renders the legacy
 * "Course N | clock | points | AI activities" row with Montserrat Medium
 * values per the Figma.
 *
 * Props:
 *   type         'big' | 'insideMission'   default 'big'
 *   open         boolean                    controlled; falls back to uncontrolled via defaultOpen
 *   defaultOpen  boolean                    default false
 *   newTag       boolean                    default false
 *   courseNumber number | string            default 1   — appended after "Course"
 *   duration     string                     default '30 mins' (legacy) / '25 mins' (newTag)
 *   points       number                     default 90  — only rendered on legacy eyebrow
 *   activities   number                     default 2
 *   title        string                     default Figma copy
 *   description  string                     default Figma copy
 *   skills       string[]                   default ['Funnel Analytics', 'Strategic Sourcing']
 *   presenter    { name, role, src, alt }   forwarded to <Presenter />
 *   onToggle     (next: boolean) => void
 *   className    string
 */

const DEFAULT_TITLE = 'Introduction to sourcing and recruiting analytics'
const DEFAULT_DESCRIPTION =
  'Join Glen Cathey in the mission "How to Screen Anyone for Any Job," ' +
  'where you’ll master the art of evaluating candidates. This mission ' +
  'guides you through the essentials of understanding job needs and ' +
  'engaging effectively with potential candidates. You’ll learn to craft ' +
  'impactful questions and listen deeply, using tools like ChatGPT to enhance ' +
  'your screening process.'
const DEFAULT_SKILLS = ['Funnel Analytics', 'Strategic Sourcing']

const Pipe = () => <div aria-hidden="true" className="w-px h-[15px] bg-black shrink-0" />

const SkillTag = ({ children }) => (
  <span className="inline-flex items-start bg-pistache border border-pistache rounded-[12.5px] px-[16px] py-[4px] text-sm font-regular text-black whitespace-nowrap leading-[18px]">
    {children}
  </span>
)

const MONTSERRAT_VALUE = { fontFamily: 'Montserrat, sans-serif', fontWeight: 500, fontSize: '12px', lineHeight: '16px' }

function LegacyMetaRow({ courseNumber, duration, points, activities }) {
  return (
    <div className="flex items-center gap-[9px] shrink-0">
      <div className="flex items-center gap-[9px] shrink-0">
        <CourseIcon size={16} />
        <span className="text-sm font-demibold text-black-75 leading-[18px] whitespace-nowrap">
          Course {courseNumber}
        </span>
        <Pipe />
        <ClockIcon size={12} />
        <span className="text-black whitespace-nowrap" style={MONTSERRAT_VALUE}>
          {duration}
        </span>
        <Pipe />
        <span className="text-black whitespace-nowrap" style={MONTSERRAT_VALUE}>
          {points} points
        </span>
      </div>
      <Pipe />
      <AiPoweredIcon size={12} />
      <span className="text-black whitespace-nowrap" style={MONTSERRAT_VALUE}>
        {activities} {activities === 1 ? 'Activity' : 'Activities'}
      </span>
    </div>
  )
}

function NewTagMetaRow({ duration, activities }) {
  return (
    <div className="flex items-center gap-[16px] shrink-0">
      <InfoBar type="new" size="small" />
      <div aria-hidden="true" className="w-px h-[24px] bg-black shrink-0" />
      <div className="flex items-center gap-[9px] shrink-0">
        <CourseIcon size={16} />
        <span className="text-sm font-demibold text-black-75 leading-[18px] whitespace-nowrap">
          Course
        </span>
        <Pipe />
        <ClockIcon size={12} />
        <span className="text-xs font-regular text-black leading-[14px] whitespace-nowrap">
          {duration}
        </span>
        <Pipe />
        <AiPoweredIcon size={12} />
        <span className="text-xs font-regular text-black leading-[14px] whitespace-nowrap">
          {activities} {activities === 1 ? 'Activity' : 'Activities'}
        </span>
      </div>
    </div>
  )
}

export default function CourseDetailsBlock({
  type = 'big',
  open,
  defaultOpen = false,
  newTag = false,
  courseNumber = 1,
  duration,
  points = 90,
  activities = 2,
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  skills = DEFAULT_SKILLS,
  presenter,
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

  const isInsideMission = type === 'insideMission'
  const outerWidth   = isInsideMission ? 'w-[1136px]' : 'w-[1280px]'
  const contentWidth = isInsideMission ? 'w-[1072px]' : 'w-[1216px]'
  const descWidth    = isInsideMission && isOpen ? 'w-[492px]' : 'w-[596px]'
  const titleWidth   = 'w-[596px]'

  const effectiveDuration = duration ?? (newTag ? '25 mins' : '30 mins')

  const ArrowIcon = isOpen ? DropdownArrowUpIcon : DropdownArrowDownIcon

  const header = (
    <div className="flex flex-col gap-[12px] items-start shrink-0">
      {newTag
        ? <NewTagMetaRow duration={effectiveDuration} activities={activities} />
        : <LegacyMetaRow courseNumber={courseNumber} duration={effectiveDuration} points={points} activities={activities} />
      }
      <p className={`text-h4 font-demibold text-black leading-[21.9px] ${titleWidth}`}>
        {title}
      </p>
    </div>
  )

  return (
    <div className={`flex flex-col items-center gap-[22px] ${outerWidth} ${className}`}>
      {/* Top hairline divider */}
      <div aria-hidden="true" className={`h-px bg-black ${outerWidth}`} />

      <div className={`flex justify-between ${contentWidth} ${isOpen ? 'items-end' : 'items-center'}`}>
        {/* Left column */}
        <div className={`flex flex-col shrink-0 ${isOpen ? 'gap-[12px] items-start' : 'gap-[12px] items-start'}`}>
          {header}

          {isOpen && (
            <div className="flex gap-[80px] items-start shrink-0">
              {/* Description + Skills */}
              <div className="flex flex-col gap-[32px] items-start shrink-0">
                <p className={`text-body font-regular text-black leading-[20px] ${descWidth}`}>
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

              {/* Presenters include */}
              <div className="flex flex-col gap-[24px] items-start shrink-0">
                <p className="text-h4 font-demibold text-black leading-[21.9px] whitespace-nowrap">
                  Presenters include
                </p>
                <Presenter
                  src={presenter?.src}
                  alt={presenter?.alt}
                  name={presenter?.name}
                  role={presenter?.role}
                />
              </div>
            </div>
          )}
        </div>

        {/* Toggle arrow */}
        <button
          type="button"
          aria-label={isOpen ? 'Collapse course details' : 'Expand course details'}
          aria-expanded={isOpen}
          onClick={handleToggle}
          className="shrink-0 size-[40px] flex items-center justify-center cursor-pointer text-black"
        >
          <ArrowIcon size={24} />
        </button>
      </div>

      {/* Bottom hairline divider */}
      <div aria-hidden="true" className={`h-px bg-black ${outerWidth}`} />
    </div>
  )
}
