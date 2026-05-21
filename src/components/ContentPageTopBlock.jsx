import { BetaIcon, UserIcon } from '../Icons'
import PlayFilledSvg from '../Icons/svg/play-filled.svg?react'
import Button from './Button'
import ContentMetaRow from './ContentMetaRow'
import LevelLabel from './LevelLabel'
import ProgressBadge from './ProgressBadge'
import CsatScore from './CsatScore'
import Presenter from './Presenter'
import InfoBar from './InfoBar'
import PresentedByBadge from './PresentedByBadge'
import maishaImg from '../prototype-images/MaishaCannon.png'
import glenImg from '../prototype-images/GlenCathey 1.png'
import hollyImg from '../prototype-images/HollyFawcett.png'
import lisaImg from '../prototype-images/lisaluxx.png'

/**
 * ContentPageTopBlock — content-information pop up top section
 *
 * Figma node 9795-42737 — "Content pace top contnent" (sic; original Figma
 * naming preserved). 1280px two-column layout for the hero/meta region of
 * the content-information pop up.
 *
 * Type matrix — 16 variants = 4 type × 2 newTag × 2 coBranding × 2 beta:
 *   type="lp"        — Learning path with 2 progress badges, "Play this learning path" CTA
 *   type="lpAdmin"   — LP + leading outlined "Assign to learners" CTA above the play CTA
 *   type="mission"   — Mission with 1 progress badge, "Play this mission" CTA
 *   type="course"    — Course with 1 progress badge, "Play this course" CTA
 *
 * Tagging axes mirror `SpecialTagRow`: combinations of `coBranding`,
 * `newTag` and `beta` add leading chips to the eyebrow + a vertical 1px
 * black hairline divider before the canonical meta row. Divider height is
 * 40px when `coBranding` is set (matches `PresentedByBadge`), otherwise
 * 24px (matches the small `InfoBar` / `BetaIcon` chip height). Outer gap
 * is 20px when `coBranding` is set, 16px otherwise.
 *
 * Props:
 *   type                'lp' | 'lpAdmin' | 'mission' | 'course'   default 'lp'
 *   newTag              boolean
 *   beta                boolean
 *   coBranding          boolean
 *   coBrandingLogo      PresentedByBadge logo key                  default 'ericsson'
 *   title               string                                     H2 40/48 DemiBold
 *   description         string
 *   duration            string                                     'X hr Y mins'
 *   count               number                                     2 — missions (lp) / courses (mission); ignored on tagged eyebrow + course
 *   activities          number                                     6 — AI activities trailer
 *   level               LevelLabel key                             'fundamentals'
 *   progressPercent     number                                     0
 *   challengeProgress   [done, total] | null                       default [0, 5] for LP / null for Mission/Course
 *   targetRoles         string[]                                   default Figma seed
 *   skills              string[]                                   default Figma seed
 *   whatYouLearn        string[]                                   default Figma seed (4 bullets)
 *   heroSrc             string
 *   heroAlt             string
 *   ctaLabel            string                                     overrides per-type default
 *   csatPercent         number                                     96
 *   presenters          Array<{name, role, src, alt}>              default Figma seed
 *   morePresentersCount number                                     8 — renders "+ N more" tail when > 0
 *   onPlay              function
 *   onAssignToLearners  function                                   admin only — required to show the assign CTA
 *   className           string
 */

const DEFAULT_TITLE = 'Optimizing Sourcing Strategies'
const DEFAULT_DESCRIPTION =
  'Boost your recruiting efficiency with our Optimizing Sourcing Strategies course. ' +
  'Master advanced techniques, from funnel analytics to overcoming recruitment hurdles, ' +
  'and learn to evaluate and enhance team performance.'
const DEFAULT_TARGET_ROLES_FULL = [
  'Talent Acquisition Specialists',
  'Recruitment Managers',
  'Sourcing Analysts',
  'Hiring Managers',
]
const DEFAULT_TARGET_ROLES_MISSION = [
  'Talent Acquisition Specialists',
  'Recruitment Managers',
  'Hiring Managers',
]
const DEFAULT_TARGET_ROLES_COURSE = [
  'Talent Acquisition Specialists',
  'Recruitment Managers',
]
const DEFAULT_SKILLS_FULL = [
  'Funnel Analytics',
  'Strategic Sourcing',
  'Data-Driven Decision Making',
  'Problem Solving in Recruitment',
  'Performance Evaluation',
  'Efficiency Optimization',
]
const DEFAULT_SKILLS_MISSION = [
  'Funnel Analytics',
  'Strategic Sourcing',
  'Data-Driven Decision Making',
]
const DEFAULT_SKILLS_COURSE = [
  'Funnel Analytics',
  'Strategic Sourcing',
]
const DEFAULT_WHAT_FULL = [
  'Implement skill-first hiring practices to effectively source, interview, assess, and integrate talent into your organization.',
  'Apply effective interviewing techniques to attract and evaluate top talent, including defining clear criteria, utilizing behavioral questions, and mitigating common biases.',
  'Develop comprehensive candidate assessment strategies by leveraging various tools and designing effective processes to ensure high-quality hires.',
  'Elevate your role from Talent Advisor to Talent Business Partner by enhancing your skills, knowledge, and strategic approach to recruitment.',
]
const DEFAULT_WHAT_MISSION = DEFAULT_WHAT_FULL.slice(0, 3)
const DEFAULT_WHAT_COURSE = DEFAULT_WHAT_FULL.slice(0, 2)

const DEFAULT_PRESENTERS_FULL = [
  { name: 'Maisha Cannon', role: 'SocialTalent Expert', src: maishaImg, alt: 'Maisha Cannon' },
  { name: 'Glen Cathey',  role: 'SVP, Consulting Principal, Talent Advisory and Digital Strategy', src: glenImg, alt: 'Glen Cathey' },
  { name: 'Holly Fawcett', role: 'SocialTalent Expert', src: hollyImg, alt: 'Holly Fawcett' },
  { name: 'Maisha Cannon', role: 'SocialTalent Expert', src: maishaImg, alt: 'Maisha Cannon' },
  { name: 'Lisa Luxx', role: 'SocialTalent Expert', src: lisaImg, alt: 'Lisa Luxx' },
]
const DEFAULT_PRESENTERS_MISSION = DEFAULT_PRESENTERS_FULL.slice(0, 3)
const DEFAULT_PRESENTERS_COURSE = DEFAULT_PRESENTERS_FULL.slice(1, 3)

const META_TYPE = {
  lp:       'learning-path',
  lpAdmin:  'learning-path',
  mission:  'mission',
  course:   'course',
}

const CTA_LABEL = {
  lp:      'Play this learning path',
  lpAdmin: 'Play this learning path',
  mission: 'Play this mission',
  course:  'Play this course',
}

const TargetRoleTag = ({ children }) => (
  <span className="inline-flex items-start bg-pastel border border-pastel rounded-[12.5px] px-[16px] py-[4px] text-sm font-regular text-black whitespace-nowrap leading-[18px]">
    {children}
  </span>
)

const SkillTag = ({ children }) => (
  <span className="inline-flex items-start bg-pistache border border-pistache rounded-[12.5px] px-[16px] py-[4px] text-sm font-regular text-black whitespace-nowrap leading-[18px]">
    {children}
  </span>
)

// Two-tone "Play filled" inside a Button. Circle inherits the button
// background colour; triangle inherits the *hover* background colour so
// the glyph remains the inverse of whatever's behind it.
//   Primary emerald:  white circle / emerald triangle → leaf on hover
//   Secondary outlined emerald: emerald circle / white triangle (bg stays white-ish)
function PlayInCircle({ size = 16, variant = 'primary' }) {
  const cls = variant === 'secondary'
    ? '[&_circle]:fill-emerald [&_path]:fill-white shrink-0'
    : '[&_circle]:fill-white [&_path]:fill-emerald group-hover/cta:[&_path]:fill-leaf shrink-0 transition-colors'
  return (
    <PlayFilledSvg
      width={size}
      height={size}
      aria-hidden="true"
      className={cls}
    />
  )
}

function Eyebrow({ type, newTag, beta, coBranding, coBrandingLogo, duration, count, activities }) {
  const hasAnyTag = newTag || beta || coBranding
  const metaType = META_TYPE[type] ?? 'learning-path'

  if (!hasAnyTag) {
    return (
      <ContentMetaRow
        type={metaType}
        duration={duration}
        count={metaType === 'course' ? undefined : count}
        badge="ai"
        activities={activities}
      />
    )
  }

  const dividerH = coBranding ? 40 : 24
  const gap = coBranding ? 'gap-[20px]' : 'gap-[16px]'

  return (
    <div className={`flex items-center ${gap}`}>
      {coBranding && <PresentedByBadge logo={coBrandingLogo} />}
      {newTag && <InfoBar type="new" size="small" />}
      {beta && <BetaIcon />}
      <div aria-hidden="true" className="w-px bg-black shrink-0" style={{ height: `${dividerH}px` }} />
      <ContentMetaRow
        type={metaType}
        duration={duration}
        badge="ai"
        activities={activities}
      />
    </div>
  )
}

function Bullet({ children }) {
  return (
    <li className="list-disc ms-[24px] leading-[20px]">
      {children}
    </li>
  )
}

function HeroImage({ src, alt, coBranding }) {
  if (coBranding && !src) {
    return (
      <div
        className="w-[628px] h-[353px] rounded-[20px] overflow-hidden shrink-0 flex items-center justify-center"
        style={{ background: 'linear-gradient(135deg, #6943B6 0%, #4F2C9E 100%)' }}
        aria-hidden="true"
      >
        <div className="w-[200px] h-[200px] rounded-full bg-lime/80 blur-3xl" />
      </div>
    )
  }
  return (
    <div className="w-[628px] h-[353px] rounded-[20px] overflow-hidden shrink-0">
      <img src={src} alt={alt ?? ''} className="w-full h-full object-cover" />
    </div>
  )
}

export default function ContentPageTopBlock({
  type = 'lp',
  newTag = false,
  beta = false,
  coBranding = false,
  coBrandingLogo = 'ericsson',
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  duration = '1 hr 35 mins',
  count = 2,
  activities = 6,
  level = 'fundamentals',
  progressPercent = 0,
  challengeProgress,
  targetRoles,
  skills,
  whatYouLearn,
  heroSrc,
  heroAlt = '',
  ctaLabel,
  csatPercent = 96,
  presenters,
  morePresentersCount = 8,
  onPlay,
  onAssignToLearners,
  className = '',
}) {
  const isLpFamily = type === 'lp' || type === 'lpAdmin'
  const isMission  = type === 'mission'
  const isCourse   = type === 'course'

  const resolvedTargetRoles =
    targetRoles ??
    (isMission ? DEFAULT_TARGET_ROLES_MISSION
     : isCourse ? DEFAULT_TARGET_ROLES_COURSE
     : DEFAULT_TARGET_ROLES_FULL)
  const resolvedSkills =
    skills ?? (isMission ? DEFAULT_SKILLS_MISSION : isCourse ? DEFAULT_SKILLS_COURSE : DEFAULT_SKILLS_FULL)
  const resolvedWhat =
    whatYouLearn ?? (isMission ? DEFAULT_WHAT_MISSION : isCourse ? DEFAULT_WHAT_COURSE : DEFAULT_WHAT_FULL)
  const resolvedPresenters =
    presenters ?? (isMission ? DEFAULT_PRESENTERS_MISSION : isCourse ? DEFAULT_PRESENTERS_COURSE : DEFAULT_PRESENTERS_FULL)
  const resolvedMoreCount =
    presenters === undefined && isCourse ? 0
    : presenters === undefined && isMission ? 8
    : morePresentersCount
  const resolvedChallenge =
    challengeProgress === undefined ? (isLpFamily ? [0, 5] : null) : challengeProgress

  const resolvedCtaLabel = ctaLabel ?? CTA_LABEL[type] ?? 'Play this learning path'
  const showAdminCta = type === 'lpAdmin' && onAssignToLearners !== undefined

  return (
    <div className={`flex gap-[133px] items-start w-[1280px] ${className}`}>
      {/* ── Left column (519px) ─────────────────────────────────────── */}
      <div className="flex flex-col gap-[56px] items-end w-[519px] shrink-0">
        <div className="flex flex-col gap-[40px] items-start w-full">
          {/* Header: eyebrow + title + description */}
          <div className="flex flex-col gap-[16px] items-start w-full">
            <div className="flex flex-col gap-[16px] items-start w-full">
              <Eyebrow
                type={type}
                newTag={newTag}
                beta={beta}
                coBranding={coBranding}
                coBrandingLogo={coBrandingLogo}
                duration={duration}
                count={count}
                activities={activities}
              />
              <h2 className="text-h2 font-demibold text-black leading-[48px] w-full">
                {title}
              </h2>
            </div>
            <p className="text-body font-regular text-black leading-[20px] w-full">
              {description}
            </p>
          </div>

          {/* Level + progress badges */}
          <div className="flex gap-[80px] items-center">
            <LevelLabel level={level} />
            <div className="flex gap-[40px] items-center">
              <ProgressBadge type="progress" progress={progressPercent} />
              {resolvedChallenge && (
                <ProgressBadge
                  type="challenge"
                  progress={(resolvedChallenge[0] / Math.max(resolvedChallenge[1], 1)) * 100}
                  label={`${resolvedChallenge[0]}/${resolvedChallenge[1]}`}
                />
              )}
            </div>
          </div>

          {/* Target roles + skills */}
          <div className="flex flex-col gap-[32px] items-start w-full">
            <div className="flex flex-col gap-[20px] items-start w-full">
              <p className="text-accent font-demibold text-black leading-[20px] whitespace-nowrap">
                Target roles that would benefit most:
              </p>
              <div className="flex flex-wrap gap-[12px] items-start w-full">
                {resolvedTargetRoles.map((r, i) => <TargetRoleTag key={i}>{r}</TargetRoleTag>)}
              </div>
            </div>
            <div className="flex flex-col gap-[20px] items-start w-full">
              <p className="text-accent font-demibold text-black leading-[20px] whitespace-nowrap">
                Skills covered
              </p>
              <div className="flex flex-wrap gap-[12px] items-start w-full">
                {resolvedSkills.map((s, i) => <SkillTag key={i}>{s}</SkillTag>)}
              </div>
            </div>
          </div>
        </div>

        {/* What you'll learn */}
        <div className="flex flex-col gap-[12px] items-start text-black w-full">
          <p className="text-h4 font-demibold leading-[21.9px] w-full">
            What you&rsquo;ll learn:
          </p>
          <ul className="text-body font-regular leading-[20px] w-full flex flex-col gap-[20px]">
            {resolvedWhat.map((item, i) => <Bullet key={i}>{item}</Bullet>)}
          </ul>
        </div>
      </div>

      {/* ── Right column (628px) ────────────────────────────────────── */}
      <div className="flex flex-col gap-[60px] items-start shrink-0">
        <HeroImage src={heroSrc} alt={heroAlt} coBranding={coBranding} />

        <div className="flex gap-[16px] items-center">
          {showAdminCta ? (
            <>
              <Button onClick={onAssignToLearners} iconRight={<UserIcon />}>
                Assign to learners
              </Button>
              <Button
                variant="secondary"
                onClick={onPlay}
                iconRight={<PlayInCircle variant="secondary" />}
              >
                {resolvedCtaLabel}
              </Button>
            </>
          ) : (
            <Button onClick={onPlay} iconRight={<PlayInCircle variant="primary" />}>
              {resolvedCtaLabel}
            </Button>
          )}
        </div>

        <CsatScore value={csatPercent} />

        <div className="flex flex-col gap-[24px] items-start">
          <p className="text-h4 font-demibold text-black leading-[21.9px] whitespace-nowrap">
            Presenters include
          </p>
          {resolvedPresenters.map((p, i) => (
            <Presenter key={i} {...p} />
          ))}
          {resolvedMoreCount > 0 && (
            <p className="text-h4 font-demibold text-black leading-[21.9px] whitespace-nowrap">
              + {resolvedMoreCount} more
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
