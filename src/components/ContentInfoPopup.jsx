import { useEffect, useRef, useState } from 'react'
import { XIcon } from '../Icons'
import ContentPageTopBlock from './ContentPageTopBlock'
import MissionDetailsBlock from './MissionDetailsBlock'
import CourseDetailsBlock from './CourseDetailsBlock'
import ExploreContentBlock from './ExploreContentBlock'
import Scrollbar from './Scrollbar'
import glenImg from '../prototype-images/GlenCathey 1.png'
import hollyImg from '../prototype-images/HollyFawcett.png'
import debbieImg from '../prototype-images/DebbieDanon.png'
import edImg from '../prototype-images/EdNathanson.png'
import simonImg from '../prototype-images/SimonHaigh.png'
import lindaImg from '../prototype-images/LindaJonas.png'
import salmaImg from '../prototype-images/SalmaElWardany.png'
import maishaImg from '../prototype-images/MaishaCannon.png'

/**
 * ContentInfoPopup — content-information pop up shell
 *
 * Figma node 17648-13319 — "Content info pop up" (4 variants: LP admin / LP /
 * Mission / Course). 1444 × 886 white rounded-20 card with a 1280px-wide
 * scrollable content column on the left, and a right-side column hosting a
 * 32 px close X (top) + overlay `Scrollbar` (full-height). Padding is
 * asymmetric per Figma: 80px left, 12px right, 12px top, 8px bottom.
 *
 * Composition:
 *   • `ContentPageTopBlock` (top section) — all props are forwarded.
 *   • LP / LP admin: "This learning path includes N missions" H3 + stacked
 *     closed `MissionDetailsBlock` cards (drive via `missions`).
 *   • Mission: "This mission includes N courses" H3 + stacked closed
 *     `CourseDetailsBlock type="big"` cards (drive via `courses`) followed by
 *     a "This mission is included in these Learning Paths:" H3 + stacked
 *     `ExploreContentBlock contentType="lp"` suggestion cards (drive via
 *     `lpSuggestions`).
 *   • Course: "This course is included in these missions:" H3 + stacked
 *     `ExploreContentBlock contentType="mission"` suggestion cards (drive
 *     via `missionSuggestions`).
 *   Pass `[]` to any section prop to suppress it.
 *
 * Props:
 *   type                          ContentPageTopBlock type            default 'lp'
 *   onClose                       function — close button + Escape handler
 *   missions / missionsHeading                     LP variants only
 *   courses / coursesHeading                       Mission variant only
 *   lpSuggestions / lpSuggestionsHeading           Mission variant only
 *   missionSuggestions / missionSuggestionsHeading Course variant only
 *   ...                           every ContentPageTopBlock prop is forwarded
 *   className                     string
 */

// Seed each default mission with the nested `courses` array + `presenters`
// the `MissionDetailsBlock` accordion expands into. Without these the
// dropdown experience built in `MissionDetailsBlock` (header → body →
// stacked `CourseDetailsBlock` rows) renders empty when expanded.
const DEFAULT_MISSION_PRESENTERS = [
  { name: 'Glen Cathey', role: 'SVP, Consulting Principal, Talent Advisory and Digital Strategy', src: glenImg, alt: 'Glen Cathey' },
  { name: 'Holly Fawcett', role: 'SocialTalent Expert', src: hollyImg, alt: 'Holly Fawcett' },
]

const DEFAULT_MISSION_COURSES = [
  { title: 'Introduction to sourcing and recruiting analytics' },
  { title: 'Holding Career Conversations with Your Direct Reports to advance faster within your organisation' },
]

const DEFAULT_LP_MISSIONS = [
  {
    type: 'default',
    title: 'How to Screen Anyone for any Job',
    presenters: DEFAULT_MISSION_PRESENTERS,
    courses: DEFAULT_MISSION_COURSES,
  },
  {
    type: 'new',
    title: 'Building a Talent Pipeline',
    presenters: DEFAULT_MISSION_PRESENTERS,
    courses: DEFAULT_MISSION_COURSES,
  },
  {
    type: 'refreshed',
    title: 'Conducting Effective Interviews',
    presenters: DEFAULT_MISSION_PRESENTERS,
    courses: DEFAULT_MISSION_COURSES,
  },
]

// Mission popup: 2 nested `CourseDetailsBlock`s
const DEFAULT_MISSION_POPUP_COURSES = [
  {
    title: 'Introduction to sourcing and recruiting analytics',
    presenter: DEFAULT_MISSION_PRESENTERS[1],
  },
  {
    title: 'Level 2 of sourcing and recruiting analytics',
    courseNumber: 2,
    presenter: DEFAULT_MISSION_PRESENTERS[0],
  },
]

// "Suggested LPs / Missions" cards rendered as ExploreContentBlocks.
// LP cards (Mission popup) and Mission cards (Course popup) share the same
// shape — only the contentType + ctaLabel differ.
const DEFAULT_LP_SUGGESTIONS = [
  {
    title: 'Licensed Inclusive Leader',
    description:
      'Boost your recruiting efficiency with our Optimizing Sourcing Strategies course. ' +
      'Master advanced techniques, from funnel analytics to overcoming recruitment hurdles, ' +
      'and learn to evaluate and enhance team performance.',
    image: debbieImg,
    imageAlt: 'Debbie Danon',
    duration: '1 hr 35 mins',
    count: 2,
    activities: 6,
    presenters: [
      { src: debbieImg, alt: 'Debbie Danon' },
      { src: simonImg,  alt: 'Simon Haigh' },
      { src: lindaImg,  alt: 'Linda Jonas' },
    ],
    totalPresenters: 5,
  },
  {
    title: 'Empowered Team Dynamics',
    description:
      'Strengthen team performance with practical leadership techniques, peer feedback ' +
      'rituals, and inclusive collaboration habits — backed by data on what drives high-performing teams.',
    image: edImg,
    imageAlt: 'Ed Nathanson',
    duration: '2 hr 10 mins',
    count: 3,
    activities: 8,
    presenters: [
      { src: edImg,    alt: 'Ed Nathanson' },
      { src: salmaImg, alt: 'Salma El Wardany' },
      { src: maishaImg, alt: 'Maisha Cannon' },
    ],
    totalPresenters: 6,
  },
]

const DEFAULT_MISSION_SUGGESTIONS = DEFAULT_LP_SUGGESTIONS.map(s => ({
  ...s,
  // Mission suggestions reuse the same sample copy but drive the right-side
  // ExploreBlock toward the Mission contentType, which auto-resolves the
  // CTA label to "View mission" and reshapes the meta row.
  duration: '55 mins',
  count: 2,
}))

export default function ContentInfoPopup({
  type = 'lp',
  onClose,
  // LP / LP admin → "This learning path includes N missions"
  missions,
  missionsHeading,
  // Mission → "This mission includes N courses"
  courses,
  coursesHeading,
  // Mission → "This mission is included in these Learning Paths:"
  lpSuggestions,
  lpSuggestionsHeading,
  // Course → "This course is included in these missions:"
  missionSuggestions,
  missionSuggestionsHeading,
  className = '',
  ...topBlockProps
}) {
  const scrollRef = useRef(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [thumbRatio, setThumbRatio] = useState(1)

  const isLpFamily = type === 'lp' || type === 'lpAdmin'
  const isMission  = type === 'mission'
  const isCourse   = type === 'course'

  // LP variants: missions list
  const resolvedMissions = missions ?? (isLpFamily ? DEFAULT_LP_MISSIONS : [])
  const showMissions = resolvedMissions.length > 0
  const resolvedMissionsHeading = missionsHeading ?? (showMissions
    ? `This learning path includes ${resolvedMissions.length} missions`
    : null)

  // Mission variant: courses list + LP suggestions
  const resolvedCourses = courses ?? (isMission ? DEFAULT_MISSION_POPUP_COURSES : [])
  const showCourses = resolvedCourses.length > 0
  const resolvedCoursesHeading = coursesHeading ?? (showCourses
    ? `This mission includes ${resolvedCourses.length} courses`
    : null)

  const resolvedLpSuggestions = lpSuggestions ?? (isMission ? DEFAULT_LP_SUGGESTIONS : [])
  const showLpSuggestions = resolvedLpSuggestions.length > 0
  const resolvedLpSuggestionsHeading = lpSuggestionsHeading ??
    'This mission is included in these Learning Paths:'

  // Course variant: mission suggestions
  const resolvedMissionSuggestions = missionSuggestions ?? (isCourse ? DEFAULT_MISSION_SUGGESTIONS : [])
  const showMissionSuggestions = resolvedMissionSuggestions.length > 0
  const resolvedMissionSuggestionsHeading = missionSuggestionsHeading ??
    'This course is included in these missions:'

  // Live-updating scrollbar overlay — mirrors AiChatSidebar / FeedbackBlock
  // pattern: ResizeObserver + scroll listener recompute thumb ratio +
  // scroll progress on every change.
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const update = () => {
      const max = el.scrollHeight - el.clientHeight
      setThumbRatio(el.clientHeight / Math.max(el.scrollHeight, el.clientHeight))
      setScrollProgress(max > 0 ? el.scrollTop / max : 0)
    }
    update()
    el.addEventListener('scroll', update, { passive: true })
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => {
      el.removeEventListener('scroll', update)
      ro.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!onClose) return
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      className={[
        'bg-white rounded-[20px] flex items-end gap-[20px] pl-[80px] pr-[12px] pt-[12px] pb-[8px] w-[1444px] h-[886px]',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* ── Scrollable 1280 × 866 content column ────────────────── */}
      <div
        ref={scrollRef}
        className="w-[1280px] h-[866px] overflow-x-clip overflow-y-auto scrollbar-hide"
      >
        <div className="flex flex-col items-end gap-[80px] pt-[66px] pb-[40px]">
          <ContentPageTopBlock type={type} {...topBlockProps} />

          {showMissions && (
            <div className="flex flex-col items-start gap-[40px] w-full">
              {resolvedMissionsHeading && (
                <h3 className="text-h3 font-demibold text-black leading-[29.3px] w-full">
                  {resolvedMissionsHeading}
                </h3>
              )}
              <div className="flex flex-col items-start w-full">
                {resolvedMissions.map((m, i) => (
                  <MissionDetailsBlock key={i} {...m} />
                ))}
              </div>
            </div>
          )}

          {showCourses && (
            <div className="flex flex-col items-start gap-[40px] w-full">
              {resolvedCoursesHeading && (
                <h3 className="text-h3 font-demibold text-black leading-[29.3px] w-full">
                  {resolvedCoursesHeading}
                </h3>
              )}
              <div className="flex flex-col items-start w-full">
                {resolvedCourses.map((c, i) => (
                  <CourseDetailsBlock key={i} type="big" {...c} />
                ))}
              </div>
            </div>
          )}

          {showLpSuggestions && (
            <div className="flex flex-col items-start gap-[40px] w-full">
              {resolvedLpSuggestionsHeading && (
                <h3 className="text-h3 font-demibold text-black leading-[29.3px] w-full">
                  {resolvedLpSuggestionsHeading}
                </h3>
              )}
              <div className="flex flex-col items-start gap-[24px] w-full">
                {resolvedLpSuggestions.map((s, i) => (
                  <ExploreContentBlock
                    key={i}
                    contentType="lp"
                    {...s}
                    className={`ring-1 ring-inset ring-frost ${s.className ?? ''}`}
                  />
                ))}
              </div>
            </div>
          )}

          {showMissionSuggestions && (
            <div className="flex flex-col items-start gap-[40px] w-full">
              {resolvedMissionSuggestionsHeading && (
                <h3 className="text-h3 font-demibold text-black leading-[29.3px] w-full">
                  {resolvedMissionSuggestionsHeading}
                </h3>
              )}
              <div className="flex flex-col items-start gap-[24px] w-full">
                {resolvedMissionSuggestions.map((s, i) => (
                  <ExploreContentBlock
                    key={i}
                    contentType="mission"
                    {...s}
                    className={`ring-1 ring-inset ring-frost ${s.className ?? ''}`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Right column: close X (left of column) + overlay scrollbar (right edge) ──
          Per Figma 17648-13319 the X sits at ml-0 and the Scrollbar at ml-48
          inside a ~52 px column, so the bar reads as the popup's right edge
          and the X tucks just to its left. */}
      <div className="relative h-[866px] w-[52px] shrink-0">
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute top-[10px] left-0 size-[32px] flex items-center justify-center text-black cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black rounded"
        >
          <XIcon size={24} />
        </button>
        {/* Scrollbar.jsx sets its own `relative`, which Tailwind orders
            after `absolute` — wrap it in an absolutely-positioned span so
            the bar pins to the right edge of the column. Same gotcha noted
            in CLAUDE.md for `CloseOpenArrows`. */}
        <span className="absolute right-0 top-0 bottom-0">
          <Scrollbar
            thumbRatio={thumbRatio}
            scrollProgress={scrollProgress}
            className="h-full"
          />
        </span>
      </div>
    </div>
  )
}
